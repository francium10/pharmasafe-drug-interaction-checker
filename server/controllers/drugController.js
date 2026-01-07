const drugsData = require('../data/drugs');

// @desc    Get all drugs
// @route   GET /api/v1/drugs
// @access  Public
exports.getAllDrugs = async (req, res, next) => {
  try {
    const { category, search, limit = 100, page = 1 } = req.query;
    
    let filteredDrugs = [...drugsData];
    
    if (category) {
      filteredDrugs = filteredDrugs.filter(d => d.category === category);
    }
    
    if (search) {
      const searchLower = search.toLowerCase();
      filteredDrugs = filteredDrugs.filter(d => 
        d.name.toLowerCase().includes(searchLower) ||
        d.genericName?.toLowerCase().includes(searchLower) ||
        d.brandNames?.some(b => b.toLowerCase().includes(searchLower))
      );
    }
    
    const startIndex = (parseInt(page) - 1) * parseInt(limit);
    const paginatedDrugs = filteredDrugs.slice(startIndex, startIndex + parseInt(limit));
    
    res.status(200).json({
      success: true,
      count: paginatedDrugs.length,
      total: filteredDrugs.length,
      page: parseInt(page),
      pages: Math.ceil(filteredDrugs.length / parseInt(limit)),
      data: paginatedDrugs.map(d => ({
        _id: d.id.toString(),
        name: d.name,
        brandNames: d.brandNames,
        genericName: d.genericName,
        category: d.category,
        drugClass: d.drugClass
      }))
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Search drugs
// @route   GET /api/v1/drugs/search
// @access  Public
exports.searchDrugs = async (req, res, next) => {
  try {
    const { q, category, limit = 20 } = req.query;
    
    if (!q || q.length < 2) {
      return res.status(400).json({
        success: false,
        error: 'Search query must be at least 2 characters'
      });
    }
    
    const searchLower = q.toLowerCase();
    let results = drugsData.filter(d => {
      const matchesSearch = d.name.toLowerCase().includes(searchLower) ||
        d.genericName?.toLowerCase().includes(searchLower) ||
        d.brandNames?.some(b => b.toLowerCase().includes(searchLower)) ||
        d.drugClass?.toLowerCase().includes(searchLower);
      
      const matchesCategory = !category || d.category === category;
      
      return matchesSearch && matchesCategory;
    }).slice(0, parseInt(limit));
    
    res.status(200).json({
      success: true,
      count: results.length,
      data: results.map(d => ({
        _id: d.id.toString(),
        name: d.name,
        brandNames: d.brandNames,
        genericName: d.genericName,
        category: d.category,
        drugClass: d.drugClass
      }))
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single drug
// @route   GET /api/v1/drugs/:id
// @access  Public
exports.getDrug = async (req, res, next) => {
  try {
    const { id } = req.params;
    const drug = drugsData.find(d => d.id.toString() === id);
    
    if (!drug) {
      return res.status(404).json({
        success: false,
        error: 'Drug not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: { ...drug, _id: drug.id.toString() }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get drug categories
// @route   GET /api/v1/drugs/categories
// @access  Public
exports.getCategories = async (req, res, next) => {
  try {
    const categories = [
      { value: 'anticoagulant', label: 'Anticoagulants', description: 'Blood thinners' },
      { value: 'nsaid', label: 'NSAIDs', description: 'Anti-inflammatory drugs' },
      { value: 'antibiotic', label: 'Antibiotics', description: 'Fight bacterial infections' },
      { value: 'antihypertensive', label: 'Antihypertensives', description: 'Lower blood pressure' },
      { value: 'antidiabetic', label: 'Antidiabetics', description: 'Manage diabetes' },
      { value: 'statin', label: 'Statins', description: 'Lower cholesterol' },
      { value: 'antidepressant', label: 'Antidepressants', description: 'Treat depression' },
      { value: 'antiplatelet', label: 'Antiplatelets', description: 'Prevent blood clots' },
      { value: 'ppi', label: 'PPIs', description: 'Reduce stomach acid' },
      { value: 'opioid', label: 'Opioids', description: 'Pain medications' },
      { value: 'corticosteroid', label: 'Corticosteroids', description: 'Anti-inflammatory steroids' },
      { value: 'anticonvulsant', label: 'Anticonvulsants', description: 'Seizure medications' },
      { value: 'benzodiazepine', label: 'Benzodiazepines', description: 'Anti-anxiety medications' },
      { value: 'thyroid', label: 'Thyroid', description: 'Thyroid medications' },
      { value: 'cardiac', label: 'Cardiac', description: 'Heart medications' },
      { value: 'immunosuppressant', label: 'Immunosuppressants', description: 'Suppress immune response' }
    ];
    
    res.status(200).json({
      success: true,
      count: categories.length,
      data: categories
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get drugs by category
// @route   GET /api/v1/drugs/category/:category
// @access  Public
exports.getDrugsByCategory = async (req, res, next) => {
  try {
    const { category } = req.params;
    
    const drugs = drugsData
      .filter(d => d.category === category)
      .map(d => ({
        _id: d.id.toString(),
        name: d.name,
        brandNames: d.brandNames,
        genericName: d.genericName,
        drugClass: d.drugClass
      }));
    
    res.status(200).json({
      success: true,
      count: drugs.length,
      data: drugs
    });
  } catch (error) {
    next(error);
  }
};
