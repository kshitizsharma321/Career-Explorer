import { EXAM_COLORS as C } from "./colors";

export const EXAMS = [
  {
    id: "jee_main",
    label: "JEE Main",
    color: C.jee_main,
    icon: "⚗️",
    stream: "PCM",
    metric: "percentile",
    metricLabel: "Percentile (e.g. 98.5)",
    min: 0, max: 100, step: 0.1,
    description: "For NIT / IIIT / GFTI / Delhi Univ Engineering. Top 2.5L qualify for JEE Advanced.",
    official: "https://jeemain.nta.nic.in",
    counseling: "https://josaa.admissions.nic.in",
    bands: [
      {
        range: "99.5 – 100",
        minV: 99.5, maxV: 100,
        tier: "Elite",
        colleges: [
          { name: "NIT Trichy — CSE", location: "Tamil Nadu", branch: "Computer Science", notes: "Top NIT for CSE; consistently ₹20–40 LPA placements" },
          { name: "NIT Warangal — CSE", location: "Telangana", branch: "Computer Science", notes: "2nd best NIT; excellent placements" },
          { name: "IIIT Hyderabad — CSE", location: "Telangana", branch: "Computer Science", notes: "Separate UGEE exam; JEE route for some seats; top for AI/CS research" },
          { name: "DTU Delhi — CSE", location: "Delhi", branch: "Computer Science", notes: "Best state-funded Delhi college; strong alumni network" },
          { name: "NIT Surathkal — CSE", location: "Karnataka", branch: "Computer Science", notes: "Excellent coastal campus; strong CS program" },
        ]
      },
      {
        range: "98 – 99.5",
        minV: 98, maxV: 99.5,
        tier: "Very Good",
        colleges: [
          { name: "NIT Warangal — ECE/EEE", location: "Telangana", branch: "Electronics", notes: "Strong for VLSI, core electronics" },
          { name: "NIT Trichy — ECE/Mech", location: "Tamil Nadu", branch: "ECE / Mechanical", notes: "" },
          { name: "NSUT Delhi — CSE", location: "Delhi", branch: "Computer Science", notes: "Good Delhi option after DTU" },
          { name: "NIT Calicut — CSE", location: "Kerala", branch: "Computer Science", notes: "Beautiful campus, strong alumni" },
          { name: "NIT Rourkela — CSE", location: "Odisha", branch: "Computer Science", notes: "" },
          { name: "IIIT Delhi — CSE", location: "Delhi", branch: "Computer Science", notes: "Research-focused, good for MS pathway" },
        ]
      },
      {
        range: "95 – 98",
        minV: 95, maxV: 98,
        tier: "Good",
        colleges: [
          { name: "NIT Jaipur / Bhopal / Patna — CSE", location: "Rajasthan / MP / Bihar", branch: "Computer Science", notes: "" },
          { name: "IIIT Allahabad — IT", location: "Uttar Pradesh", branch: "Information Technology", notes: "Oldest IIIT outside Hyderabad" },
          { name: "NIT Kurukshetra — CSE", location: "Haryana", branch: "Computer Science", notes: "" },
          { name: "NIT Trichy/Warangal — Mechanical/Civil", location: "Various", branch: "Mech / Civil", notes: "Lower branch at top NIT vs CSE at lower NIT — personal choice" },
          { name: "NIT Durgapur — CSE", location: "West Bengal", branch: "Computer Science", notes: "" },
        ]
      },
      {
        range: "90 – 95",
        minV: 90, maxV: 95,
        tier: "Decent",
        colleges: [
          { name: "NIT Agartala / Hamirpur / Srinagar — CSE", location: "NE / Himachal / J&K", branch: "Computer Science", notes: "Newer NITs; still recognized NIT tag" },
          { name: "NIT Trichy/Warangal — Civil/Chemical", location: "Various", branch: "Civil / Chemical", notes: "" },
          { name: "State engineering colleges (top tier)", location: "State-specific", branch: "Various", notes: "E.g. COEP Pune, BIT Mesra, Thapar, PEC Chandigarh" },
          { name: "VIT Vellore — CSE", location: "Tamil Nadu", branch: "Computer Science", notes: "Private; excellent industry connections" },
        ]
      },
      {
        range: "80 – 90",
        minV: 80, maxV: 90,
        tier: "Average",
        colleges: [
          { name: "Thapar University — CSE", location: "Punjab", branch: "Computer Science", notes: "Strong private option in North India" },
          { name: "BIT Mesra — CSE", location: "Jharkhand", branch: "Computer Science", notes: "Old private institution, decent placements" },
          { name: "SRM KTR — CSE", location: "Tamil Nadu", branch: "Computer Science", notes: "High fees but decent placements" },
          { name: "State NITs lower branches", location: "Various", branch: "Civil / Mech", notes: "Consider branch over college for better career fit" },
          { name: "Good state govt engineering colleges", location: "State-specific", branch: "Any", notes: "E.g. JNTU, Mumbai University colleges — affordable + decent" },
        ]
      },
      {
        range: "Below 80",
        minV: 0, maxV: 80,
        tier: "Consider Alternatives",
        colleges: [
          { name: "State government engineering colleges", location: "Your state", branch: "Any", notes: "Affordable; supplement with self-learning and certifications" },
          { name: "Polytechnic + Lateral Entry B.Tech", location: "Your state", branch: "Any", notes: "Cost-effective; lateral entry saves a year" },
          { name: "Reconsider: Diploma → B.Tech lateral entry", location: "Any", branch: "Any", notes: "3 yr diploma + 3 yr B.Tech = B.Tech degree at lower cost" },
          { name: "Private universities (UPES, LPU, Chandigarh Univ)", location: "Various", branch: "Any", notes: "Research placements carefully before joining; quality varies" },
          { name: "Consider BITSAT / VITEEE / MET separately", location: "Various", branch: "Various", notes: "These are separate exams — good score here gives better college than JEE Main score suggests" },
        ]
      },
    ]
  },
  {
    id: "jee_adv",
    label: "JEE Advanced",
    color: C.jee_adv,
    icon: "🏆",
    stream: "PCM",
    metric: "rank",
    metricLabel: "AIR Rank (e.g. 500)",
    min: 1, max: 50000, step: 1,
    description: "For IIT admissions. Only top 2.5 lakh JEE Main qualifiers can appear.",
    official: "https://jeeadv.ac.in",
    counseling: "https://josaa.admissions.nic.in",
    bands: [
      {
        range: "AIR 1 – 100",
        minV: 1, maxV: 100,
        tier: "Legendary",
        colleges: [
          { name: "IIT Bombay — CSE", location: "Mumbai", branch: "Computer Science", notes: "Rank 1–65 typically. Most coveted college+branch combo in India." },
          { name: "IIT Delhi — CSE", location: "Delhi", branch: "Computer Science", notes: "Rank 1–100. ₹2 Cr+ placements possible" },
          { name: "IIT Madras — CSE", location: "Chennai", branch: "Computer Science", notes: "Rank 1–150" },
          { name: "IIT Bombay — Electrical", location: "Mumbai", branch: "Electrical", notes: "Rank 65–200" },
          { name: "IIT Delhi — EE / Maths & Computing", location: "Delhi", branch: "EE / Maths", notes: "Rank 100–300" },
        ]
      },
      {
        range: "AIR 101 – 500",
        minV: 101, maxV: 500,
        tier: "Exceptional",
        colleges: [
          { name: "IIT Kanpur — CSE / Maths & Scientific Computing", location: "Kanpur", branch: "CS / Maths", notes: "Rank 200–450" },
          { name: "IIT Kharagpur — CSE / Mathematics & Computing", location: "Kharagpur", branch: "CS / Maths", notes: "Rank 300–600" },
          { name: "IIT Roorkee — CSE", location: "Roorkee", branch: "Computer Science", notes: "Rank 400–700" },
          { name: "IIT Hyderabad — CSE / AI", location: "Hyderabad", branch: "CSE / AI", notes: "Fastest growing IIT for AI research" },
          { name: "IIT Bombay — Mechanical / Chemical", location: "Mumbai", branch: "Mech / Chem", notes: "Top IIT for non-CS branches" },
        ]
      },
      {
        range: "AIR 501 – 2000",
        minV: 501, maxV: 2000,
        tier: "Excellent",
        colleges: [
          { name: "IIT BHU — CSE", location: "Varanasi", branch: "Computer Science", notes: "" },
          { name: "IIT Indore / Mandi / Tirupati — CSE", location: "Various", branch: "Computer Science", notes: "Newer IITs; good faculty, growing labs" },
          { name: "IIST Thiruvananthapuram", location: "Kerala", branch: "Aerospace + ISRO job", notes: "JEE Advanced AIR ~1500–4000; direct ISRO absorption" },
          { name: "IIT Roorkee — ECE / Mech / Civil", location: "Roorkee", branch: "ECE / Mech", notes: "" },
          { name: "IIT Bombay — Aerospace / Naval Architecture", location: "Mumbai", branch: "Aerospace", notes: "" },
        ]
      },
      {
        range: "AIR 2001 – 6000",
        minV: 2001, maxV: 6000,
        tier: "Good IIT",
        colleges: [
          { name: "IIT Dharwad / Palakkad / Bhilai / Goa — CSE", location: "Various", branch: "Computer Science", notes: "Newest IITs; lower rank needed" },
          { name: "IIT Bombay / Delhi — Architecture (B.Arch via JEE Paper 2)", location: "Delhi/Mumbai", branch: "Architecture", notes: "" },
          { name: "IIT Hyderabad — Mech / Civil / Chemical", location: "Hyderabad", branch: "Core branches", notes: "" },
          { name: "All old IITs — lower branches (Civil, Chemical, Metallurgy)", location: "Various", branch: "Civil/Metallurgy", notes: "IIT tag valuable even for less popular branches" },
        ]
      },
      {
        range: "AIR 6001 – 15000",
        minV: 6001, maxV: 15000,
        tier: "IIT (newer/lower branch)",
        colleges: [
          { name: "Newer IITs (2008–2016 batch) — most branches", location: "Tirupati/Jammu/Dharwad etc.", branch: "Any", notes: "IIT brand still valuable for placements + research" },
          { name: "Consider BITSAT as alternative", location: "Pilani/Goa/Hyderabad", branch: "CSE/EEE", notes: "BITS CSE/EEE >> IIT newer campus lower branch for most careers" },
          { name: "NIT Trichy/Warangal CSE via JEE Main", location: "Tamil Nadu/Telangana", branch: "CSE", notes: "This rank range = ~99.5 percentile JEE Main too" },
        ]
      },
      {
        range: "AIR 15001 – 50000",
        minV: 15001, maxV: 50000,
        tier: "No IIT — use JEE Main score",
        colleges: [
          { name: "Fall back to JEE Main percentile for NIT/IIIT admissions", location: "Via JoSAA", branch: "Various", notes: "JEE Advanced rank doesn't help here — use JEE Main percentile" },
          { name: "BITS Pilani via BITSAT (separate exam)", location: "Pilani/Goa/Hyd", branch: "CSE/EEE", notes: "BITS is fully independent of JEE; worth attempting" },
        ]
      },
    ]
  },
  {
    id: "neet",
    label: "NEET UG",
    color: C.neet,
    icon: "🩺",
    stream: "PCB",
    metric: "score",
    metricLabel: "Score out of 720 (e.g. 650)",
    min: 0, max: 720, step: 1,
    description: "For MBBS, BDS, BAMS, BHMS, BPT, B.Sc Nursing admissions. Single exam for all medical colleges.",
    official: "https://neet.nta.nic.in",
    counseling: "https://mcc.nic.in",
    bands: [
      {
        range: "680 – 720 (Rank ~1–200)",
        minV: 680, maxV: 720,
        tier: "AIIMS / Top MBBS",
        colleges: [
          { name: "AIIMS New Delhi — MBBS", location: "New Delhi", branch: "MBBS", notes: "Score 700+ generally. India's most prestigious medical college." },
          { name: "AIIMS Jodhpur / Rishikesh / Bhopal", location: "Various", branch: "MBBS", notes: "Score 680–700; AIR ~50–500" },
          { name: "JIPMER Puducherry — MBBS", location: "Puducherry", branch: "MBBS", notes: "Score 680+; excellent clinical exposure" },
          { name: "Maulana Azad Medical College Delhi — MBBS", location: "Delhi", branch: "MBBS", notes: "Best state college in Delhi; score 670+" },
        ]
      },
      {
        range: "640 – 679 (Rank ~200–2000)",
        minV: 640, maxV: 679,
        tier: "Top Govt MBBS",
        colleges: [
          { name: "Grant Medical College Mumbai", location: "Mumbai", branch: "MBBS", notes: "State quota" },
          { name: "KGMU Lucknow — MBBS", location: "Lucknow", branch: "MBBS", notes: "Best in North India outside Delhi" },
          { name: "Govt Medical College Nagpur / Pune", location: "Maharashtra", branch: "MBBS", notes: "State quota" },
          { name: "Stanley Medical College Chennai", location: "Chennai", branch: "MBBS", notes: "TN state merit" },
          { name: "SMS Medical College Jaipur", location: "Rajasthan", branch: "MBBS", notes: "" },
        ]
      },
      {
        range: "600 – 639 (Rank ~2000–15000)",
        minV: 600, maxV: 639,
        tier: "Good Govt MBBS (State quota)",
        colleges: [
          { name: "State Govt Medical Colleges (tier-2)", location: "Your state", branch: "MBBS", notes: "State quota seats; depends heavily on your home state" },
          { name: "VMMC Delhi (via Delhi state quota)", location: "Delhi", branch: "MBBS", notes: "Excellent if Delhi domicile" },
          { name: "B.J. Medical College Ahmedabad", location: "Gujarat", branch: "MBBS", notes: "Gujarat domicile" },
          { name: "Bangalore Medical College", location: "Karnataka", branch: "MBBS", notes: "Karnataka state quota" },
        ]
      },
      {
        range: "550 – 599 (Rank ~15000–50000)",
        minV: 550, maxV: 599,
        tier: "Govt MBBS / Private MBBS",
        colleges: [
          { name: "Lower-tier state govt medical colleges", location: "Your state", branch: "MBBS", notes: "Depends on state and category; OBC/SC/ST have lower cutoffs" },
          { name: "Private MBBS (affordable private colleges)", location: "Various", branch: "MBBS", notes: "₹50 lakh–1.5 Cr total fees; research college before paying" },
          { name: "BDS at good govt dental colleges", location: "Pan India", branch: "BDS", notes: "Score 540–580 opens govt BDS; excellent career" },
          { name: "AIIMS Allied health programs (PT, Nursing)", location: "Pan India", branch: "BPT / Nursing", notes: "" },
        ]
      },
      {
        range: "450 – 549",
        minV: 450, maxV: 549,
        tier: "BDS / BAMS / Private",
        colleges: [
          { name: "Govt / Private Dental Colleges — BDS", location: "Pan India", branch: "BDS", notes: "BDS is a great career — don't see it as consolation" },
          { name: "BAMS (Ayurveda) Govt Colleges", location: "Pan India", branch: "BAMS", notes: "AYUSH growing; Govt BAMS colleges are quality" },
          { name: "BHMS (Homeopathy) Govt Colleges", location: "Pan India", branch: "BHMS", notes: "" },
          { name: "B.Sc Nursing at AIIMS / CMC Vellore", location: "Various", branch: "Nursing", notes: "Excellent career + international pathway" },
          { name: "B.Pharm at good colleges", location: "Pan India", branch: "B.Pharm", notes: "India = pharmacy of world; great career" },
        ]
      },
      {
        range: "Below 450 (Qualifying only)",
        minV: 0, maxV: 449,
        tier: "Qualifying Range",
        colleges: [
          { name: "Private BAMS / BHMS / BDS", location: "Pan India", branch: "BAMS/BHMS/BDS", notes: "Quality varies; research before joining" },
          { name: "B.Sc Nursing / Paramedical", location: "Pan India", branch: "Allied Health", notes: "Excellent career, especially with UK/Canada migration pathway" },
          { name: "B.Pharm / D.Pharm", location: "Pan India", branch: "Pharmacy", notes: "India pharma sector = excellent career" },
          { name: "Consider re-attempting NEET", location: "—", branch: "—", notes: "One drop year with focused preparation often jumps score by 80–150 marks" },
        ]
      },
    ]
  },
  {
    id: "bitsat",
    label: "BITSAT",
    color: C.bitsat,
    icon: "🎯",
    stream: "PCM",
    metric: "score",
    metricLabel: "Score out of 450 (e.g. 360)",
    min: 200, max: 450, step: 1,
    description: "For BITS Pilani, Goa, Hyderabad. Fully independent of JEE. Best non-IIT private option.",
    official: "https://www.bitsadmission.com",
    counseling: "https://www.bitsadmission.com",
    bands: [
      {
        range: "380 – 450",
        minV: 380, maxV: 450,
        tier: "BITS Pilani — Top Branches",
        colleges: [
          { name: "BITS Pilani — Computer Science (B.E.)", location: "Rajasthan", branch: "CSE", notes: "380+ generally. Best private engineering college in India." },
          { name: "BITS Pilani — Electronics & Instrumentation", location: "Rajasthan", branch: "E&I", notes: "375+" },
          { name: "BITS Pilani — Electrical & Electronics", location: "Rajasthan", branch: "EEE", notes: "370+" },
        ]
      },
      {
        range: "360 – 379",
        minV: 360, maxV: 379,
        tier: "BITS Goa / Pilani other branches",
        colleges: [
          { name: "BITS Goa — CSE", location: "Goa", branch: "CSE", notes: "~355–365. Beautiful campus; same quality as Pilani." },
          { name: "BITS Pilani — Mechanical / Chemical / Civil", location: "Rajasthan", branch: "Core branches", notes: "" },
          { name: "BITS Goa — EEE / E&I", location: "Goa", branch: "EEE", notes: "" },
        ]
      },
      {
        range: "340 – 359",
        minV: 340, maxV: 359,
        tier: "BITS Hyderabad",
        colleges: [
          { name: "BITS Hyderabad — CSE", location: "Hyderabad", branch: "CSE", notes: "~345–358. Good placements; Hyderabad tech ecosystem advantage." },
          { name: "BITS Goa / Pilani — Lower branches", location: "Various", branch: "Mech/Civil/Chem", notes: "" },
          { name: "BITS Hyderabad — EEE / Mech", location: "Hyderabad", branch: "EEE/Mech", notes: "" },
        ]
      },
      {
        range: "Below 340",
        minV: 0, maxV: 339,
        tier: "BITS not available — use JEE score",
        colleges: [
          { name: "Fall back to JEE Main NIT options", location: "Via JoSAA", branch: "Various", notes: "" },
          { name: "VIT / Manipal / SRM via their respective exams", location: "Various", branch: "Various", notes: "VITEEE, MET, SRMJEEE are separate exams" },
        ]
      },
    ]
  },
  {
    id: "clat",
    label: "CLAT",
    color: C.clat,
    icon: "⚖️",
    stream: "Humanities / Any",
    metric: "rank",
    metricLabel: "CLAT Rank (e.g. 200)",
    min: 1, max: 5000, step: 1,
    description: "For National Law Universities (NLUs) 5-year integrated BA LLB / BBA LLB programs.",
    official: "https://consortiumofnlus.ac.in",
    counseling: "https://consortiumofnlus.ac.in",
    bands: [
      {
        range: "Rank 1 – 50",
        minV: 1, maxV: 50,
        tier: "NLS Bangalore (Top NLU)",
        colleges: [
          { name: "NLSIU Bangalore — BA LLB", location: "Bangalore", branch: "BA LLB (5 yr)", notes: "India's #1 law school. Harvard of Indian law. Every law firm wants NLS grads." },
        ]
      },
      {
        range: "Rank 51 – 200",
        minV: 51, maxV: 200,
        tier: "Top NLUs",
        colleges: [
          { name: "NALSAR Hyderabad — BA LLB", location: "Hyderabad", branch: "BA LLB", notes: "Rank ~50–150. Excellent law school; strong moot court tradition." },
          { name: "WBNUJS Kolkata — BA LLB", location: "Kolkata", branch: "BA LLB", notes: "Rank ~100–200. Very strong for IP and corporate law." },
          { name: "NLU Jodhpur — BA LLB", location: "Jodhpur", branch: "BA LLB", notes: "Rank ~150–300. Great campus; strong IPR dept." },
          { name: "GNLU Gandhinagar — BA LLB", location: "Gandhinagar", branch: "BA LLB", notes: "Rank ~200–400. Good corporate law placements." },
        ]
      },
      {
        range: "Rank 201 – 600",
        minV: 201, maxV: 600,
        tier: "Good NLUs",
        colleges: [
          { name: "Symbiosis Law School Pune — BBA LLB", location: "Pune", branch: "BBA LLB", notes: "Top private law school; separate SET exam too" },
          { name: "NLU Lucknow — BA LLB", location: "Lucknow", branch: "BA LLB", notes: "Good for North India corporate law network" },
          { name: "RMLNLU Lucknow / NLU Odisha", location: "Various", branch: "BA LLB", notes: "" },
          { name: "MNLU Mumbai / Nagpur / Aurangabad", location: "Maharashtra", branch: "BA LLB", notes: "New but Maharashtra state backing" },
        ]
      },
      {
        range: "Rank 601 – 2000",
        minV: 601, maxV: 2000,
        tier: "Decent NLUs / Private Law Schools",
        colleges: [
          { name: "Newer NLUs (20+ NLUs now exist)", location: "Various states", branch: "BA LLB", notes: "NLU brand recognized; research specific NLU before joining" },
          { name: "Christ University Law School", location: "Bangalore", branch: "BA LLB", notes: "Strong private option; good placements" },
          { name: "Jindal Global Law School", location: "Sonipat", branch: "BA LLB", notes: "High fees (₹3–4 lakh/yr) but top 10 private law school" },
        ]
      },
      {
        range: "Rank 2001+",
        minV: 2001, maxV: 5000,
        tier: "Consider AILET / State Law Exams",
        colleges: [
          { name: "NLU Delhi — via AILET (separate exam)", location: "Delhi", branch: "BA LLB", notes: "AILET is separate from CLAT — NLU Delhi rank 2 in India" },
          { name: "State law universities (BHU, DU Law Faculty)", location: "Pan India", branch: "LLB / BA LLB", notes: "DU Law Faculty highly respected; CUET for admission" },
          { name: "Symbiosis / Christ / Jindal — via separate exams", location: "Pune/Bangalore/Sonipat", branch: "BA LLB", notes: "These have own entrances — CLAT rank not primary criterion" },
        ]
      },
    ]
  },
  {
    id: "cat",
    label: "CAT (MBA)",
    color: C.cat,
    icon: "📊",
    stream: "Commerce / Any",
    metric: "percentile",
    metricLabel: "CAT Percentile (e.g. 98)",
    min: 50, max: 100, step: 0.1,
    description: "For MBA admission to IIMs and top business schools. Any graduate can appear.",
    official: "https://iimcat.ac.in",
    counseling: "Individual IIM websites",
    bands: [
      {
        range: "99.5 – 100",
        minV: 99.5, maxV: 100,
        tier: "IIM ABC",
        colleges: [
          { name: "IIM Ahmedabad — MBA (PGP)", location: "Ahmedabad", branch: "MBA", notes: "Median package ₹34 LPA (2024). Best B-school in India. Consulting/Finance/FMCG top recruiters." },
          { name: "IIM Bangalore — MBA (PGP)", location: "Bangalore", branch: "MBA", notes: "Strong for consulting, tech-MBA. McKinsey, BCG, Bain recruit heavily." },
          { name: "IIM Calcutta — MBA (PGP)", location: "Kolkata", branch: "MBA", notes: "Finance stronghold. Strongest for investment banking, PE/VC." },
        ]
      },
      {
        range: "98 – 99.5",
        minV: 98, maxV: 99.5,
        tier: "IIM LKI / FMS Delhi",
        colleges: [
          { name: "IIM Lucknow — PGP", location: "Lucknow", branch: "MBA", notes: "Median ₹28 LPA. Strong for FMCG, consulting." },
          { name: "IIM Kozhikode — PGP", location: "Kozhikode", branch: "MBA", notes: "Beautiful campus; strong B-school." },
          { name: "IIM Indore — PGP", location: "Indore", branch: "MBA", notes: "Median ₹25+ LPA." },
          { name: "FMS Delhi — MBA", location: "Delhi", branch: "MBA", notes: "Fees: ₹10,000/year (virtually free). Package ₹25+ LPA median. Best ROI MBA in India." },
          { name: "XLRI Jamshedpur — HRM / BM", location: "Jamshedpur", branch: "MBA HR / Business Mgmt", notes: "Top for HR. Uses XAT exam (separate from CAT)" },
        ]
      },
      {
        range: "95 – 98",
        minV: 95, maxV: 98,
        tier: "New IIMs / MDI / IIFT",
        colleges: [
          { name: "IIM Shillong / Raipur / Ranchi / Rohtak / Sirmaur", location: "Various", branch: "MBA", notes: "New IIMs; lower package but IIM brand valuable" },
          { name: "MDI Gurgaon — PGPM", location: "Gurgaon", branch: "MBA", notes: "Excellent for consulting; NCR location advantage. Package ~₹20 LPA." },
          { name: "IIFT Delhi/Kolkata — MBA IB", location: "Delhi/Kolkata", branch: "MBA (International Business)", notes: "Best for international trade, export-import careers. Separate IIFT exam." },
          { name: "JBIMS Mumbai — MMS", location: "Mumbai", branch: "MMS (MBA equivalent)", notes: "₹3 lakh fees; ₹18+ LPA median. Excellent ROI." },
        ]
      },
      {
        range: "90 – 95",
        minV: 90, maxV: 95,
        tier: "Good B-Schools",
        colleges: [
          { name: "SPJIMR Mumbai — PGDM", location: "Mumbai", branch: "PGDM", notes: "Work experience preferred; top social awareness program" },
          { name: "IMT Ghaziabad — PGDM", location: "Ghaziabad", branch: "PGDM", notes: "Good for marketing; NCR location" },
          { name: "Great Lakes Chennai — PGPM", location: "Chennai", branch: "PGPM", notes: "Good for post-experience candidates" },
          { name: "TAPMI Manipal / FORE Delhi", location: "Manipal/Delhi", branch: "PGDM", notes: "Solid mid-tier options" },
        ]
      },
      {
        range: "80 – 90",
        minV: 80, maxV: 90,
        tier: "Decent B-Schools",
        colleges: [
          { name: "NMIMS Mumbai — MBA", location: "Mumbai", branch: "MBA", notes: "Uses NMAT exam (separate); CAT score accepted too" },
          { name: "Symbiosis Pune — MBA", location: "Pune", branch: "MBA", notes: "Uses SNAP exam; good Maharashtra option" },
          { name: "Alliance University / Christ University MBA", location: "Bangalore", branch: "MBA", notes: "Private; research placement data carefully" },
        ]
      },
      {
        range: "Below 80",
        minV: 50, maxV: 80,
        tier: "Consider alternatives",
        colleges: [
          { name: "Consider re-attempting CAT", location: "—", branch: "—", notes: "Most IIM admits take 2–3 attempts. One more year of work experience + CAT prep = better outcome." },
          { name: "GMAT for international MBA", location: "USA/UK/Singapore", branch: "MBA", notes: "GMAT 700+ opens ISB Hyderabad, SP Jain Singapore, NUS Singapore" },
          { name: "ISB Hyderabad (work experience + GMAT)", location: "Hyderabad", branch: "MBA", notes: "India's best for professionals: needs 2+ years work exp + GMAT 700+. Median package ₹34 LPA." },
        ]
      },
    ]
  },
  {
    id: "nata",
    label: "NATA",
    color: C.nata,
    icon: "🏛️",
    stream: "PCM / Any",
    metric: "score",
    metricLabel: "NATA Score out of 200 (e.g. 135)",
    min: 0, max: 200, step: 1,
    description: "For B.Arch admissions to most architecture colleges (except NLU/NITs which use JEE Paper 2).",
    official: "https://www.nata.in",
    counseling: "State-level counseling for each state",
    bands: [
      {
        range: "150 – 200",
        minV: 150, maxV: 200,
        tier: "Top Architecture Schools",
        colleges: [
          { name: "SPA New Delhi (via JEE Paper 2 rank < 500)", location: "Delhi", branch: "B.Arch", notes: "Note: SPA uses JEE Paper 2, not NATA. Best architecture school in India." },
          { name: "CEPT University Ahmedabad", location: "Ahmedabad", branch: "B.Arch", notes: "NATA 150+ or own entrance. Design-research focused. Top 3 architecture school." },
          { name: "Sir JJ College of Architecture Mumbai", location: "Mumbai", branch: "B.Arch", notes: "Oldest architecture school in Asia. MHT-CET + NATA for Maharashtra admissions." },
        ]
      },
      {
        range: "130 – 149",
        minV: 130, maxV: 149,
        tier: "Very Good Architecture Colleges",
        colleges: [
          { name: "Chandigarh College of Architecture", location: "Chandigarh", branch: "B.Arch", notes: "Government college; excellent infrastructure" },
          { name: "NIT Trichy / NIT Calicut — B.Arch (via JEE Paper 2)", location: "TN/Kerala", branch: "B.Arch", notes: "NITs use JEE Paper 2; NATA for most others" },
          { name: "BMS College of Engineering — Architecture", location: "Bangalore", branch: "B.Arch", notes: "Karnataka state merit + NATA" },
          { name: "MEASI Academy of Architecture", location: "Chennai", branch: "B.Arch", notes: "NATA 130+" },
        ]
      },
      {
        range: "110 – 129",
        minV: 110, maxV: 129,
        tier: "Good Private Architecture Schools",
        colleges: [
          { name: "Manipal School of Architecture", location: "Manipal", branch: "B.Arch", notes: "Good private option; strong industry connections" },
          { name: "SRM Architecture / VIT Architecture", location: "TN", branch: "B.Arch", notes: "Private; NATA 110+" },
          { name: "School of Architecture Sushant University", location: "Gurgaon", branch: "B.Arch", notes: "" },
          { name: "State govt architecture colleges (tier-2)", location: "Your state", branch: "B.Arch", notes: "Affordable; check NATA cutoff for your state" },
        ]
      },
      {
        range: "Below 110",
        minV: 0, maxV: 109,
        tier: "Reattempt or private options",
        colleges: [
          { name: "Consider reattempting NATA (held twice yearly)", location: "—", branch: "—", notes: "Drawing practice significantly improves NATA score; targetable in 3–6 months" },
          { name: "Private architecture colleges (lower cutoff)", location: "Pan India", branch: "B.Arch", notes: "Many private architecture schools accept NATA 100+" },
        ]
      },
    ]
  },
  {
    id: "nchmct",
    label: "NCHMCT JEE",
    color: C.nchmct,
    icon: "🏨",
    stream: "Any",
    metric: "rank",
    metricLabel: "NCHMCT Rank (e.g. 500)",
    min: 1, max: 20000, step: 1,
    description: "For IHM (Institute of Hotel Management) admissions — India's premier hospitality colleges.",
    official: "https://nchmjee.nta.nic.in",
    counseling: "https://www.nchm.nic.in",
    bands: [
      {
        range: "Rank 1 – 500",
        minV: 1, maxV: 500,
        tier: "Top Central IHMs",
        colleges: [
          { name: "IHM Mumbai (Dadar) — B.Sc HHA", location: "Mumbai", branch: "Hotel & Hospitality Admin", notes: "Best IHM in India. Oberoi, Taj, Marriott direct recruitment." },
          { name: "IHM Delhi (Pusa) — B.Sc HHA", location: "New Delhi", branch: "HHA", notes: "Top 2 IHM; excellent Delhi hotel industry network" },
          { name: "IHM Oberoi OCLD Aurangabad", location: "Aurangabad", branch: "B.Sc HHA", notes: "Run by Oberoi Group. Separate entrance. 100% Oberoi placement guaranteed." },
        ]
      },
      {
        range: "Rank 501 – 1500",
        minV: 501, maxV: 1500,
        tier: "Good Central IHMs",
        colleges: [
          { name: "IHM Chennai / Bangalore / Kolkata", location: "South/East India", branch: "B.Sc HHA", notes: "Excellent metro-city IHMs with strong industry placement" },
          { name: "IHM Hyderabad / Ahmedabad", location: "Telangana / Gujarat", branch: "B.Sc HHA", notes: "" },
          { name: "IHM Bhopal / Jaipur", location: "MP / Rajasthan", branch: "B.Sc HHA", notes: "" },
        ]
      },
      {
        range: "Rank 1501 – 5000",
        minV: 1501, maxV: 5000,
        tier: "State IHMs / Newer IHMs",
        colleges: [
          { name: "State IHMs (affiliated to NCHMCT)", location: "Various states", branch: "B.Sc HHA", notes: "Quality varies; research specific state IHM" },
          { name: "WGSHA Manipal (ITC tie-up)", location: "Manipal", branch: "BHM", notes: "Separate Manipal entrance; ITC Welcomgroup placement premium" },
        ]
      },
      {
        range: "Rank 5001+",
        minV: 5001, maxV: 20000,
        tier: "Private HM Colleges",
        colleges: [
          { name: "IIHM / Amity / Vatel Hotel School", location: "Pan India", branch: "BHM", notes: "Private; research placement track record carefully" },
        ]
      },
    ]
  },
  {
    id: "nid_dat",
    label: "NID DAT",
    color: C.nid_dat,
    icon: "🎨",
    stream: "Any (creative)",
    metric: "stage",
    metricLabel: "Stage reached (1=Prelims, 2=Studio Test, 3=Selected)",
    min: 1, max: 3, step: 1,
    description: "For B.Des admissions to NID campuses. 3-stage process: Prelims → Studio Test → Interview.",
    official: "https://admissions.nid.edu",
    counseling: "https://admissions.nid.edu",
    bands: [
      {
        range: "Stage 3 — Interview Cleared (Selected)",
        minV: 3, maxV: 3,
        tier: "NID Campus — Congratulations!",
        colleges: [
          { name: "NID Ahmedabad — B.Des (Product/Communication/Textile/Fashion/Film)", location: "Ahmedabad", branch: "B.Des", notes: "India's most prestigious design school. 5–6% selection rate. Placement: Tata, Google, Frog Design, Godrej." },
          { name: "NID Delhi / Bengaluru / Andhra / Jorhat / Kurukshetra", location: "Multiple campuses", branch: "B.Des", notes: "Satellite campuses; same quality education, different specializations" },
        ]
      },
      {
        range: "Stage 2 — Studio Test cleared (awaiting interview)",
        minV: 2, maxV: 2,
        tier: "Strong Chance at NID",
        colleges: [
          { name: "NID Ahmedabad (shortlisted)", location: "Ahmedabad", branch: "B.Des", notes: "Prepare intensely for portfolio review + interview. Show your design process, not just final output." },
          { name: "Parallel: Apply to UCEED (IIT Design)", location: "IIT Bombay/Delhi/Guwahati", branch: "B.Des", notes: "UCEED is in January; plan for both simultaneously" },
        ]
      },
      {
        range: "Stage 1 — Prelims only / Not yet cleared",
        minV: 1, maxV: 1,
        tier: "Keep Building Portfolio",
        colleges: [
          { name: "NIFT — National Institute of Fashion Technology", location: "Delhi/Mumbai/Chennai etc.", branch: "B.Des Fashion/Communication", notes: "Separate NIFT exam; different skill set focus. Easier to crack than NID." },
          { name: "UCEED — IIT Bombay B.Des", location: "IIT Bombay/Delhi/Guwahati", branch: "B.Des", notes: "More structured exam; CBT based. Less subjective than NID DAT." },
          { name: "MIT ADT Pune / Srishti Manipal / Symbiosis Design", location: "Various", branch: "B.Des", notes: "Private design schools with own entrances" },
          { name: "Pearl Academy Delhi / Amity Design", location: "Delhi", branch: "B.Des", notes: "Private options with good industry networks" },
        ]
      },
    ]
  },
];
