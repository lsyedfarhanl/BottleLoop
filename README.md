# BottleBack LPU 🌿🥤
> **Digital Sustainability & Student Rewards Platform for Lovely Professional University (LPU), Phagwara, Punjab, India.**
> 
> *Tagline: "Scan. Recycle. Earn. Eat."*

---

## 📖 Overview
BottleBack LPU is a complete digital student engagement and reward platform designed specifically for the Lovely Professional University campus ecosystem. It incentivizes the responsible disposal of empty plastic bottles by turning verified campus deposits into dining vouchers and rewards at LPU's vast network of 160+ campus food outlets, food courts, and kiosks.

> **Project Boundary Note:** BottleBack is a software-only project. It does not supply physical recycling bins, collect waste, or operate hauling trucks. Students use existing university-approved campus disposal points.

---

## 🌟 Key Features

1. **Research-Informed LPU Campus Dining Directory:**
   - Supports LPU's campus dining network of 160+ food-service outlets across 30+ restaurants and 80+ kiosks.
   - Initial directory covers officially documented facilities:
     - *Uni-Centre / Uni-Mall Food Court* (Domino's, La Pino'z, Dosa Plaza, Chicago Pizza, Burgerwalas)
     - *Café Coffee Day* (Block 15A Promenade)
     - *N.K. Food Court – Block 56*
     - *Kitchen Ette Food and Drinks – Block 41*
     - *BH-1 Food Court / Cafe D Vibes* (Near Boys Hostel 1)
     - *WOW China – Building 15 (Block AP)*
     - *Main Food Court* (Academic Block 34 Concourse)
     - Candidate student ventures under operational verification (Foozy, Abhiruchi, Urban Cafe, Apna Adda, etc.)
   - Reflects LPU's vegetarian dining guidelines with custom filters and menu tags.

2. **Anti-Fraud & Perceptual Image Hashing:**
   - **SHA-256 byte hashing**: Blocks duplicate photo re-uploads (`PHOTO01` & `PHOTO02`).
   - **64-bit pHash (Perceptual Hashing)**: Hamming distance comparison detects cropped, resized, or compressed duplicate photos (`PHOTO03`, `PHOTO04`, `PHOTO05`).
   - **Cross-account protection**: Detects photo sharing across different student registration IDs (`PHOTO06`).
   - Human review safeguards avoid auto-banning students when genuine bottles look similar.

3. **Points Engine, Streaks & Milestones:**
   - **Normal Bottle Rewards**: 1 verified bottle = 10 points.
   - **Daily Cap Enforcement**: Maximum 2 rewarded bottles per student per day (max 20 normal points/day, `POINT06`).
   - **Daily Streaks**: Consecutive participation awards milestone bonuses (3 days: 10 pts, 7 days: 25 pts, 14 days: 60 pts, 30 days: 150 pts).
   - **Bottle-Count Milestones**: One-time bonuses at 5, 10, 20, 30, 50, and 100 bottles.
   - **Financial-Grade Ledger**: Immutable server-side SQLite transaction history.

4. **Mandatory Minimum Order Value (MOV) & Vendor Protection:**
   - Every published offer requires an MOV before publication (`VENDOR01`).
   - Cashier validation verifies that `actual_bill_amount >= min_order_value` before redeeming (`VENDOR02` & `VENDOR03`).
   - Independent vendor accounting: multiple outlets operating within the same food court maintain separate profiles, offers, daily caps, and redemption histories (`VENDOR06`).

5. **Student Rewards Wallet & QR Redemption:**
   - Live points tracker and digital wallet for active dining coupons.
   - Displays student redemption QR codes for in-person counter scanning.

6. **Interactive LPU Campus Dining Map:**
   - Built with **Leaflet.js** and **OpenStreetMap** centered on LPU's Grand Trunk Road campus (`31.2536° N, 75.7037° E`).
   - Features category filtering, outlet details, and a direct Google Maps directions launcher.

7. **Refer & Earn Program:**
   - Generates unique student referral codes (e.g., `AARAV-LPU`).
   - Awards 5 points on friend registration and 15 bonus points upon their first verified deposit.

8. **Campus Leaderboard:**
   - Weekly sprint and all-time rankings with badges (LPU Campus Legend, Eco Warrior, Streak Master).

9. **Multi-Role Portals:**
   - **Student Dashboard**: Real-time points, streak progress, and eco-footprint calculations.
   - **Vendor Portal**: Quick redeem tool for cashiers to validate bill totals and process redemptions.
   - **Admin Panel**: Review queue to inspect submissions, verify hashes, and approve/reject check-ins.
   - **Section 21 Automated Test Suite**: Built-in test runner validating 14+ automated tests across `PHOTO`, `QR`, `POINT`, `VENDOR`, `REF`, and `SEC` scenarios.

---

## 🛠️ Tech Stack
- **Frontend**: HTML5, Tailwind CSS, Lucide Icons, Leaflet.js, OpenStreetMap, Html5Qrcode Scanner, Canvas Confetti.
- **Backend**: Python 3 standard library (`http.server`, `socketserver`, `sqlite3`, `hashlib`, `urllib`).
- **Database**: SQLite 3 with strict foreign keys, unique constraints, and transaction locking.
- **Zero Heavy Dependencies**: Runs out of the box with any standard Python 3.10+ installation.

---

## 🚀 Quick Start Guide

### Prerequisites
- Python 3.10 or later installed on your system.
- Modern web browser (Chrome, Edge, Firefox, Safari).

### Running the Application
1. Open a terminal or PowerShell in the project directory:
   ```bash
   cd Bottleloop
   ```
2. Initialize or re-seed the SQLite database:
   ```bash
   python server/seed_data.py
   ```
3. Start the backend server:
   ```bash
   python server/server.py
   ```
4. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

---

## 🧪 Running Automated Tests
Navigate to the **Section 21 Test Suite** tab inside the application header or query the endpoint directly:
```bash
curl http://localhost:3000/api/tests/run
```

All 14 comprehensive test cases covering anti-fraud hashing, QR verification, daily caps, minimum order values, multi-vendor isolation, and referral rules run and validate automatically.

---

## 📂 Project Directory Structure
```
Bottleloop/
├── index.html              # Main single-page application UI
├── README.md               # GitHub project documentation
├── .gitignore              # Git ignore rules for clean commits
├── css/
│   └── styles.css          # Custom styling, animations, and glassmorphism
├── js/
│   ├── app.js              # Full-stack frontend API client & UI orchestrator
│   └── data.js             # Client-side fallback datasets
└── server/
    ├── server.py           # Core REST API server
    ├── database.py         # SQLite schema initialization
    ├── seed_data.py        # Researched LPU dining ecosystem seed script
    ├── fraud_engine.py     # SHA-256 and pHash anti-fraud engine
    ├── points_rules.py     # Points, streaks, and milestone rules
    └── bottleback.db       # Active SQLite database file
```

---

## 📜 License
Developed as an academic software prototype for Lovely Professional University (LPU), Phagwara, Punjab.
All brand names, food outlets, and logos belong to their respective registered entities.
