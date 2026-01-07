const drugsData = require('../data/drugs');
const interactionsData = require('../data/interactions');

// @desc    Check interactions between multiple drugs
// @route   POST /api/v1/interactions/check
// @access  Public
exports.checkInteractions = async (req, res, next) => {
  try {
    const { drugIds, drugNames } = req.body;
    
    // Get drug names from either drugNames or drugIds
    let names = drugNames;
    
    if (!names && drugIds && Array.isArray(drugIds)) {
      names = drugIds.map(id => {
        const drug = drugsData.find(d => d.id.toString() === id);
        return drug?.name;
      }).filter(Boolean);
    }
    
    if (!names || !Array.isArray(names) || names.length < 2) {
      return res.status(400).json({
        success: false,
        error: 'Please provide at least 2 drugs'
      });
    }
    
    const interactions = [];
    
    // Find all interactions between the provided drugs
    for (let i = 0; i < names.length; i++) {
      for (let j = i + 1; j < names.length; j++) {
        const name1 = names[i].toLowerCase();
        const name2 = names[j].toLowerCase();
        
        const interaction = interactionsData.find(int => {
          const intName1 = int.drug1Name.toLowerCase();
          const intName2 = int.drug2Name.toLowerCase();
          return (intName1 === name1 && intName2 === name2) ||
                 (intName1 === name2 && intName2 === name1);
        });
        
        if (interaction) {
          const drug1 = drugsData.find(d => d.name.toLowerCase() === name1);
          const drug2 = drugsData.find(d => d.name.toLowerCase() === name2);
          
          interactions.push({
            _id: `${i}-${j}`,
            ...interaction,
            drug1: drug1 ? {
              _id: drug1.id.toString(),
              name: drug1.name,
              brandNames: drug1.brandNames,
              drugClass: drug1.drugClass
            } : { name: names[i] },
            drug2: drug2 ? {
              _id: drug2.id.toString(),
              name: drug2.name,
              brandNames: drug2.brandNames,
              drugClass: drug2.drugClass
            } : { name: names[j] }
          });
        }
      }
    }
    
    // Sort by severity
    const severityOrder = { severe: 0, moderate: 1, mild: 2 };
    interactions.sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);
    
    // Count by severity
    const summary = {
      total: interactions.length,
      severe: interactions.filter(i => i.severity === 'severe').length,
      moderate: interactions.filter(i => i.severity === 'moderate').length,
      mild: interactions.filter(i => i.severity === 'mild').length
    };
    
    res.status(200).json({
      success: true,
      summary,
      count: interactions.length,
      data: interactions
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get interaction between two specific drugs
// @route   GET /api/v1/interactions/:drug1/:drug2
// @access  Public
exports.getInteraction = async (req, res, next) => {
  try {
    const { drug1, drug2 } = req.params;
    const name1 = drug1.toLowerCase();
    const name2 = drug2.toLowerCase();
    
    let interaction = interactionsData.find(int => {
      const intName1 = int.drug1Name.toLowerCase();
      const intName2 = int.drug2Name.toLowerCase();
      return (intName1 === name1 && intName2 === name2) ||
             (intName1 === name2 && intName2 === name1);
    });
    
    if (!interaction) {
      return res.status(200).json({
        success: true,
        message: 'No known interaction found between these drugs',
        data: null
      });
    }
    
    const drugInfo1 = drugsData.find(d => d.name.toLowerCase() === name1);
    const drugInfo2 = drugsData.find(d => d.name.toLowerCase() === name2);
    
    res.status(200).json({
      success: true,
      data: {
        ...interaction,
        drug1: drugInfo1 || { name: drug1 },
        drug2: drugInfo2 || { name: drug2 }
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all interactions for a specific drug
// @route   GET /api/v1/interactions/drug/:drugName
// @access  Public
exports.getInteractionsForDrug = async (req, res, next) => {
  try {
    const { drugName } = req.params;
    const { severity } = req.query;
    const nameLower = drugName.toLowerCase();
    
    let interactions = interactionsData.filter(int => {
      const matches = int.drug1Name.toLowerCase() === nameLower || 
                     int.drug2Name.toLowerCase() === nameLower;
      const matchesSeverity = !severity || int.severity === severity;
      return matches && matchesSeverity;
    }).map(int => {
      const otherDrugName = int.drug1Name.toLowerCase() === nameLower 
        ? int.drug2Name 
        : int.drug1Name;
      const otherDrug = drugsData.find(d => d.name.toLowerCase() === otherDrugName.toLowerCase());
      
      return {
        ...int,
        interactingDrug: otherDrug ? {
          _id: otherDrug.id.toString(),
          name: otherDrug.name,
          brandNames: otherDrug.brandNames,
          drugClass: otherDrug.drugClass
        } : { name: otherDrugName }
      };
    });
    
    // Sort by severity
    const severityOrder = { severe: 0, moderate: 1, mild: 2 };
    interactions.sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);
    
    res.status(200).json({
      success: true,
      drug: drugName,
      count: interactions.length,
      data: interactions
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get interaction statistics
// @route   GET /api/v1/interactions/stats
// @access  Public
exports.getStats = async (req, res, next) => {
  try {
    const stats = {
      total: interactionsData.length,
      severe: interactionsData.filter(i => i.severity === 'severe').length,
      moderate: interactionsData.filter(i => i.severity === 'moderate').length,
      mild: interactionsData.filter(i => i.severity === 'mild').length,
      totalDrugs: drugsData.length
    };
    
    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get severity levels info
// @route   GET /api/v1/interactions/severity-levels
// @access  Public
exports.getSeverityLevels = async (req, res, next) => {
  try {
    const severityLevels = [
      {
        level: 'severe',
        label: 'Severe',
        color: '#DC2626',
        bgColor: '#FEF2F2',
        description: 'Potentially life-threatening. Avoid combination.',
        action: 'Avoid unless specifically indicated and closely monitored'
      },
      {
        level: 'moderate',
        label: 'Moderate',
        color: '#F59E0B',
        bgColor: '#FFFBEB',
        description: 'May worsen condition or require therapy changes.',
        action: 'Use with caution. Monitor patient closely'
      },
      {
        level: 'mild',
        label: 'Mild',
        color: '#10B981',
        bgColor: '#ECFDF5',
        description: 'Minor interaction with limited clinical impact.',
        action: 'Be aware. Usually no intervention required'
      }
    ];
    
    res.status(200).json({
      success: true,
      data: severityLevels
    });
  } catch (error) {
    next(error);
  }
};
