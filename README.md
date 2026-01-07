# PharmaSafe - Drug Interaction Checker

A comprehensive, production-ready drug interaction checker built with React and Node.js/Express. **No database required** - works out of the box with built-in drug data!

## 🌟 Features

- ✅ **No Database Required** - Works immediately with built-in seed data
- ✅ **Fully Responsive Design** - Mobile, tablet, and desktop
- ✅ **Real-time Drug Search** - Autocomplete with keyboard navigation
- ✅ **Category Filtering** - Filter by therapeutic category
- ✅ **Multi-drug Checking** - Check interactions between multiple medications
- ✅ **Severity Color Coding** - Visual indicators (Severe/Moderate/Mild)
- ✅ **Detailed Information** - Mechanism, management, references
- ✅ **100+ Medications** - Comprehensive drug database
- ✅ **50+ Interactions** - Clinically accurate data

## 🚀 Quick Start

```bash
# 1. Install all dependencies
npm run install-all

# 2. Start development server (runs both backend and frontend)
npm run dev
```

That's it! Open http://localhost:3000 in your browser.

## 📁 Project Structure

```
pharmasafe-drug-checker/
├── client/                 # React frontend
│   ├── public/
│   └── src/
│       ├── components/     # UI components
│       ├── hooks/          # Custom React hooks
│       ├── services/       # API service
│       └── App.jsx
├── server/                 # Express backend
│   ├── controllers/        # Route handlers
│   ├── data/              # Drug & interaction data
│   ├── middleware/        # Error handling
│   ├── routes/            # API routes
│   └── index.js
├── package.json
└── README.md
```

## 🔌 API Endpoints

### Drugs
- `GET /api/v1/drugs` - Get all drugs
- `GET /api/v1/drugs/search?q={query}` - Search drugs
- `GET /api/v1/drugs/categories` - Get categories
- `GET /api/v1/drugs/category/:category` - Get by category

### Interactions
- `POST /api/v1/interactions/check` - Check interactions
- `GET /api/v1/interactions/drug/:name` - Get interactions for a drug
- `GET /api/v1/interactions/:drug1/:drug2` - Get specific interaction

## 🛠️ Available Scripts

```bash
npm run dev          # Start both server and client
npm run server       # Start only backend (port 5000)
npm run client       # Start only frontend (port 3000)
npm run build        # Build for production
npm start            # Run production server
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
npm start
```

### Deploy to Render/Railway
1. Connect GitHub repository
2. Set build command: `npm run install-all && npm run build`
3. Set start command: `npm start`
4. Deploy!

## 💊 Drug Categories Included

- Anticoagulants (Warfarin, DOACs)
- NSAIDs (Aspirin, Ibuprofen, Naproxen)
- Antibiotics (Fluoroquinolones, Macrolides)
- Antihypertensives (ACE inhibitors, ARBs, Beta blockers)
- Antidiabetics (Metformin, Sulfonylureas)
- Statins (Atorvastatin, Simvastatin)
- Antidepressants (SSRIs, SNRIs, TCAs)
- Opioids (Tramadol, Morphine, Fentanyl)
- And more...

## ⚠️ Disclaimer

This tool is for **educational purposes only**. Always consult a healthcare professional before making medication decisions.

## 👨‍💻 Author

**Francium Lufwendo**
- MS in Biotechnology Management & Entrepreneurship, Yeshiva University
- [Portfolio](https://francislufwendo.dev)

---

Made with ❤️ for better medication safety
