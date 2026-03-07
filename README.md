# 🎓 Career Path Explorer

A comprehensive interactive guide for Indian students after **Class 10 (CBSE)** — covering every major stream, career path, entrance exam, and college option.

---

## 🚀 Live Demo

> Run locally with `npm run dev` — see [Getting Started](#getting-started) below.

---

## 📖 What Is This?

A **3-tab web app** that helps students (and parents) navigate the overwhelming world of Indian career choices after 10th grade. Every career path includes:

- ✅ Who it fits / who should avoid it
- 📚 Subjects and personality traits needed
- 🔭 Future outlook (next 15–30 years)
- 💰 Salary ranges (Fresher → Senior)
- 📝 Entrance exams with syllabus, pattern & prep tips
- 🏫 College options with cutoffs
- 🗓️ Year-by-year roadmap through the degree
- 🔗 Official links to exam boards and institutions

---

## ✨ Features

### Tab 1 — 📚 Streams & Careers

6 academic streams after Class 10:

| Stream           | Covers                                                                         |
| ---------------- | ------------------------------------------------------------------------------ |
| **Science PCM**  | Engineering (CSE, ECE, Civil, Aerospace), Architecture, Pure Sciences, Defence |
| **Science PCB**  | MBBS, BDS, Pharmacy, Biotechnology, Physiotherapy, Nursing                     |
| **Science PCMB** | Both engineering and medical paths available                                   |
| **Commerce**     | CA, MBA, Banking, Finance, Law, Economics                                      |
| **Humanities**   | UPSC/IAS, Journalism, Psychology, Design, Mass Comm, Political Science         |
| **Vocational**   | ITI trades, Polytechnic diplomas, Animation, Fashion, Gaming                   |

Each stream expands into **categories** → **career paths** → **entrance exams** → full details.

---

### Tab 2 — 🧭 More Paths

6 non-traditional domains often overlooked in career counselling:

| Domain                           | Covers                                                                     |
| -------------------------------- | -------------------------------------------------------------------------- |
| **Hospitality & Tourism**        | Hotel Management (IHMs), Culinary Arts, Tourism, Event Management          |
| **Aviation & Maritime**          | Commercial Pilot (CPL), Airport Management, Merchant Navy                  |
| **Sports & Fitness**             | Sports Science, Coaching, Sports Management, Fitness Industry              |
| **Teaching & Education**         | B.Ed → School Teaching, University Professor, EdTech, Social Work          |
| **Emerging Careers (2025–2040)** | AI/ML, Climate Tech, Esports, Blockchain, Space Tech, Mental Health Tech   |
| **International & Global**       | Study abroad pathways, Global exams (GRE, GMAT, IELTS), Immigration routes |

---

### Tab 3 — 🎯 College by Score

Enter your **exam score/rank** → instantly see which colleges you can realistically get:

| Exam         | Metric              |
| ------------ | ------------------- |
| JEE Main     | Percentile (0–100)  |
| JEE Advanced | AIR Rank (1–50,000) |
| NEET UG      | Score (0–720)       |
| BITSAT       | Score (200–450)     |
| CLAT         | Rank (1–5,000)      |
| CAT          | Percentile (50–100) |
| NATA         | Score (0–200)       |
| NCHMCT JEE   | Rank (1–20,000)     |
| NID DAT      | Stage reached (1–3) |

- Matching score range is **highlighted automatically**
- Bands show Tier labels ("Elite", "Excellent", "Good NLUs", etc.)
- Each band lists specific colleges with location and branch details
- **Quick Exam Finder** — select up to 3 exams side-by-side to compare

---

## 🏗️ Project Structure

```
career-explorer/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx              # React entry point
    ├── App.jsx               # 3-tab shell (lazy-loads each tab)
    ├── App.css               # Global styles + Google Fonts
    ├── components/
    │   ├── shared/
    │   │   └── index.jsx     # Tag, SectionLabel, LinkBtn, InfoBox, Chevron
    │   ├── tabs/
    │   │   ├── StreamsTab.jsx    # Lazy-loaded: Tab 1 wrapper
    │   │   ├── DomainsTab.jsx    # Lazy-loaded: Tab 2 wrapper
    │   │   └── CollegesTab.jsx   # Lazy-loaded: Tab 3 wrapper
    │   ├── career/
    │   │   ├── ExamDetail.jsx      # Expandable exam card
    │   │   ├── CareerPathCard.jsx  # Full career detail accordion
    │   │   └── Category.jsx        # Category accordion
    │   ├── colleges/
    │   │   ├── TierBadge.jsx       # Tier label badge
    │   │   ├── CollegeRow.jsx      # Individual college entry
    │   │   ├── ResultBand.jsx      # Score band accordion
    │   │   ├── ExamExplorer.jsx    # Score input + band list
    │   │   └── QuickCompare.jsx    # Side-by-side exam picker
    │   ├── Stream.jsx              # Stream-level accordion
    │   └── Domain.jsx              # Domain-level accordion
    └── data/
        ├── colors.js         # STREAM_COLORS, DOMAIN_COLORS, EXAM_COLORS
        ├── streams.js        # 6 streams + career paths (~1700 lines of data)
        ├── domains.js        # 6 domains + career paths (~1150 lines of data)
        └── exams.js          # 14 exams with score bands + colleges (~600 lines)
```

---

## 🛠️ Tech Stack

| Technology       | Version | Purpose                                |
| ---------------- | ------- | -------------------------------------- |
| **React**        | 18.3.1  | UI framework                           |
| **Vite**         | 6.4.1   | Build tool + dev server                |
| **Tailwind CSS** | 4.2.1   | Utility-first styling & responsive     |
| **Google Fonts** | —       | DM Serif Display + Sora (via `<link>`) |

No external UI framework. No Redux. No React Router (v1).

---

## 🚦 Getting Started

### Prerequisites

- Node.js ≥ 18 (or Node 16 with Vite 5)
- npm

### Install & Run

```bash
git clone https://github.com/kshitizsharma321/Career-Explorer.git
cd Career-Explorer

npm install
npm run dev
```

App runs at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📦 Version History

| Version  | Date          | What Changed                                                                                                 |
| -------- | ------------- | ------------------------------------------------------------------------------------------------------------ |
| **v1.3** | 8 March 2026  | Performance — React.lazy code splitting by tab, React.memo on all accordions, useMemo/useCallback            |
| **v1.2** | 7 March 2026  | Mobile UI fixes — heading rename, tab bar redesign, path counts on mobile, salary & cutoff overflow fixes    |
| **v1.1** | 7 March 2026  | Tailwind CSS v4 migration — responsive design, ARIA accessibility, focus states, touch targets               |
| **v1.0** | 6 March 2026  | Initial release — 3 tabs, 6 streams, 6 domains, 14 exams, college-by-score                                  |

---

## 🗺️ Roadmap (Planned)

- [x] **v1.1** — Tailwind CSS v4, responsive mobile design, ARIA accessibility, proper focus states
- [x] **v1.2** — Mobile UI polish: heading, tab bar redesign, path counts visible on mobile, salary & college cutoff overflow fixes
- [x] **v1.3** — Performance: React.lazy code splitting by tab, React.memo on all accordion components, useMemo/useCallback
- [ ] **v1.4** — React Router for deep-linkable URLs, search/filter bar (fuse.js), `Cmd+K` shortcut
- [ ] **v1.5** — TypeScript, error boundaries, basic unit tests (Vitest + React Testing Library)
- [ ] **v2.0** — Next.js SSG/SSR for SEO, external JSON/CMS for data updates
- [ ] **v3.0** — AI-powered recommendations, multilingual (Hindi+), user bookmarks

---

## 🤝 Contributing

Data corrections and additions are welcome! The career/exam data lives entirely in `src/data/` — no backend needed to update content.

1. Fork the repo
2. Edit the relevant data file (`streams.js`, `domains.js`, or `exams.js`)
3. Open a Pull Request with a description of what you updated and why

---

## 📄 License

MIT — free to use, modify and share.

---

> Built for every Indian student who ever felt lost looking at a stream selection form.
