# 💊 PharmaSafe - Drug Interaction Checker

A comprehensive, production-ready drug interaction checker built with React and Node.js/Express. Check potential interactions between medications with clinically accurate data.

## 🔗 Live Demo

**[https://pharmasafe-drug-interaction-checker.onrender.com](https://pharmasafe-drug-interaction-checker.onrender.com)**

---

## 🌟 Features

- ✅ **No Database Required** — Works immediately with built-in seed data
- ✅ **Real-time Drug Search** — Autocomplete with keyboard navigation
- ✅ **Category Filtering** — Filter by 16 therapeutic categories
- ✅ **Multi-drug Checking** — Check interactions between multiple medications
- ✅ **Severity Color Coding** — Visual indicators (Severe/Moderate/Mild)
- ✅ **Clinical Details** — Mechanism, management, and references
- ✅ **Responsive Design** — Mobile, tablet, and desktop
- ✅ **100+ Medications** — Comprehensive drug database
- ✅ **50+ Interactions** — Clinically accurate data

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 18, Axios, React Router, Lucide Icons |
| **Backend** | Node.js, Express.js |
| **Security** | Helmet, CORS, Rate Limiting |
| **Styling** | CSS3 with CSS Variables |
| **Deployment** | Render |

---

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/francium10/pharmasafe-drug-interaction-checker.git
cd pharmasafe-drug-interaction-checker

# Install all dependencies
npm run install-all

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
pharmasafe-drug-interaction-checker/
├── client/                     # React frontend
│   ├── public/
│   └── src/
│       ├── components/         # UI components
│       │   ├── Header/
│       │   ├── DrugSearch/
│       │   ├── SelectedDrugs/
│       │   ├── InteractionResults/
│       │   └── InfoModal/
│       ├── hooks/              # Custom React hooks
│       ├── services/           # API service
│       └── App.jsx
├── server/                     # Express backend
│   ├── controllers/            # Route handlers
│   ├── data/                   # Drug & interaction data
│   ├── middleware/             # Error handling
│   ├── routes/                 # API routes
│   └── index.js
├── package.json
└── README.md
```

---

## 🔌 API Endpoints

### Drugs
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/drugs` | Get all drugs |
| GET | `/api/v1/drugs/search?q={query}` | Search drugs |
| GET | `/api/v1/drugs/categories` | Get all categories |
| GET | `/api/v1/drugs/category/:category` | Get drugs by category |
| GET | `/api/v1/drugs/:id` | Get single drug |

### Interactions
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/interactions/check` | Check interactions between drugs |
| GET | `/api/v1/interactions/drug/:name` | Get interactions for a drug |
| GET | `/api/v1/interactions/:drug1/:drug2` | Get specific interaction |
| GET | `/api/v1/interactions/stats` | Get interaction statistics |

---

## 💊 Drug Categories

- Anticoagulants (Warfarin, DOACs)
- NSAIDs (Aspirin, Ibuprofen, Naproxen)
- Antibiotics (Fluoroquinolones, Macrolides)
- Antihypertensives (ACE inhibitors, ARBs, Beta blockers)
- Antidiabetics (Metformin, Sulfonylureas)
- Statins (Atorvastatin, Simvastatin)
- Antidepressants (SSRIs, SNRIs, TCAs)
- Opioids (Tramadol, Morphine, Fentanyl)
- Benzodiazepines (Alprazolam, Lorazepam)
- And more...

---

## 🧪 Example Interactions

| Drug 1 | Drug 2 | Severity |
|--------|--------|----------|
| Warfarin | Aspirin | 🔴 Severe |
| Simvastatin | Clarithromycin | 🔴 Severe |
| Lisinopril | Ibuprofen | 🟠 Moderate |
| Metformin | Alcohol | 🟠 Moderate |
| Omeprazole | Clopidogrel | 🟡 Mild |

---

## 📜 Available Scripts

```bash
npm run dev          # Start both server and client (development)
npm run server       # Start only backend (port 5000)
npm run client       # Start only frontend (port 3000)
npm run build        # Build for production
npm start            # Run production server
npm run install-all  # Install all dependencies
```

---

## ⚠️ Disclaimer

This tool is for **educational and informational purposes only**. It is not intended to replace professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare professional before making medication decisions.

---

## 👨‍💻 Author

**Francium Lufwendo**

- 🎓 MS in Biotechnology Management & Entrepreneurship — Yeshiva University
- 💊 Bachelor of Pharmacy — Marwadi University
- 🌐 Portfolio: [francislufwendo.dev](https://francislufwendo.dev)
- 💼 LinkedIn: [linkedin.com/in/francium-lufwendo](https://linkedin.com/in/francium-lufwendo)
- 🐙 GitHub: [@francium10](https://github.com/francium10)

---

## 📄 License

MIT License — feel free to use this project for learning and development.

---

Made with ❤️ for better medication safety
