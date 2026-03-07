export const STREAMS = [
  // ═══════════════════════════════════════
  // STREAM 1: SCIENCE PCM
  // ═══════════════════════════════════════
  {
    id: "pcm", colorKey: "pcm", icon: "⚗️",
    label: "Science — PCM",
    tagline: "Physics · Chemistry · Mathematics",
    who_should_pick: "You enjoy solving mathematical problems, love understanding how machines/systems work, score well in Maths & Physics, like logical puzzles, want engineering/technology/defence careers.",
    who_should_skip: "You dislike Maths heavily, find theory boring with no application interest, are more drawn to people/society/arts.",
    class10_signal: "Scoring 85%+ in Maths & Science and finding problems 'fun rather than stressful' is the strongest indicator.",
    categories: [
      {
        label: "Engineering & Technology",
        icon: "🔧",
        overview: "The largest employer of PCM students. India produces 1.5M engineers/year. Quality of college matters enormously — IITs, NITs, BITS produce top outcomes.",
        paths: [
          {
            icon: "💻", label: "Computer Science Engineering (CSE / IT / AI-ML)",
            degree: "B.Tech CSE — 4 years", salary_range: "₹6–50 LPA+",
            who_fits: "Love coding even outside school, interested in logic/algorithms, enjoy building things digitally, play games and wonder how they're made, good at Maths (especially discrete math).",
            who_avoids: "You have zero interest in sitting at a computer for hours, find coding frustrating, prefer physical/outdoor work.",
            subjects_needed: ["Mathematics", "Physics", "Basic Logical Reasoning"],
            traits: ["Analytical", "Patient", "Problem-solver", "Detail-oriented", "Self-learner"],
            future: "The most future-proof field of our era. AI/ML, cloud computing, cybersecurity, quantum computing — all require CS foundational skills. India's IT export was $245B in FY24, growing 15%+ annually. Remote work means Indian developers can earn global salaries. Automation will change programming (AI assists coding) but WILL NOT eliminate skilled programmers — it will create more demand.",
            salary: [
              { stage: "Fresher (0-1 yr)", range: "₹6–18 LPA" },
              { stage: "3–5 Years", range: "₹15–40 LPA" },
              { stage: "7–10 Years / Senior", range: "₹35–1 Cr+" },
            ],
            exams: [
              {
                name: "JEE Main", icon: "🥇",
                conducted_by: "NTA (National Testing Agency)",
                mode: "Computer-Based (CBT)", frequency: "Twice/year (Jan & Apr)",
                syllabus: "Physics, Chemistry, Mathematics — based on NCERT Class 11 & 12 syllabus. Topics: Mechanics, Electrostatics, Optics, Organic/Inorganic/Physical Chemistry, Calculus, Algebra, Coordinate Geometry, Trigonometry, Vectors.",
                pattern: "90 questions (30 each PCM). MCQs + Integer-type. 3 hrs. +4 for correct, -1 for wrong (MCQs). Max score: 300. Conducted in Jan & Apr; best of 2 scores used for NIT/IIIT/GFTI admission via JoSAA counseling.",
                colleges: [
                  { name: "NIT Trichy — CSE", location: "Tamil Nadu", cutoff: "JEE Main ~98.5+ percentile (Gen)" },
                  { name: "NIT Warangal — CSE", location: "Telangana", cutoff: "~98.2+ percentile" },
                  { name: "IIIT Hyderabad", location: "Telangana", cutoff: "~99+ percentile or separate exam" },
                  { name: "DTU — CSE", location: "Delhi", cutoff: "~98+ percentile" },
                  { name: "NSUT — CSE", location: "Delhi", cutoff: "~97.5+ percentile" },
                ],
                prep_tips: [
                  "NCERT is the bible — master it completely before moving to other books",
                  "For Maths: HC Verma for concepts, Cengage series for problems",
                  "Previous year papers (last 10 yrs) are essential — repeat patterns exist",
                  "Mock tests weekly from October of Class 12",
                  "Focus on accuracy first, then speed",
                ],
                links: [
                  { label: "NTA JEE Main Official", url: "https://jeemain.nta.nic.in" },
                  { label: "JoSAA Counseling", url: "https://josaa.admissions.nic.in" },
                  { label: "Cutoff Trends (JoSAA)", url: "https://josaa.admissions.nic.in/applicant/seatmatrix/openingclosingranks.aspx" },
                ],
              },
              {
                name: "JEE Advanced", icon: "🏆",
                conducted_by: "IITs (rotational basis)",
                mode: "Computer-Based (CBT)", frequency: "Once/year (May–June)",
                syllabus: "Same PCM but DEEPER. Requires conceptual understanding beyond NCERT. IIT-JEE has unique question types (comprehension, matrix match, integer answer).",
                pattern: "2 papers × 3 hrs each. Both mandatory. Complex multi-correct MCQs, integer type. No fixed marks scheme — varies each year. Only top 2.5 lakh JEE Main qualifiers can appear.",
                colleges: [
                  { name: "IIT Bombay — CSE", location: "Mumbai", cutoff: "AIR 1–65 (approx)" },
                  { name: "IIT Delhi — CSE", location: "Delhi", cutoff: "AIR 1–100" },
                  { name: "IIT Madras — CSE", location: "Chennai", cutoff: "AIR 1–150" },
                  { name: "IIT Kanpur — CSE", location: "Kanpur", cutoff: "AIR 1–200" },
                  { name: "IIT Kharagpur — CSE", location: "Kharagpur", cutoff: "AIR 1–300" },
                  { name: "IIT Roorkee — CSE", location: "Roorkee", cutoff: "AIR 1–500" },
                ],
                prep_tips: [
                  "JEE Advanced requires 2 years of dedicated preparation — begin in Class 11",
                  "Understand concepts deeply — questions are designed to test application, not memory",
                  "Solve 15–20 years of IIT-JEE papers (pre-2013 also useful)",
                  "Join a coaching institute (FIITJEE, Allen, Resonance, Aakash) OR use self-study with Unacademy/Physics Wallah",
                  "Mental health matters: burnout is real, take breaks",
                ],
                links: [
                  { label: "JEE Advanced Official", url: "https://jeeadv.ac.in" },
                  { label: "IIT Rankings & Cutoffs", url: "https://josaa.admissions.nic.in" },
                ],
              },
              {
                name: "BITSAT", icon: "🎯",
                conducted_by: "BITS Pilani",
                mode: "Computer-Based, Online", frequency: "Once/year (May–Jun)",
                syllabus: "PCM (Class 11+12) + English Proficiency + Logical Reasoning. BITS syllabus is largely NCERT-based but questions are application-focused.",
                pattern: "130 questions, 3 hrs. Physics (40), Chemistry (40), Maths (45), English (10), Reasoning (10). +3 for correct, -1 for wrong. Bonus 12 questions if all 130 answered with time left.",
                colleges: [
                  { name: "BITS Pilani — CS", location: "Rajasthan", cutoff: "~360–380/450" },
                  { name: "BITS Goa — CS", location: "Goa", cutoff: "~345–365/450" },
                  { name: "BITS Hyderabad — CS", location: "Hyderabad", cutoff: "~340–360/450" },
                ],
                prep_tips: [
                  "BITS is the best non-IIT option for CS — worth serious preparation",
                  "Speed is crucial: 130 qs in 180 mins = ~1.4 min/question",
                  "English and Reasoning sections are easy scoring — don't skip",
                  "Practice BITSAT mock tests available on official website",
                ],
                links: [
                  { label: "BITSAT Official", url: "https://www.bitsadmission.com" },
                  { label: "BITS Pilani", url: "https://www.bits-pilani.ac.in" },
                ],
              },
              {
                name: "VITEEE / MET / SRMJEEE", icon: "📋",
                conducted_by: "VIT / Manipal / SRM University",
                mode: "Computer-Based / Online", frequency: "Once/year (Apr–May)",
                syllabus: "PCM + English + Aptitude (varies by exam). Generally easier than JEE.",
                pattern: "VITEEE: 125 qs, 2.5 hrs. MET: 200 qs, 2.5 hrs. SRMJEEE: 125 qs, 2.5 hrs.",
                colleges: [
                  { name: "VIT Vellore — CSE", location: "Tamil Nadu", cutoff: "VITEEE rank < 5,000" },
                  { name: "Manipal MIT — CSE", location: "Karnataka", cutoff: "MET rank < 3,000" },
                  { name: "SRM KTR — CSE", location: "Tamil Nadu", cutoff: "SRMJEEE rank < 5,000" },
                ],
                prep_tips: [
                  "These are good backup options — prepare for JEE Main and these are auto-covered",
                  "Focus on accuracy; negative marking exists in most",
                ],
                links: [
                  { label: "VITEEE", url: "https://viteee.vit.ac.in" },
                  { label: "Manipal MET", url: "https://manipal.edu/mu/admissions/met.html" },
                  { label: "SRMJEEE", url: "https://www.srmist.edu.in/admission/srmjeee" },
                ],
              },
            ],
            roadmap: {
              years: "4 Years of B.Tech CSE",
              years_plan: [
                {
                  year: "Year 1 — Foundation",
                  focus: [
                    "Master C/C++ programming — it's the bedrock",
                    "Learn Data Structures basics: arrays, linked lists, stacks, queues",
                    "Build your GitHub account — start committing code from Day 1",
                    "Explore: attend college tech fests, join coding club",
                    "Start competitive coding: Codeforces, LeetCode (easy problems)",
                    "CGPA target: maintain 8+ (many companies have CGPA cutoffs)",
                  ],
                },
                {
                  year: "Year 2 — Skill Building",
                  focus: [
                    "Master DSA (Data Structures & Algorithms) — this decides placement",
                    "Learn one web framework: React (frontend) or Django/Node (backend)",
                    "Do your first internship or open-source contribution",
                    "Start solving LeetCode Medium problems (100+ problems target)",
                    "Learn about databases: SQL (PostgreSQL), NoSQL (MongoDB)",
                    "Participate in college hackathons — build real projects",
                  ],
                },
                {
                  year: "Year 3 — Specialization + Internship",
                  focus: [
                    "Critical year: Secure a summer internship at a product company",
                    "Choose your specialization: AI/ML, Full Stack, Cybersecurity, Cloud",
                    "For AI/ML: learn Python, Numpy, Pandas, Scikit-learn, basics of PyTorch",
                    "Build 2–3 strong portfolio projects (not tutorials — your own ideas)",
                    "Start applying for off-campus internships via LinkedIn, AngelList",
                    "Prepare for placement season: mock interviews, system design basics",
                  ],
                },
                {
                  year: "Year 4 — Placement + Future Planning",
                  focus: [
                    "Campus placements begin in Aug–Nov — be ready by July",
                    "Master System Design (for senior/FAANG-tier roles, critical even for freshers now)",
                    "Crack competitive programming: aim for LeetCode 200+ problems solved",
                    "Network actively on LinkedIn — many off-campus offers come this way",
                    "If targeting FAANG: start 6 months early, solve 300+ LeetCode problems",
                    "Consider higher studies (MS/MTech) vs job — make an informed choice",
                  ],
                },
              ],
              key_tip: "The single biggest mistake CSE students make is ignoring DSA and just doing tutorials. Companies like Google, Microsoft, Amazon hire 90% on DSA + problem-solving ability. Start LeetCode in Year 1 itself.",
            },
            resources: [
              { label: "NTA JEE Main", url: "https://jeemain.nta.nic.in" },
              { label: "JEE Advanced", url: "https://jeeadv.ac.in" },
              { label: "NIRF Rankings", url: "https://www.nirfindia.org/Rankings/2024/EngineeringRanking.html" },
              { label: "JoSAA Counseling", url: "https://josaa.admissions.nic.in" },
            ],
          },
          {
            icon: "⚡", label: "Electrical / Electronics Engineering (EEE / ECE)",
            degree: "B.Tech EEE / ECE — 4 years", salary_range: "₹4–25 LPA",
            who_fits: "Fascinated by circuits, electronics, how your phone works internally, interested in robotics, IoT, embedded systems, VLSI chip design.",
            who_avoids: "Purely software-minded with no interest in hardware, find circuit diagrams confusing and boring.",
            subjects_needed: ["Physics (Electrostatics)", "Mathematics", "Basic Electronics"],
            traits: ["Technical curiosity", "Precision", "Methodical", "Patient with hardware"],
            future: "India's semiconductor mission (₹76,000 Cr incentive package) is making chip design / VLSI a booming field. IoT, 5G/6G infrastructure, embedded systems in EVs and smart devices = massive demand. VLSI engineers are among the highest paid in engineering.",
            salary: [
              { stage: "Fresher", range: "₹4–10 LPA" },
              { stage: "3–5 Years", range: "₹10–22 LPA" },
              { stage: "VLSI / Senior", range: "₹20–50 LPA" },
            ],
            exams: [
              {
                name: "JEE Main / Advanced", icon: "🥇",
                conducted_by: "NTA / IITs",
                mode: "CBT", frequency: "Twice/year",
                syllabus: "Same as CSE — PCM (Class 11–12 NCERT + beyond)",
                pattern: "Same as CSE above. EEE/ECE branches at NITs require ~96–98 percentile; IITs require AIR 500–2500 range for ECE.",
                colleges: [
                  { name: "IIT Madras — EE", location: "Chennai", cutoff: "JEE Advanced AIR ~300–600" },
                  { name: "IIT Bombay — EE", location: "Mumbai", cutoff: "AIR ~300–700" },
                  { name: "NIT Trichy — ECE", location: "Tamil Nadu", cutoff: "JEE Main ~97.5 percentile" },
                  { name: "IIT Roorkee — ECE", location: "Roorkee", cutoff: "AIR ~800–1500" },
                ],
                prep_tips: ["Same as JEE CSE preparation above", "Focus extra on Physics — Electricity & Magnetism is core ECE territory"],
                links: [
                  { label: "JEE Main Official", url: "https://jeemain.nta.nic.in" },
                  { label: "JEE Advanced Official", url: "https://jeeadv.ac.in" },
                ],
              },
            ],
            roadmap: {
              years: "4 Years of B.Tech ECE/EEE",
              years_plan: [
                { year: "Year 1", focus: ["Learn C programming (essential for embedded)", "Understand basic electronics (Ohm's law to op-amps)", "Build small Arduino/Raspberry Pi projects", "Join robotics or electronics club"] },
                { year: "Year 2", focus: ["Study Digital Electronics, Signals & Systems deeply", "Learn MATLAB and/or Python for signal processing", "Start VLSI basics: learn Verilog/VHDL", "Explore: IoT projects with sensors"] },
                { year: "Year 3", focus: ["Choose specialization: VLSI / Embedded / Signal Processing / Communication", "For VLSI: learn Cadence/Synopsys tools (industry standard)", "Intern at semiconductor firms or robotics startups", "Apply for DRDO/ISRO research internships"] },
                { year: "Year 4", focus: ["GATE preparation if targeting PSU or M.Tech (crucial for ECE)", "GATE ECE opens ISRO, BSNL, BEL, BHEL, PGCIL and top M.Tech seats", "Core company placements: Texas Instruments, Qualcomm, Intel, MediaTek, Samsung R&D", "If software interested, pivot to coding (many ECE grads go into IT)"] },
              ],
              key_tip: "GATE exam is the most important exam for ECE students after B.Tech — it opens PSU jobs with salaries of ₹8–15 LPA and premium M.Tech seats at IITs. Start GATE prep in Year 3 itself.",
            },
            resources: [
              { label: "GATE Official", url: "https://gate2025.iitr.ac.in" },
              { label: "NIRF Rankings", url: "https://www.nirfindia.org" },
              { label: "Semiconductor India Program", url: "https://www.meity.gov.in/semiconductor" },
            ],
          },
          {
            icon: "🏗️", label: "Civil Engineering",
            degree: "B.Tech Civil — 4 years", salary_range: "₹4–18 LPA",
            who_fits: "Interested in construction, urban planning, infrastructure, want to build bridges/dams/smart cities, drawn to geography and spatial thinking.",
            who_avoids: "Want software/IT roles, have no interest in physical structures or outdoor fieldwork.",
            subjects_needed: ["Mathematics", "Physics", "Geography (helpful)"],
            traits: ["Detail-oriented", "Spatial thinker", "Systematic", "Field-ready"],
            future: "India's infra investment is ₹111 lakh crore under NIP (National Infrastructure Pipeline). Smart Cities Mission, AMRUT, affordable housing = huge demand. Govt/PSU roles extremely stable. Private sector consulting and real estate development pay well. UPSC ESE (Engineering Services) is a prestigious route.",
            salary: [
              { stage: "Fresher", range: "₹3.5–8 LPA" },
              { stage: "5 Years", range: "₹8–18 LPA" },
              { stage: "Govt/PSU (CPWD, NHAI)", range: "₹8–15 LPA + perks" },
            ],
            exams: [
              {
                name: "JEE Main (for NITs)", icon: "🎯",
                conducted_by: "NTA", mode: "CBT", frequency: "Twice/year",
                syllabus: "PCM Class 11–12",
                pattern: "Same structure as CSE. Civil branches at good NITs require ~94–97 percentile.",
                colleges: [
                  { name: "NIT Warangal — Civil", location: "Telangana", cutoff: "~96 percentile" },
                  { name: "IIT Roorkee — Civil", location: "Roorkee", cutoff: "AIR 800–2000" },
                  { name: "NIT Trichy — Civil", location: "Tamil Nadu", cutoff: "~95+ percentile" },
                ],
                prep_tips: ["Same JEE Main prep", "Civil has more flexibility — even 93–95 percentile opens good NITs"],
                links: [{ label: "JEE Main", url: "https://jeemain.nta.nic.in" }],
              },
              {
                name: "UPSC ESE (Engineering Services)", icon: "🏛️",
                conducted_by: "UPSC", mode: "Written + Interview", frequency: "Once/year",
                syllabus: "General Studies + Civil Engineering technical subjects (Structural, Geotechnical, Transportation, Environmental Engineering)",
                pattern: "Prelims (Objective) → Mains (Descriptive) → Personality Test. Prestigious Class-1 Gazetted Officer post.",
                colleges: [
                  { name: "CPWD (Central Public Works Dept)", location: "Pan India", cutoff: "ESE rank < 200 typically" },
                  { name: "Railways (RailTel, IRCON)", location: "Pan India", cutoff: "ESE rank < 500" },
                ],
                prep_tips: ["Start ESE prep in 3rd year of B.Tech", "Made Easy and IES Master are top coaching institutes for ESE"],
                links: [{ label: "UPSC ESE Official", url: "https://upsc.gov.in/examinations/engineering-services-examination" }],
              },
            ],
            roadmap: {
              years: "4 Years of B.Tech Civil",
              years_plan: [
                { year: "Year 1", focus: ["Master AutoCAD basics — industry standard tool", "Understand Engineering Drawing and Graphics", "Visit construction sites to understand real-world applications", "Learn basic surveying"] },
                { year: "Year 2", focus: ["Structural Analysis, Fluid Mechanics — core subjects, understand deeply", "Learn STAAD Pro or ETABS (structural design software)", "Do field visits: dams, bridges, construction sites"] },
                { year: "Year 3", focus: ["Decide track: Structural / Environmental / Transportation / Geotechnical", "Intern at construction company, NHAI, L&T, or consulting firm", "Start GATE/ESE preparation if targeting govt roles"] },
                { year: "Year 4", focus: ["GATE score opens M.Tech at IITs and PSU jobs", "Final year project: make it practical and industry-relevant", "Network with alumni in infra companies (L&T, DLF, Shapoorji Pallonji)"] },
              ],
              key_tip: "GATE Civil is arguably the most powerful exam for civil engineers — it unlocks NHAI, CPWD, BEL, BHEL, AAI jobs with excellent pay + stability, plus M.Tech at IIT Madras/Roorkee.",
            },
            resources: [
              { label: "UPSC ESE", url: "https://upsc.gov.in" },
              { label: "GATE Official", url: "https://gate2025.iitr.ac.in" },
              { label: "NIRF 2024", url: "https://www.nirfindia.org" },
            ],
          },
          {
            icon: "🚀", label: "Aerospace / Aeronautical Engineering",
            degree: "B.Tech Aerospace — 4 years", salary_range: "₹6–30 LPA",
            who_fits: "Deeply passionate about space, aviation, flight mechanics. Dreams of working at ISRO, NASA, or designing aircraft.",
            who_avoids: "Interest is casual 'I like space'; choose only if you're seriously fascinated with aerodynamics/propulsion.",
            subjects_needed: ["Physics (Mechanics)", "Mathematics", "Chemistry"],
            traits: ["Deeply curious", "Passionate about aviation/space", "Strong in Physics", "Research-minded"],
            future: "India's space sector opened to private companies (Skyroot, Agnikul, Pixxel). ISRO expanding. Global aerospace industry recovering post-COVID. Space tourism, satellite internet (Starlink competitors in India), defense aerospace = 30-year growth story.",
            salary: [
              { stage: "ISRO/DRDO", range: "₹7–15 LPA + perks" },
              { stage: "Private Aerospace", range: "₹8–25 LPA" },
              { stage: "Global (Airbus, Boeing)", range: "$60k–120k" },
            ],
            exams: [
              {
                name: "IIST (Indian Institute of Space Science & Technology) Entrance",
                icon: "🛸", conducted_by: "IIST Thiruvananthapuram", mode: "JEE Advanced score based", frequency: "Once/year",
                syllabus: "Based on JEE Advanced score + separate IIST round in JoSAA",
                pattern: "JEE Advanced qualifiers can apply for IIST separately. Graduates are ISRO employees from Day 1 of joining.",
                colleges: [
                  { name: "IIST Thiruvananthapuram", location: "Kerala", cutoff: "JEE Advanced AIR ~1500–4000" },
                ],
                prep_tips: ["IIST is the golden ticket for ISRO — join IIST and you're almost guaranteed ISRO job", "Prepare for JEE Advanced to unlock IIST"],
                links: [{ label: "IIST Official", url: "https://www.iist.ac.in" }],
              },
              {
                name: "JEE Advanced (for IIT Aerospace)",
                icon: "🏆", conducted_by: "IITs", mode: "CBT", frequency: "Once/year",
                syllabus: "Same PCM as JEE Advanced",
                pattern: "Same structure. Aerospace at IIT Bombay / Madras / Kharagpur requires AIR ~2000–6000.",
                colleges: [
                  { name: "IIT Bombay — Aerospace", location: "Mumbai", cutoff: "AIR ~2000–4000" },
                  { name: "IIT Madras — Aerospace", location: "Chennai", cutoff: "AIR ~3000–6000" },
                  { name: "IIT Kanpur — AE", location: "Kanpur", cutoff: "AIR ~2500–5500" },
                ],
                prep_tips: ["Standard JEE Advanced preparation applies"],
                links: [{ label: "JEE Advanced", url: "https://jeeadv.ac.in" }],
              },
            ],
            roadmap: {
              years: "4 Years B.Tech Aerospace",
              years_plan: [
                { year: "Year 1–2", focus: ["Master Fluid Mechanics and Thermodynamics — core of aerospace", "Learn MATLAB, ANSYS (simulation software)", "Join college aero design team (SAE Aero Design competitions are excellent)"] },
                { year: "Year 3", focus: ["Intern at HAL, NAL, ISRO, or private aerospace startups (Skyroot, Agnikul)", "Specialize: Propulsion / Structures / Aerodynamics / Avionics", "Apply for ISRO research internship (very competitive but worth applying)"] },
                { year: "Year 4", focus: ["GATE Aerospace for M.Tech/ISRO PSU path", "Final project: CFD analysis or wind tunnel experiment (impressive for placements)", "Network: ISRO recruitment is direct from IIST; for IIT grads, GATE + ISRO written test"] },
              ],
              key_tip: "IIST Thiruvananthapuram is the single best institution for anyone serious about ISRO — graduates are directly absorbed as ISRO scientists.",
            },
            resources: [
              { label: "IIST Official", url: "https://www.iist.ac.in" },
              { label: "ISRO Careers", url: "https://www.isro.gov.in/Careers.html" },
              { label: "GATE Aerospace", url: "https://gate2025.iitr.ac.in" },
            ],
          },
        ],
      },
      {
        label: "Architecture & Design",
        icon: "🏛️",
        overview: "Combines creative vision with technical knowledge. One of the few fields requiring both artistic and engineering skills.",
        paths: [
          {
            icon: "🏠", label: "B.Arch (Architecture)",
            degree: "B.Arch — 5 years", salary_range: "₹4–25 LPA",
            who_fits: "Strong drawing/sketching skills, love for design and aesthetics, interest in buildings and spaces, enjoys both art and maths/physics, can visualize 3D spaces mentally.",
            who_avoids: "No interest in drawing or design, purely science-oriented without creative inclination.",
            subjects_needed: ["Mathematics", "Drawing/Art", "Physics"],
            traits: ["Creative", "Spatial thinker", "Detail-oriented", "Patient", "Artistic"],
            future: "Smart city development, sustainable green buildings, interior design industry, urban planning. India's construction sector is the 2nd largest employer. Climate-conscious architecture growing rapidly globally. Own practice = very high income ceiling.",
            salary: [
              { stage: "Junior Architect", range: "₹3.5–7 LPA" },
              { stage: "5–8 Years", range: "₹8–20 LPA" },
              { stage: "Own Firm / Senior", range: "₹20 LPA–Unlimited" },
            ],
            exams: [
              {
                name: "NATA (National Aptitude Test in Architecture)",
                icon: "🎨", conducted_by: "COA (Council of Architecture)", mode: "Online + Drawing Test", frequency: "Twice/year",
                syllabus: "Drawing ability, aesthetic sensitivity, visual perception, critical thinking, 3D understanding, Mathematical reasoning, General Aptitude. No PCM-heavy content.",
                pattern: "Part A: Drawing Test (2 hrs) — freehand drawing on paper scanned and evaluated. Part B: PCM + General Aptitude (1.5 hrs) — CBT. Total 200 marks. NATA score valid for most private architecture colleges.",
                colleges: [
                  { name: "School of Planning & Architecture (SPA Delhi)", location: "Delhi", cutoff: "NATA ~120+ / JEE Paper 2 rank < 500" },
                  { name: "SPA Bhopal & Vijayawada", location: "MP/AP", cutoff: "NATA ~110+" },
                  { name: "CEPT University", location: "Ahmedabad", cutoff: "NATA ~130+" },
                  { name: "Chandigarh College of Architecture", location: "Chandigarh", cutoff: "NATA ~100+" },
                ],
                prep_tips: [
                  "Practice freehand drawing daily — this is non-negotiable for NATA",
                  "Study geometric forms, shading, perspective drawing",
                  "General Aptitude: logical reasoning, current architecture news",
                  "Visit famous buildings; understand architectural history",
                ],
                links: [
                  { label: "NATA Official", url: "https://www.nata.in" },
                  { label: "COA (Council of Architecture)", url: "https://www.coa.gov.in" },
                ],
              },
              {
                name: "JEE Main Paper 2 (B.Arch)",
                icon: "✏️", conducted_by: "NTA", mode: "CBT + Drawing", frequency: "Twice/year",
                syllabus: "Mathematics, Aptitude (Part II), Drawing (Part III)",
                pattern: "Mathematics (30 qs), Aptitude (50 qs), Drawing (2 qs, 70 marks). 400 total marks. Used for NIT, SPA admissions.",
                colleges: [
                  { name: "SPA Delhi (via JEE Paper 2)", location: "Delhi", cutoff: "Rank < 300" },
                  { name: "NIT Trichy — Architecture", location: "Tamil Nadu", cutoff: "Rank < 1000" },
                  { name: "NIT Calicut — Architecture", location: "Kerala", cutoff: "Rank < 1500" },
                ],
                prep_tips: ["Drawing practice is key", "Maths portion same as JEE Main PCM"],
                links: [{ label: "NTA JEE Paper 2", url: "https://jeemain.nta.nic.in" }],
              },
            ],
            roadmap: {
              years: "5 Years of B.Arch",
              years_plan: [
                { year: "Year 1–2", focus: ["Master AutoCAD, SketchUp, Revit — industry tools", "Build a physical model-making habit", "Study architectural history: Corbusier, Mies van der Rohe, BV Doshi", "Studio projects are your main work — invest maximum time in them"] },
                { year: "Year 3", focus: ["Internship at architecture firm (mandatory in Year 3 or 4)", "Learn advanced software: Rhino + Grasshopper (parametric design)", "Study sustainable design, green building certifications (LEED, GRIHA)"] },
                { year: "Year 4–5", focus: ["Thesis project — your most important work, make it exceptional", "Build your portfolio: every project documented beautifully", "Target: internship at top firms (Hafeez Contractor, CP Kukreja, BDP, Morphogenesis)"] },
              ],
              key_tip: "Your portfolio is your resume in architecture. Every studio project should be photographed, rendered, and presented professionally. Start building your Behance profile from Year 1.",
            },
            resources: [
              { label: "NATA", url: "https://www.nata.in" },
              { label: "SPA Delhi", url: "https://www.spa.ac.in" },
              { label: "CEPT University", url: "https://cept.ac.in" },
            ],
          },
        ],
      },
      {
        label: "Pure Sciences & Research",
        icon: "🔬",
        overview: "For intellectually curious students who want to understand the 'why' behind everything. Leads to research careers, academia, and high-impact work in frontier science.",
        paths: [
          {
            icon: "🧪", label: "IISc / IISERs — Integrated BS-MS",
            degree: "BS-MS Integrated — 5 years", salary_range: "₹6–20 LPA (industry) / Research stipend ₹30k–80k/mo",
            who_fits: "Intellectually driven, loves theory and fundamentals, wants to pursue research in Physics/Chemistry/Biology/Maths, comfortable with a long academic path.",
            who_avoids: "Want quick placements and industry jobs, need financial security early, not interested in research.",
            subjects_needed: ["Physics", "Chemistry", "Mathematics", "Biology (for bio-stream IISERs)"],
            traits: ["Deeply curious", "Independent thinker", "Comfortable with ambiguity", "Long-term focused"],
            future: "India is investing massively in R&D (target 2% of GDP by 2030). Quantum computing, materials science, synthetic biology = next 30-year frontiers. PhD from IISc + postdoc abroad = global academic career. Industry research roles at Google DeepMind, Microsoft Research, Tata Chemicals.",
            salary: [
              { stage: "Post-PhD Research Fellow", range: "₹12–25 LPA" },
              { stage: "Industry R&D (5 yrs)", range: "₹15–40 LPA" },
              { stage: "Professor (IIT/IISc)", range: "₹18–35 LPA" },
            ],
            exams: [
              {
                name: "IISER Aptitude Test (IAT)",
                icon: "🔭", conducted_by: "IISER Pune (on behalf of all IISERs)", mode: "Online CBT", frequency: "Once/year (June)",
                syllabus: "Biology, Chemistry, Mathematics, Physics — Class 11 & 12 NCERT level + some beyond. Equal weightage to all 4 subjects.",
                pattern: "60 qs (15 each from BCMP), 3 hrs, +3/-1. Score out of 180. Cutoff for general: ~130+ for good IISERs.",
                colleges: [
                  { name: "IISER Pune", location: "Pune", cutoff: "IAT rank < 200 or JEE Advanced AIR < 8000" },
                  { name: "IISER Kolkata", location: "Kolkata", cutoff: "IAT rank < 400" },
                  { name: "IISER Bhopal", location: "Bhopal", cutoff: "IAT rank < 600" },
                  { name: "IISER Mohali", location: "Chandigarh", cutoff: "IAT rank < 800" },
                ],
                prep_tips: ["NCERT + NCERT Exemplar for all 4 subjects", "IISER suits students who enjoyed science Olympiads", "Previous year IAT papers available on official website"],
                links: [{ label: "IISER IAT Official", url: "https://iiseradmission.in" }],
              },
              {
                name: "KVPY / INSPIRE (Science Scholarship) + IISc BS",
                icon: "🌟", conducted_by: "IISc Bangalore", mode: "Multiple pathways", frequency: "Once/year",
                syllabus: "JEE Advanced score based OR KVPY/INSPIRE scholarship holders get direct admission",
                pattern: "IISc BS (Research): JEE Advanced AIR < 1000 OR KVPY Stream SA/SB/SX top ranks",
                colleges: [
                  { name: "IISc Bangalore — BS (Research)", location: "Bangalore", cutoff: "JEE Advanced AIR < 1000 or KVPY top 500" },
                ],
                prep_tips: ["IISc BS is arguably better than most IIT B.Tech for research careers", "If you want research, IISc > IIT for pure science"],
                links: [{ label: "IISc Admissions", url: "https://admissions.iisc.ac.in" }],
              },
            ],
            roadmap: {
              years: "5 Years BS-MS at IISER/IISc",
              years_plan: [
                { year: "Year 1–2", focus: ["Foundation courses in all sciences — breadth first", "Join a research lab even in 1st year as volunteer", "Participate in science olympiads and academic competitions", "Learn programming: Python for scientific computing (NumPy, SciPy)"] },
                { year: "Year 3–4 (Specialization)", focus: ["Choose your major: Physics / Chemistry / Biology / Math / Interdisciplinary", "Mandatory research rotations — find your passion area", "Apply for NIUS (National Initiative for Undergraduate Science) camps", "Target: summer research at national labs (TIFR, BARC, JNCASR)"] },
                { year: "Year 5 (Masters Thesis)", focus: ["Thesis is your ticket to PhD programs globally", "Apply for PhD: IISc, TIFR, IIT, or abroad (MIT, Stanford, Cambridge)", "International internship: DAAD (Germany), Charpak (France), research exchange programs"] },
              ],
              key_tip: "The first research paper publication, even as a minor contributor, transforms your PhD application. Start working in a lab as early as possible.",
            },
            resources: [
              { label: "IISER Admission Portal", url: "https://iiseradmission.in" },
              { label: "IISc Admissions", url: "https://admissions.iisc.ac.in" },
              { label: "TIFR", url: "https://www.tifr.res.in" },
              { label: "Science Olympiad Foundation", url: "https://www.sofworld.org" },
            ],
          },
        ],
      },
      {
        label: "Defence & Armed Forces",
        icon: "🪖",
        overview: "A highly respected career path combining service, discipline, adventure, and leadership. India's 1.4M-strong armed forces offer engineering, medical, law, and administrative roles.",
        paths: [
          {
            icon: "⚔️", label: "Indian Army / Navy / Air Force (through NDA)",
            degree: "NDA — 3 years + B.Tech from Pune University", salary_range: "₹56k–2.5 LPA + extensive perks",
            who_fits: "Physically fit (crucial), strongly patriotic, natural leader, enjoys discipline and structured environment, wants adventure + travel + respect.",
            who_avoids: "Prefer flexibility, civilian lifestyle, or are not physically active.",
            subjects_needed: ["Mathematics (for NDA Maths paper)", "General Science"],
            traits: ["Disciplined", "Physically fit", "Leader", "Resilient", "Team player"],
            future: "India's defence budget growing 13% annually. Modernisation drive (Agnipath, new fighter jets, indigenous weapons). Officers career = pension, medical, housing for life. Highly respected in society.",
            salary: [
              { stage: "Lieutenant (Entry)", range: "₹56,100 + MSP ₹15,500 + allowances" },
              { stage: "Captain / Major", range: "₹1–1.5 LPA + perks" },
              { stage: "Colonel and above", range: "₹1.5–2.5 LPA + extensive perks" },
            ],
            exams: [
              {
                name: "NDA (National Defence Academy) Exam",
                icon: "🛡️", conducted_by: "UPSC", mode: "Written + SSB Interview", frequency: "Twice/year",
                syllabus: "Paper 1: Mathematics (Class 11–12 level, 300 marks). Paper 2: General Ability Test (English + General Knowledge) 600 marks. Then SSB (Service Selection Board) — 5-day personality + psychological assessment.",
                pattern: "Written: 2.5 hrs each paper. +2.5 for correct, -0.83 for wrong. SSB has Intelligence Test, Picture Perception, GTO tasks, Interviews, Psychological Tests. SSB is the real challenge — only ~10% pass.",
                colleges: [
                  { name: "NDA (National Defence Academy)", location: "Khadakwasla, Pune", cutoff: "Written cutoff ~350/900; SSB pass rate ~10%" },
                  { name: "Indian Military Academy (IMA)", location: "Dehradun", cutoff: "Post-NDA + merit" },
                ],
                prep_tips: [
                  "Maths: focus on algebra, matrices, statistics, trigonometry, calculus basics",
                  "General Knowledge: current affairs, history, geography, science",
                  "Physical fitness: running (1.6 km in 7 mins), pull-ups, swim if possible",
                  "SSB prep: personality development, leadership activities, group discussions from now",
                  "Join NCC (National Cadet Corps) in Class 11–12 — gives C certificate which provides direct SSB entry",
                ],
                links: [
                  { label: "UPSC NDA Official", url: "https://upsc.gov.in/examinations/ndana-examinations" },
                  { label: "NDA Official Website", url: "https://www.nda.nic.in" },
                ],
              },
            ],
            roadmap: {
              years: "3 Years at NDA + Career",
              years_plan: [
                { year: "Before NDA (Class 11–12)", focus: ["Start physical training seriously — 5km run daily target", "Join NCC — invaluable experience and C certificate advantage", "Study current affairs, history, geography daily (30 mins)", "Practice leadership: be part of school student council, sports captain"] },
                { year: "NDA (3 years)", focus: ["Rigorous military training + academics (B.Tech from Pune University)", "Choose arm/service: Army, Navy, or Air Force", "For Air Force: pilot aptitude tests during NDA itself"] },
                { year: "Service Career", focus: ["IMA/INA/AFA for 1 year post-NDA training", "Officer rank: Lieutenant at commissioning", "Continuous learning: Staff College, war games, international exercises"] },
              ],
              key_tip: "The SSB interview is the real filter — 5 days of psychological and physical assessment testing your Officer Like Qualities (OLQ). Start personality development and leadership activities from Class 10 itself.",
            },
            resources: [
              { label: "UPSC NDA", url: "https://upsc.gov.in" },
              { label: "Indian Army Official", url: "https://joinindianarmy.nic.in" },
              { label: "Indian Navy Recruitment", url: "https://www.joinindiannavy.gov.in" },
              { label: "Indian Air Force", url: "https://afcat.cdac.in" },
            ],
          },
        ],
      },
    ],
  },
  // ═══════════════════════════════════════
  // STREAM 2: SCIENCE PCB
  // ═══════════════════════════════════════
  {
    id: "pcb", colorKey: "pcb", icon: "🧬",
    label: "Science — PCB",
    tagline: "Physics · Chemistry · Biology",
    who_should_pick: "Fascinated by living organisms, human body, health and disease, want to help people medically, score well in Biology, interested in medicine or research.",
    who_should_skip: "Biology feels like pure memorization to you with no excitement, prefer Maths/technology, or cannot commit to 5–10 year medical education.",
    class10_signal: "Genuinely interested in science chapters on human body, plants, microorganisms. Scoring 85%+ in Science.",
    categories: [
      {
        label: "Medicine & Clinical Practice",
        icon: "🩺",
        overview: "The most prestigious and socially respected path in PCB. India has a severe doctor shortage — 1 doctor per 1,456 people vs WHO norm of 1:1000.",
        paths: [
          {
            icon: "👨‍⚕️", label: "MBBS → Doctor (Allopathy)",
            degree: "MBBS 5.5 years + 1 year internship → MD/MS 3 years", salary_range: "₹8–1 Cr+ (specialization dependent)",
            who_fits: "Empathetic and patient with people, can handle stress and long hours, strong biology, willing to study for 10–14 years total, genuine desire to help the sick.",
            who_avoids: "Want quick financial returns, cannot handle blood/medical emergencies, prefer tech over human interaction.",
            subjects_needed: ["Biology (essential)", "Chemistry", "Physics"],
            traits: ["Empathetic", "Calm under pressure", "Detail-oriented", "Long-term thinker", "Ethical"],
            future: "Healthcare is recession-proof. Telemedicine, AI diagnostics assist doctors but cannot replace clinical judgment. India's aging population (>14 Cr senior citizens by 2031) = massive demand. Specialists (cardiologists, oncologists, neurosurgeons) earn ₹50L–3 Cr annually. Abroad — UK NHS, USA USMLE pathway, Gulf = very high demand.",
            salary: [
              { stage: "MBBS Intern", range: "₹15k–50k/month stipend" },
              { stage: "MD/MS Resident", range: "₹70k–1.2 LPA stipend" },
              { stage: "Specialist (Post-MD)", range: "₹25 LPA–1 Cr+" },
            ],
            exams: [
              {
                name: "NEET-UG (National Eligibility cum Entrance Test)",
                icon: "🏥", conducted_by: "NTA", mode: "Pen & Paper (OMR)", frequency: "Once/year (May)",
                syllabus: "Biology (Botany + Zoology) — 50% weightage! Physics and Chemistry — 25% each. Entire Class 11 + 12 NCERT is the bible.",
                pattern: "180 questions: Physics (45), Chemistry (45), Biology (90). 3.5 hrs. +4 for correct, -1 for wrong. Max 720 marks. Single exam for ALL medical admissions in India including AIIMS and JIPMER.",
                colleges: [
                  { name: "AIIMS Delhi", location: "New Delhi", cutoff: "Score ~680–700/720 (top ~50 ranks)" },
                  { name: "AIIMS Jodhpur / Rishikesh / Bhopal", location: "Various", cutoff: "Score ~660–680 (ranks 50–500)" },
                  { name: "Maulana Azad Medical College", location: "Delhi", cutoff: "Score ~655+ (State quota)" },
                  { name: "Grant Medical College", location: "Mumbai", cutoff: "Score ~640+" },
                  { name: "Government Medical College (state-level good ones)", location: "Pan India", cutoff: "Score ~550–620 (state quota)" },
                ],
                prep_tips: [
                  "NCERT Biology (Class 11 & 12) — read every line, every diagram. NEET is 50% from NCERT Bio",
                  "For Physics: HC Verma concepts + NCERT. Focus on mechanics, optics, electrostatics",
                  "For Chemistry: NCERT + MS Chauhan (organic), VK Jaiswal (inorganic)",
                  "Practice previous year NEET papers — questions repeat patterns",
                  "Attempt 1 full mock test per week from Class 11",
                  "720 score is rare (<200 students/yr); 620+ gets a good government college",
                ],
                links: [
                  { label: "NEET UG Official (NTA)", url: "https://neet.nta.nic.in" },
                  { label: "MCC NEET Counseling", url: "https://mcc.nic.in" },
                  { label: "AIIMS Delhi", url: "https://www.aiims.edu" },
                ],
              },
            ],
            roadmap: {
              years: "MBBS (5.5 yrs) + MD (3 yrs)",
              years_plan: [
                { year: "MBBS Year 1 (Pre-clinical)", focus: ["Anatomy, Physiology, Biochemistry — learn with clinical context", "Dissection lab: engage fully, it's your only chance", "Build reading habit: medical concepts require deep reading"] },
                { year: "MBBS Year 2 (Para-clinical)", focus: ["Pathology, Pharmacology, Microbiology, Forensic Medicine", "Start clinical exposure: shadow consultants in OPD", "Prepare for USMLE Step 1 if interested in USA pathway (start early)"] },
                { year: "MBBS Year 3–4 (Clinical)", focus: ["Clinical rotations: Medicine, Surgery, Obs-Gynae, Pediatrics, Ortho, ENT, Ophthalmology", "NEET-PG preparation begins in Year 3 — crucial for PG seats", "Case presentations, bedside manner — practice communication skills"] },
                { year: "Internship (1 year)", focus: ["Rotate through all departments", "NEET-PG preparation intensifies — most students study 8–10 hrs/day during internship", "Decide specialization: based on your interests + market demand"] },
                { year: "MD/MS (3 years)", focus: ["Specialization training (Medicine / Surgery / Gynae / Radiology / Dermatology etc.)", "High-demand specializations: Radiology, Dermatology, Orthopedics, Cardiology", "Fellowship/Super-speciality (DM/MCh) for maximum earning"] },
              ],
              key_tip: "NEET-PG score decides your specialization. Radiology, Dermatology, and Orthopedics are most sought-after. MD Radiology from AIIMS/PGI = ₹3–8 Cr/year potential in private practice.",
            },
            resources: [
              { label: "NEET UG NTA", url: "https://neet.nta.nic.in" },
              { label: "MCC Counseling", url: "https://mcc.nic.in" },
              { label: "NBE (NEET-PG)", url: "https://nbe.edu.in" },
              { label: "AIIMS Delhi", url: "https://www.aiims.edu" },
            ],
          },
          {
            icon: "🦷", label: "BDS — Dentistry",
            degree: "BDS 5 years + MDS 3 years", salary_range: "₹5–30 LPA (Own clinic = higher)",
            who_fits: "Good fine motor skills, patient, likes biology, okay with close physical work, interested in cosmetic/aesthetic outcomes.",
            who_avoids: "Dislike working with hands in precise conditions, want large-scale patient interaction rather than per-patient detailed work.",
            subjects_needed: ["Biology", "Chemistry"],
            traits: ["Precise", "Patient", "Aesthetic sense", "Entrepreneurial (for own clinic)"],
            future: "India's dental awareness is growing with the urban middle class. Cosmetic dentistry (veneers, implants, smile design) is booming. Dental tourism — India attracts patients from UK, Canada. MDS Orthodontics/Prosthodontics = very high earning potential.",
            salary: [
              { stage: "Junior/Associate", range: "₹4–8 LPA" },
              { stage: "5 Years Experience", range: "₹10–20 LPA" },
              { stage: "Own Clinic + MDS", range: "₹20–50 LPA" },
            ],
            exams: [
              {
                name: "NEET-UG (same exam)",
                icon: "🦷", conducted_by: "NTA", mode: "OMR", frequency: "Once/year",
                syllabus: "Same as MBBS — PCB Class 11+12",
                pattern: "Same NEET exam. BDS admissions happen after MBBS seats are filled. Government BDS colleges need ~500–550 NEET score.",
                colleges: [
                  { name: "Maulana Azad Institute of Dental Sciences", location: "Delhi", cutoff: "NEET ~600+" },
                  { name: "KGMU Dental", location: "Lucknow", cutoff: "NEET ~580+" },
                  { name: "SDM Dharwad", location: "Karnataka", cutoff: "NEET ~560+" },
                ],
                prep_tips: ["Same NEET prep", "BDS is a solid career — don't treat it as a consolation to MBBS"],
                links: [{ label: "NEET UG", url: "https://neet.nta.nic.in" }, { label: "DCI (Dental Council of India)", url: "https://www.dciindia.org.in" }],
              },
            ],
            roadmap: {
              years: "BDS + MDS Career Path",
              years_plan: [
                { year: "BDS Years 1–3", focus: ["Learn dental anatomy, oral pathology, dental materials deeply", "Practice clinical skills: cavity preparation, extraction basics"] },
                { year: "BDS Year 4–5 (Clinical)", focus: ["Max clinical hours — practice as many procedures as possible", "NEET-MDS preparation begins in Year 4", "Consider cosmetic dentistry courses (elective skill-building)"] },
                { year: "MDS (if pursuing)", focus: ["High-value specializations: Orthodontics, Prosthodontics, Oral Surgery, Periodontology", "NEET-MDS score determines your specialization college"] },
              ],
              key_tip: "MDS Orthodontics is the most lucrative dental specialization in India — orthodontists with good practices earn ₹50L–1 Cr annually.",
            },
            resources: [
              { label: "NEET UG", url: "https://neet.nta.nic.in" },
              { label: "Dental Council of India", url: "https://www.dciindia.org.in" },
            ],
          },
        ],
      },
      {
        label: "Pharmacy & Pharmaceutical Sciences",
        icon: "💊",
        paths: [
          {
            icon: "🧪", label: "B.Pharm / Pharm.D",
            degree: "B.Pharm 4 years / Pharm.D 6 years", salary_range: "₹4–25 LPA",
            who_fits: "Love chemistry, interested in how drugs work, want healthcare sector without clinical patient care, interested in drug R&D or pharma industry.",
            who_avoids: "Want to see patients directly, dislike chemistry-heavy subjects.",
            subjects_needed: ["Chemistry (essential)", "Biology", "Physics"],
            traits: ["Analytical", "Detail-oriented", "Chemistry-loving", "Research-inclined"],
            future: "India is the 'pharmacy of the world' — 3rd largest by volume, 14th by value. Generic drugs export to USA, Africa, Europe growing. Biotech + pharmaceutical R&D investment exploding. Pharm.D opens clinical pharmacist role in hospitals.",
            salary: [
              { stage: "B.Pharm Fresher", range: "₹3–7 LPA" },
              { stage: "M.Pharm / Industry 5 yrs", range: "₹8–20 LPA" },
              { stage: "R&D / Regulatory Affairs", range: "₹12–30 LPA" },
            ],
            exams: [
              {
                name: "GPAT (Graduate Pharmacy Aptitude Test)",
                icon: "💉", conducted_by: "NTA", mode: "CBT", frequency: "Once/year",
                syllabus: "Pharmaceutics, Pharmacology, Pharmaceutical Chemistry, Pharmacognosy — undergraduate pharmacy syllabus",
                pattern: "125 questions, 3 hrs, +4/-1. Used for M.Pharm admissions and AICTE scholarships.",
                colleges: [
                  { name: "Jamia Hamdard, Delhi", location: "Delhi", cutoff: "GPAT rank < 500" },
                  { name: "JSS College of Pharmacy", location: "Mysore", cutoff: "GPAT rank < 1000" },
                  { name: "Manipal College of Pharmaceutical Sciences", location: "Manipal", cutoff: "GPAT rank < 2000" },
                ],
                prep_tips: ["GPAT is post-graduation; B.Pharm admission via state pharmacy CETs or NEET", "Focus on pharmacology and pharmaceutics"],
                links: [{ label: "GPAT NTA", url: "https://gpat.nta.nic.in" }, { label: "PCI (Pharmacy Council of India)", url: "https://www.pci.nic.in" }],
              },
            ],
            roadmap: {
              years: "B.Pharm 4 Years",
              years_plan: [
                { year: "Year 1–2", focus: ["Master Pharmaceutics, Organic Chemistry, Anatomy & Physiology", "Lab skills: formulation, analysis techniques"] },
                { year: "Year 3–4", focus: ["Industry internship at pharma company (Sun Pharma, Cipla, Dr. Reddy's)", "Regulatory Affairs basics — high-paying niche", "GPAT prep for M.Pharm"] },
              ],
              key_tip: "Regulatory Affairs (RA) is the highest-paying pharma niche in India — RA managers at MNCs earn ₹20–50 LPA. Learn about FDA, EMA guidelines.",
            },
            resources: [
              { label: "PCI India", url: "https://www.pci.nic.in" },
              { label: "GPAT", url: "https://gpat.nta.nic.in" },
            ],
          },
        ],
      },
      {
        label: "Biotechnology & Life Sciences",
        icon: "🧫",
        paths: [
          {
            icon: "🔬", label: "B.Tech / B.Sc Biotechnology",
            degree: "B.Tech Biotech 4 yrs / B.Sc 3 yrs", salary_range: "₹4–20 LPA (higher with PhD)",
            who_fits: "Fascinated by genetics, CRISPR, gene editing, microorganisms. Loves both biology and technology. Wants to work on future medicines and agriculture.",
            who_avoids: "Want quick industry jobs without research inclination — biotech requires patience.",
            subjects_needed: ["Biology (essential)", "Chemistry", "Mathematics (helpful for bioinformatics)"],
            traits: ["Scientifically curious", "Research-patient", "Tech-savvy", "Detail-oriented"],
            future: "CRISPR gene therapy, personalized medicine, agricultural biotech, biofuels — the 21st century will be biology's century. India's biotech industry was $137B in 2024, growing 15%+ annually. Biotech startups (Serum Institute, Bharat Biotech, Strand Life Sciences) hiring aggressively.",
            salary: [
              { stage: "B.Sc/B.Tech Fresher", range: "₹3–8 LPA" },
              { stage: "M.Sc / Post PhD", range: "₹10–25 LPA" },
              { stage: "Industry R&D Senior", range: "₹20–50 LPA" },
            ],
            exams: [
              {
                name: "JEE Main (for B.Tech Biotech at NITs)",
                icon: "🎯", conducted_by: "NTA", mode: "CBT", frequency: "Twice/year",
                syllabus: "PCM — same as engineering JEE",
                pattern: "Same. Biotech at NITs needs ~88–93 percentile typically.",
                colleges: [
                  { name: "IIT Madras — Biotechnology", location: "Chennai", cutoff: "JEE Advanced AIR ~4000–8000" },
                  { name: "NIT Warangal — Biotech", location: "Telangana", cutoff: "JEE Main ~92 percentile" },
                ],
                prep_tips: ["JEE for B.Tech Biotech; IISER IAT for research-oriented path"],
                links: [{ label: "JEE Main", url: "https://jeemain.nta.nic.in" }],
              },
              {
                name: "CUET (for B.Sc Biotechnology)",
                icon: "📋", conducted_by: "NTA", mode: "CBT", frequency: "Once/year",
                syllabus: "Domain subjects: Biology, Chemistry + General Test. For Delhi University, JNU, BHU Biotech admissions.",
                pattern: "Domain (50 qs each subject) + Language + General Test. Score out of 800. DU Biotech needs ~730–760.",
                colleges: [
                  { name: "Delhi University — B.Sc Biotech", location: "Delhi", cutoff: "CUET ~740+" },
                  { name: "JNU — B.Sc Life Sciences", location: "Delhi", cutoff: "CUET ~720+" },
                  { name: "Amity University Biotech", location: "Noida", cutoff: "University level" },
                ],
                prep_tips: ["CUET Bio: NCERT Class 12 Biology chapter by chapter", "JNU is excellent for biology research — very competitive"],
                links: [{ label: "CUET NTA", url: "https://cuet.samarth.ac.in" }, { label: "CUET NTA Official", url: "https://nta.ac.in/cuet" }],
              },
            ],
            roadmap: {
              years: "4 Years B.Tech Biotech",
              years_plan: [
                { year: "Year 1–2", focus: ["Master Molecular Biology, Genetics, Cell Biology", "Learn bioinformatics tools: BLAST, NCBI databases, Python for biology", "Lab skills: PCR, gel electrophoresis, cell culture"] },
                { year: "Year 3", focus: ["Internship at biotech company or research lab (CSIR labs, ICMR)", "Specialize: Industrial Biotech / Medical Biotech / Agricultural Biotech", "Learn R/Python for genomics data analysis (bioinformatics is highest paying niche)"] },
                { year: "Year 4", focus: ["GATE Biotechnology/Life Sciences for M.Tech/PhD", "Final project: make it publishable if possible (1 paper changes your academic career)", "Startups: BioATL, iHub-Data incubators hiring biotech grads"] },
              ],
              key_tip: "Bioinformatics is the highest-paying intersection of biology + tech. A bioinformatician with programming skills earns ₹15–40 LPA, far above typical bio graduates.",
            },
            resources: [
              { label: "DBT India (Dept of Biotech)", url: "https://dbtindia.gov.in" },
              { label: "CSIR Internship", url: "https://www.csir.res.in" },
              { label: "GATE Biotech", url: "https://gate2025.iitr.ac.in" },
            ],
          },
        ],
      },
      {
        label: "Paramedical & Allied Health",
        icon: "🏥",
        paths: [
          {
            icon: "🤸", label: "BPT — Physiotherapy",
            degree: "BPT — 4.5 years + 6 months internship", salary_range: "₹3–20 LPA",
            who_fits: "Interested in sports medicine, human movement, rehabilitation, helping people recover from injuries and strokes.",
            who_avoids: "Dislike physical handling/touch-based work, want research or desk jobs.",
            subjects_needed: ["Biology", "Physics"],
            traits: ["Empathetic", "Physically active", "Patient", "Good communicator"],
            future: "Sports medicine growing with India's sporting culture (IPL, Pro Kabaddi, athletics boom). Neuro-rehabilitation, geriatric care (elderly physiotherapy) growing rapidly. International demand — UK, Canada, Australia actively hiring Indian physiotherapists.",
            salary: [
              { stage: "Fresher", range: "₹3–6 LPA" },
              { stage: "5 Years / Hospital", range: "₹8–15 LPA" },
              { stage: "Sports Team / Abroad", range: "₹15–30 LPA" },
            ],
            exams: [
              {
                name: "NEET UG (some states) / State-level BPT entrance",
                icon: "🏃", conducted_by: "State Govts / Universities", mode: "Written", frequency: "Once/year",
                syllabus: "Biology, Physics, Chemistry — Class 11+12",
                pattern: "Varies by state. Maharashtra (MHCET), Karnataka (KCET), Tamil Nadu use NEET score. UP, Bihar have state exams.",
                colleges: [
                  { name: "Christian Medical College", location: "Vellore", cutoff: "Highly competitive, separate CMC exam" },
                  { name: "NIMHANS", location: "Bangalore", cutoff: "State merit" },
                  { name: "AIIMS — Physiotherapy", location: "New Delhi", cutoff: "NEET score based" },
                ],
                prep_tips: ["State-specific; check your state's allied health entrance", "CMC Vellore has a separate excellent physiotherapy program"],
                links: [
                  { label: "IAP (Indian Association of Physiotherapists)", url: "https://www.indianphysiotherapy.org" },
                  { label: "CMC Vellore", url: "https://www.cmch-vellore.edu" },
                ],
              },
            ],
            roadmap: {
              years: "BPT 4.5 Years",
              years_plan: [
                { year: "Years 1–2", focus: ["Anatomy + Physiology are your pillars — master them", "Observe clinical physiotherapy practice early"] },
                { year: "Years 3–4", focus: ["Specialize interest: Musculoskeletal / Neuro / Sports / Pediatrics / Cardiopulmonary", "Work with sports teams voluntarily", "Learn dry needling, manual therapy techniques (highly marketable skills)"] },
                { year: "Year 4.5 + After", focus: ["MPT (Master of Physiotherapy) — specialty upgrading", "Sports physiotherapy certification programs", "Consider UK / Australia license (CORU/AHPRA) for migration"] },
              ],
              key_tip: "Certification in sports physiotherapy from globally recognized bodies (IATA, JOSPT) + working with IPL/ISL teams is the fastest path to high income in this field.",
            },
            resources: [
              { label: "IAP India", url: "https://www.indianphysiotherapy.org" },
            ],
          },
          {
            icon: "🌡️", label: "B.Sc Nursing",
            degree: "B.Sc Nursing — 4 years", salary_range: "₹3–12 LPA India | ₹25–60 LPA abroad",
            who_fits: "Compassionate, calm under pressure, physically active, wants a clear pathway to work abroad (UK, Canada, Germany, Gulf have severe nursing shortages).",
            who_avoids: "Cannot handle long shifts, physical patient care, or high-stress medical environments.",
            subjects_needed: ["Biology", "Chemistry"],
            traits: ["Compassionate", "Physically resilient", "Calm", "Team player"],
            future: "Global nurse shortage is critical — UK NHS is actively recruiting from India; Germany's 'Triple Win' program. Canada, Australia, USA all have clear pathways. India itself has a nurse shortage. NMC (Nursing and Midwifery Council, UK) recognition opens massive earnings.",
            salary: [
              { stage: "India — Staff Nurse", range: "₹3–8 LPA" },
              { stage: "Gulf Countries", range: "₹8–15 LPA + free housing" },
              { stage: "UK / Canada / Germany", range: "₹25–60 LPA (₹equivalent)" },
            ],
            exams: [
              {
                name: "AIIMS B.Sc Nursing Entrance / State Nursing Entrances",
                icon: "💉", conducted_by: "AIIMS / State Nursing Councils", mode: "Written", frequency: "Once/year",
                syllabus: "Biology, Chemistry, Physics, English — Class 12 level",
                pattern: "AIIMS: 100 qs, 1.5 hrs. State nursing councils have separate exams. NEET score used for some state admissions.",
                colleges: [
                  { name: "AIIMS Delhi — B.Sc Nursing", location: "Delhi", cutoff: "Highly competitive, separate AIIMS exam" },
                  { name: "CMC Vellore — Nursing", location: "Vellore", cutoff: "Separate CMC exam" },
                  { name: "RAK College of Nursing", location: "Delhi", cutoff: "Merit-based" },
                ],
                prep_tips: ["Biology NCERT is key", "English section: practice comprehension", "CMC Vellore nursing is world-class"],
                links: [
                  { label: "AIIMS Nursing", url: "https://www.aiims.edu/en/nursing-education.html" },
                  { label: "INC India (Indian Nursing Council)", url: "https://www.indiannursingcouncil.org" },
                ],
              },
            ],
            roadmap: {
              years: "B.Sc Nursing 4 Years",
              years_plan: [
                { year: "Years 1–2", focus: ["Anatomy, Physiology, Microbiology — foundational sciences", "Clinical rotation in basic nursing care"] },
                { year: "Years 3–4", focus: ["Specialization areas: ICU nursing, Operation Theatre, Emergency care", "Start IELTS preparation if planning to go abroad", "NMC (UK) or NCLEX (USA) exam preparation alongside degree"] },
                { year: "Post-graduation", focus: ["IELTS score 7+ for UK NHS pathway", "OET (Occupational English Test) — specific medical English test for UK", "German language B2 for Germany Triple Win programme"] },
              ],
              key_tip: "UK NHS 'OSCE' adaptation assessment is the final step for India-trained nurses to work in UK. OET (Occupational English Test) + OSCE passing = UK RN license = £30,000+ salary.",
            },
            resources: [
              { label: "Indian Nursing Council", url: "https://www.indiannursingcouncil.org" },
              { label: "UK NMC for Nurses", url: "https://www.nmc.org.uk/registration/joining-the-register/registered-nurses-midwives-and-nursing-associates/trained-outside-the-eea" },
              { label: "NCLEX USA", url: "https://www.ncsbn.org/nclex.htm" },
            ],
          },
        ],
      },
    ],
  },
  // ═══════════════════════════════════════
  // STREAM 3: COMMERCE
  // ═══════════════════════════════════════
  {
    id: "comm", colorKey: "comm", icon: "📊",
    label: "Commerce",
    tagline: "Accounts · Business Studies · Economics · Mathematics",
    who_should_pick: "Interested in business, money, markets, entrepreneurship, taxation, trade. Practical thinker. Good with numbers (not necessarily advanced maths).",
    who_should_skip: "Have zero interest in finance or business, prefer pure science/technology, or creativity/arts.",
    class10_signal: "Finds the 'business news' or stock market interesting even without formal study. Enjoys working with budgets or managing things.",
    categories: [
      {
        label: "Chartered Accountancy & Professional Finance",
        icon: "💰",
        overview: "CA is the most respected finance qualification in India. Rigorous, challenging, but opens doors to the highest echelons of Indian corporate finance.",
        paths: [
          {
            icon: "📑", label: "CA — Chartered Accountant",
            degree: "CA Foundation → Inter → Final (ICAI) — 4–5 years", salary_range: "₹7–40 LPA (Big4 = ₹12–25 LPA for freshers)",
            who_fits: "Love numbers and business, highly disciplined, can handle intense multi-year study, interested in taxation, audit, financial reporting.",
            who_avoids: "Cannot commit to years of exam-oriented study alongside work, need quick financial security.",
            subjects_needed: ["Accounts", "Business Studies", "Maths", "Economics"],
            traits: ["Disciplined", "Detail-oriented", "Analytical", "Business-savvy", "Ethical"],
            future: "Every company needs a CA — startups, MNCs, govt. GST, IFRS, new Companies Act = CA demand growing. AI automates basic bookkeeping but CAs do strategy, tax planning, audit oversight, M&A advisory — irreplaceable. India's startup boom = massive CA demand for startup CFOs and advisors.",
            salary: [
              { stage: "Fresher CA", range: "₹7–12 LPA" },
              { stage: "Big4 (EY/PwC/KPMG/Deloitte)", range: "₹12–25 LPA" },
              { stage: "CFO / Partner / Own Practice", range: "₹30 LPA–Unlimited" },
            ],
            exams: [
              {
                name: "CA Foundation (ICAI)",
                icon: "📊", conducted_by: "ICAI (Institute of Chartered Accountants of India)", mode: "Written (OMR + Descriptive)", frequency: "Twice/year (May & November)",
                syllabus: "Paper 1: Accounting (100 marks). Paper 2: Business Laws (100 marks). Paper 3: Quantitative Aptitude — Maths + Stats (100 marks). Paper 4: Business Economics (100 marks).",
                pattern: "4 papers, 3 hrs each. Passing: 40% in each + 50% aggregate. Multiple attempts allowed. Register after 12th Commerce result.",
                colleges: [
                  { name: "ICAI — CA Qualification (not a college)", location: "Pan India", cutoff: "Pass all 4 Foundation → 2 Inter groups → 2 Final groups" },
                  { name: "Big4 Firms for Articleship", location: "Major cities", cutoff: "Merit-based during CA Inter" },
                ],
                prep_tips: [
                  "Accountancy and Business Laws are the most scoring — master them first",
                  "Quantitative Aptitude: Class 11–12 Maths level, manageable",
                  "Foundation has good pass rates (~35–45%); Inter is where it gets tough (~25% pass rate)",
                  "Articleship (3-year training) at a Big4 or reputed CA firm is CRUCIAL for placements",
                  "ICAI study material + Revision Test Papers = primary prep resource",
                ],
                links: [
                  { label: "ICAI Official", url: "https://www.icai.org" },
                  { label: "ICAI CA Foundation", url: "https://www.icai.org/new_post.html?post_id=15697" },
                  { label: "ICAI eLibrary", url: "https://www.icai.org/new_post.html?post_id=7571" },
                ],
              },
            ],
            roadmap: {
              years: "CA Journey (4–5 years post 12th)",
              years_plan: [
                { year: "Class 12 + CA Foundation Registration", focus: ["Register for CA Foundation during Class 12", "Foundation can be attempted after 12th results", "Study Accountancy deeply in Class 12 — it gives Foundation a head start"] },
                { year: "CA Foundation → Inter (Year 1–2)", focus: ["Pass Foundation in first attempt if possible", "CA Inter: 8 subjects across 2 groups. Group 1: Advanced Accounts, Law, Costing, Tax. Group 2: Advanced Management Accounts, Audit, Financial Management, IT/Strategic Mgmt", "Articleship: Begin 3-year training at CA firm (can be done alongside Inter)"] },
                { year: "Articleship + CA Final (Year 3–5)", focus: ["Work at CA firm: exposure to audit, tax, consulting", "CA Final: 2 groups (FR, SFM, Audit, Ethics + Direct Tax, Indirect Tax, Strategic Mgmt)", "ICAI Campus Placement: top students placed directly at Big4 / corporates"] },
              ],
              key_tip: "Articleship quality determines your placement. Big4 articleship (Deloitte, EY, PwC, KPMG) opens ₹12–25 LPA packages. Apply aggressively during CA Inter.",
            },
            resources: [
              { label: "ICAI Official", url: "https://www.icai.org" },
              { label: "ICAI Campus Placement", url: "https://www.icai.org/post/campus-placement" },
            ],
          },
          {
            icon: "⚖️", label: "CS — Company Secretary",
            degree: "CS Foundation → Executive → Professional (ICSI) — 3–4 years", salary_range: "₹5–20 LPA",
            who_fits: "Interested in corporate law, governance, compliance, legal framework of companies. Want to combine business + law.",
            who_avoids: "Purely numbers-focused with no law interest.",
            subjects_needed: ["Business Studies", "Accounts", "Economics"],
            traits: ["Systematic", "Legal-minded", "Process-oriented", "Corporate-savvy"],
            future: "Every listed company and large private company must have a Company Secretary (legally mandated). Governance, ESG compliance, SEBI regulations = CS role growing in importance.",
            salary: [
              { stage: "Fresher CS", range: "₹5–8 LPA" },
              { stage: "5–7 Years", range: "₹10–20 LPA" },
              { stage: "CS to CFO / Partner", range: "₹20 LPA+" },
            ],
            exams: [
              {
                name: "CS Foundation (ICSI)",
                icon: "📋", conducted_by: "ICSI (Institute of Company Secretaries of India)", mode: "Written (OMR)", frequency: "Twice/year",
                syllabus: "Business Environment, Business Management, Business Economics, Fundamentals of Accounting & Auditing",
                pattern: "4 papers, 100 marks each. Objective type for Foundation. Pass: 40% each, 50% aggregate.",
                colleges: [
                  { name: "ICSI Qualification", location: "Pan India", cutoff: "Pass all 3 levels" },
                ],
                prep_tips: ["Can combine CS with B.Com or BBA — very common", "CS Executive is the harder level — focus on Corporate & Other Laws paper"],
                links: [{ label: "ICSI Official", url: "https://www.icsi.edu" }],
              },
            ],
            roadmap: {
              years: "CS Journey",
              years_plan: [
                { year: "Foundation + B.Com simultaneously", focus: ["Complete B.Com / BBA alongside CS", "Foundation is manageable with 3–4 months prep"] },
                { year: "CS Executive (2 years)", focus: ["Company Law, Securities Law, Economic Laws — deep study needed", "Practical training: 15 months at a CS firm"] },
                { year: "CS Professional + Placement", focus: ["Advanced Company Law, Due Diligence, Corporate Governance", "ICSI placement: corporate CS roles, legal departments"] },
              ],
              key_tip: "Doing CA + CS together is extremely powerful — gives you both finance and legal expertise, making you a complete corporate advisor.",
            },
            resources: [{ label: "ICSI", url: "https://www.icsi.edu" }],
          },
        ],
      },
      {
        label: "Business & Management (BBA → MBA)",
        icon: "🏢",
        paths: [
          {
            icon: "🎓", label: "BBA → MBA (IIM / Top Business Schools)",
            degree: "BBA 3 years → MBA 2 years", salary_range: "₹6–25 LPA (post BBA) | IIM MBA ₹25–80 LPA",
            who_fits: "Ambitious, social, leadership-oriented, wants to run businesses or rise to C-suite. Networking and communication skills are strengths.",
            who_avoids: "Introverted, prefer technical/specialist roles, not comfortable with ambiguity.",
            subjects_needed: ["Business Studies", "Economics", "Mathematics"],
            traits: ["Ambitious", "Leader", "Communicator", "Networker", "Resilient"],
            future: "MBA from IIM remains the most powerful credential in Indian corporate life. Consulting, investment banking, FMCG management, tech business roles = premium pay. India's corporate sector growing 15%+ annually. IIM Ahmedabad median package was ₹34 LPA in 2024.",
            salary: [
              { stage: "Post BBA", range: "₹6–12 LPA" },
              { stage: "Post MBA (Top 50 B-schools)", range: "₹12–25 LPA" },
              { stage: "IIM A/B/C MBA", range: "₹30–80 LPA" },
            ],
            exams: [
              {
                name: "CUET UG (for BBA at DU, BHU, Central Universities)",
                icon: "🎯", conducted_by: "NTA", mode: "CBT", frequency: "Once/year",
                syllabus: "Domain subjects (Business Studies, Accountancy, Economics) + Language + General Test",
                pattern: "Max 800 marks. DU BMS (Bachelor of Management Studies) at SRCC/Hindu College needs ~760–790 CUET score.",
                colleges: [
                  { name: "SRCC — BMS", location: "Delhi", cutoff: "CUET ~770+" },
                  { name: "Hindu College — BMS", location: "Delhi", cutoff: "CUET ~760+" },
                  { name: "Shaheed Sukhdev College — BBA", location: "Delhi", cutoff: "CUET ~750+" },
                ],
                prep_tips: ["Domain subject mastery + General Test reasoning is key for CUET", "DU BMS from SRCC is one of the best undergraduate business programs in India"],
                links: [{ label: "CUET", url: "https://cuet.samarth.ac.in" }, { label: "SRCC Delhi", url: "https://www.srcc.edu" }],
              },
              {
                name: "IPU CET / Symbiosis SET / Christ University Entrance",
                icon: "📋", conducted_by: "Respective Universities", mode: "CBT / Written", frequency: "Once/year",
                syllabus: "English, Quantitative Aptitude, General Awareness, Reasoning — typical BBA entrance pattern",
                pattern: "Varies: 100–150 questions, 2–2.5 hrs. IPU CET: 150 qs; Symbiosis SET: separate paper for each program",
                colleges: [
                  { name: "Symbiosis Centre for Management (SCMS)", location: "Pune", cutoff: "SET score + GD-PI" },
                  { name: "Christ University — BBA", location: "Bangalore", cutoff: "University entrance + interview" },
                  { name: "NMIMS — BBA", location: "Mumbai", cutoff: "NPAT score" },
                ],
                prep_tips: ["These private universities have good BBA programs + strong alumni networks", "GD-PI preparation is as important as written exam"],
                links: [
                  { label: "Symbiosis SET", url: "https://www.set-test.org" },
                  { label: "Christ University", url: "https://christuniversity.in" },
                  { label: "NMIMS NPAT", url: "https://www.nmims.edu/admissions/npat.php" },
                ],
              },
              {
                name: "CAT (Common Admission Test) for MBA — Plan from Day 1",
                icon: "🏆", conducted_by: "IIMs (rotational)", mode: "CBT", frequency: "Once/year (Nov–Dec)",
                syllabus: "VARC (Verbal Ability & Reading Comprehension), DILR (Data Interpretation & Logical Reasoning), QA (Quantitative Ability — Class 10–12 Math level)",
                pattern: "66 questions, 2 hrs. VARC (24), DILR (20), QA (22). No negative marking for TITA (Type in the answer). 99+ percentile needed for IIM ABC.",
                colleges: [
                  { name: "IIM Ahmedabad", location: "Ahmedabad", cutoff: "CAT 99.5+ percentile + strong profile" },
                  { name: "IIM Bangalore", location: "Bangalore", cutoff: "CAT 99+ percentile" },
                  { name: "IIM Calcutta", location: "Kolkata", cutoff: "CAT 99+ percentile" },
                  { name: "IIM Lucknow / Kozhikode / Indore", location: "Various", cutoff: "CAT 97–99 percentile" },
                  { name: "FMS Delhi (free MBA!)", location: "Delhi", cutoff: "CAT 99+ percentile" },
                  { name: "MDI Gurgaon / IIFT / JBIMS", location: "Various", cutoff: "CAT 96–98 percentile" },
                ],
                prep_tips: [
                  "CAT prep takes 6–12 months; start in BBA Year 2 or Year 3",
                  "Reading habit built from Class 10 onwards helps VARC enormously",
                  "QA is Class 10–12 Math — algebra, geometry, number theory, P&C",
                  "DILR is the most unique section — practice sets, Sudoku, logic puzzles from now",
                  "IIM Ahmedabad 2024 median package: ₹34 LPA domestic",
                ],
                links: [
                  { label: "IIM CAT Official", url: "https://iimcat.ac.in" },
                  { label: "IIM Ahmedabad", url: "https://www.iima.ac.in" },
                  { label: "FMS Delhi", url: "https://fms.edu" },
                ],
              },
            ],
            roadmap: {
              years: "BBA 3 Years + MBA 2 Years",
              years_plan: [
                { year: "BBA Year 1", focus: ["Foundations: Accounting, Microeconomics, Management principles", "Build Excel skills — financial modelling starts here", "Join debate club, MUNs (Model United Nations) — sharpens communication"] },
                { year: "BBA Year 2", focus: ["Marketing, HR, Finance electives — test your preferences", "Internship at startup or FMCG company (marketing/operations role)", "Start CAT prep: 1 hr/day reading + QA practice", "Build LinkedIn profile, attend B-school events"] },
                { year: "BBA Year 3", focus: ["Intensive CAT preparation (from June)", "Aim for strong internship — corporate exposure improves MBA application profile", "Extracurriculars matter: leadership positions, social initiatives for IIM shortlisting"] },
                { year: "MBA Year 1", focus: ["Summer Internship (SIP) = your most critical evaluation", "Finance: Banking/PE/VC; Marketing: FMCG brand management; Consulting: MBB firms", "Network ferociously: alumni, seniors, recruiters"] },
                { year: "MBA Year 2", focus: ["Final placements: target your dream company early", "Specialize: Finance / Marketing / Strategy / Consulting / Operations", "IIM placement season: August–November"] },
              ],
              key_tip: "IIM ABC (Ahmedabad, Bangalore, Calcutta) are the top 3. FMS Delhi offers comparable education nearly FREE (₹10k/year fees!). Both pathways require CAT 99+ percentile.",
            },
            resources: [
              { label: "IIM CAT", url: "https://iimcat.ac.in" },
              { label: "IIMA", url: "https://www.iima.ac.in" },
              { label: "FMS Delhi", url: "https://fms.edu" },
              { label: "SRCC Delhi", url: "https://www.srcc.edu" },
            ],
          },
        ],
      },
      {
        label: "Banking, Finance & Investment",
        icon: "🏦",
        paths: [
          {
            icon: "📈", label: "CFA (Chartered Financial Analyst)",
            degree: "CFA Level 1+2+3 — 2–4 years (alongside graduation)", salary_range: "₹10–60 LPA India | Global $100k–300k",
            who_fits: "Passionate about financial markets, investing, portfolio management, wants global finance career.",
            who_avoids: "Not genuinely interested in markets and investing — CFA requires deep passion for finance.",
            subjects_needed: ["Economics", "Mathematics", "Accounts"],
            traits: ["Market-curious", "Analytical", "Disciplined studier", "Global mindset"],
            future: "Asset management, wealth management, investment banking, hedge funds, private equity. CFA is the global gold standard in investment management. India's AUM (Assets Under Management) grew to ₹60 lakh crore in 2024 — fund managers in massive demand.",
            salary: [
              { stage: "CFA Level 1 cleared", range: "₹6–12 LPA entry" },
              { stage: "CFA Charterholder", range: "₹15–40 LPA" },
              { stage: "Senior / Fund Manager", range: "₹40 LPA–Unlimited" },
            ],
            exams: [
              {
                name: "CFA Exam (CFA Institute, USA)",
                icon: "🌐", conducted_by: "CFA Institute (USA)", mode: "CBT at Prometric centers", frequency: "Multiple windows/year",
                syllabus: "Level 1: Ethics, Quantitative Methods, Economics, Financial Reporting, Corporate Finance, Equity, Fixed Income, Derivatives, Alternative Investments, Portfolio Management. Level 2 & 3 go deeper.",
                pattern: "Level 1: 180 MCQs, 4.5 hrs (2 sessions). Level 2: 88 item set questions, 4.5 hrs. Level 3: Essay + item set, 4.5 hrs. Pass rates: L1 ~40%, L2 ~44%, L3 ~48%.",
                colleges: [
                  { name: "Global recognition — no specific college", location: "Worldwide", cutoff: "Pass all 3 levels — median 4 years" },
                ],
                prep_tips: [
                  "Start CFA Level 1 during BBA/B.Com Year 2–3",
                  "300 hours of study per level is the standard recommendation",
                  "CFA Institute provides official curriculum — use it as primary material",
                  "Schweser Notes + CFA Mock Exams are most popular prep combo",
                  "Ethics section: answer based on CFA Institute Standards, not common sense",
                ],
                links: [
                  { label: "CFA Institute", url: "https://www.cfainstitute.org" },
                  { label: "CFA India Society", url: "https://www.cfasociety.org/india" },
                ],
              },
            ],
            roadmap: {
              years: "CFA Path (alongside graduation)",
              years_plan: [
                { year: "Year 1–2 (B.Com/BBA)", focus: ["Level 1 preparation: focus on Financial Reporting & Analysis and Ethics", "Start reading financial news: Economic Times, Mint, Bloomberg"] },
                { year: "Year 3 + Level 2", focus: ["Level 2 is equity valuation heavy — learn DCF, relative valuation", "Internship at mutual fund, stockbroker, investment bank"] },
                { year: "Charterholder + Career", focus: ["Apply for CFA Society India membership", "Target: Equity Research Analyst, Portfolio Manager, Risk Manager", "Investment banking: Kotak, ICICI Securities, Goldman Sachs India"] },
              ],
              key_tip: "Clearing CFA Level 1 during graduation makes you immediately hirable in finance roles at ₹6–10 LPA. All 3 levels = among the most globally respected finance credentials.",
            },
            resources: [
              { label: "CFA Institute", url: "https://www.cfainstitute.org" },
              { label: "SEBI Investor Corner", url: "https://www.sebi.gov.in" },
              { label: "BSE Institute", url: "https://bsebti.com" },
            ],
          },
          {
            icon: "🏛️", label: "Banking (RBI Grade B / IBPS PO / SBI PO)",
            degree: "Any graduation + competitive exam", salary_range: "₹5–15 LPA (PSU Bank) | RBI Grade B: ₹16–35 LPA",
            who_fits: "Wants job security + decent pay + prestige. Interested in monetary policy, banking operations.",
            who_avoids: "Want high private sector salaries, dislike exam pressure post-graduation.",
            subjects_needed: ["Economics", "Mathematics/Reasoning", "English"],
            traits: ["Disciplined", "Exam-oriented", "Stable-minded", "Good communicator"],
            future: "PSU banks are stable but growing slowly. RBI Grade B (the 'IAS of banking') is extremely prestigious — 500+ vacancies, government pay + massive perks. Jan Dhan + financial inclusion push = bank expansion in rural India.",
            salary: [
              { stage: "IBPS PO / SBI PO", range: "₹5–9 LPA + perks" },
              { stage: "RBI Grade B Officer", range: "₹16–35 LPA + HRA, TA" },
              { stage: "Senior / DGM level", range: "₹25–45 LPA" },
            ],
            exams: [
              {
                name: "RBI Grade B Exam",
                icon: "🏦", conducted_by: "Reserve Bank of India", mode: "CBT + Descriptive + Interview", frequency: "Once/year",
                syllabus: "Phase 1: General Awareness (Economy, Banking), English, Quantitative Aptitude, Reasoning. Phase 2: Economic & Social Issues (Paper I), English Writing (Paper II), Finance & Management (Paper III).",
                pattern: "Phase 1: 200 qs, 2 hrs, objective. Phase 2: Descriptive (3 papers). Phase 3: Interview. ~300 vacancies/year, extremely competitive.",
                colleges: [
                  { name: "RBI — Direct Officer Post", location: "Pan India (Mumbai HQ)", cutoff: "Very competitive — Phase 1 ~150+/200, Phase 2 depends on quality" },
                ],
                prep_tips: ["RBI Grade B is considered the most prestigious non-UPSC exam", "Economic & Social Issues: read RBI Annual Report, Economic Survey", "Start preparation in BBA/B.Com Year 3"],
                links: [{ label: "RBI Careers", url: "https://www.rbi.org.in/Scripts/Careers.aspx" }, { label: "IBPS Official", url: "https://www.ibps.in" }],
              },
            ],
            roadmap: {
              years: "Banking Career Path",
              years_plan: [
                { year: "Graduation (any)", focus: ["Build strong General Awareness habits: read The Hindu Business Line / Mint daily", "Practice Quant + Reasoning for banking prelims"] },
                { year: "Post-graduation exam prep (6–12 months)", focus: ["IBPS PO / SBI PO as stepping stone", "RBI Grade B as ultimate target", "Mock tests: 1 per day for 3 months before exam"] },
              ],
              key_tip: "RBI Grade B is the dream for banking aspirants — it's like the IAS of the financial world. ₹35 LPA in-hand equivalent with housing + perks in any city.",
            },
            resources: [
              { label: "RBI Official", url: "https://www.rbi.org.in" },
              { label: "IBPS", url: "https://www.ibps.in" },
              { label: "SBI Careers", url: "https://bank.sbi/web/careers" },
            ],
          },
        ],
      },
    ],
  },
  // ═══════════════════════════════════════
  // STREAM 4: HUMANITIES / ARTS
  // ═══════════════════════════════════════
  {
    id: "hum", colorKey: "hum", icon: "🎨",
    label: "Humanities / Arts",
    tagline: "History · Political Science · Sociology · Literature · Psychology",
    who_should_pick: "Thinker, writer, debater, socially conscious, interested in people/society/culture/politics, strong in languages and expression. Marks in science/maths may be lower but reasoning and writing are strong.",
    who_should_skip: "Purely technical mindset, want guaranteed high salaries quickly, no interest in reading/writing/social issues.",
    class10_signal: "Enjoys History and Social Studies more than Science. Good essay writer. Loves debates and discussions about society.",
    categories: [
      {
        label: "Civil Services & Government (IAS/IPS/IFS)",
        icon: "🏛️",
        overview: "The most prestigious career in India. UPSC CSE is arguably the toughest exam in the world — 1 million applicants, ~1000 selected. But the power and impact are unparalleled.",
        paths: [
          {
            icon: "🌟", label: "IAS / IPS / IFS — UPSC Civil Services",
            degree: "Any graduation + 1–5 years UPSC preparation", salary_range: "₹56k–2.5 LPA + massive perks (housing, car, staff)",
            who_fits: "Broad intellectual curiosity (history, geography, economics, polity, science, ethics — ALL required). Leadership orientation. Want to create public policy impact. High tolerance for years of uncertain preparation.",
            who_avoids: "Want high salaries quickly, cannot spend years in uncertain preparation, prefer specialization over broad knowledge.",
            subjects_needed: ["History", "Political Science", "Geography", "Economics", "General Science"],
            traits: ["Intellectually broad", "Resilient", "Leadership-oriented", "Ethical", "Long-term thinker"],
            future: "IAS officers run India — districts, states, ministries. The power and prestige are unique. AI cannot replace governance. IFS officers represent India globally. India's administrative needs will only grow. Lateral entry increasing but UPSC core remains untouched.",
            salary: [
              { stage: "IAS/IPS (Entry Level — Sub-Divisional Magistrate)", range: "₹56,100 + DA + HRA + car + bungalow" },
              { stage: "District Magistrate / SP level", range: "₹1.2–1.8 LPA + extensive perks" },
              { stage: "Secretary-level (Top IAS)", range: "₹2.25 LPA + perks worth ₹50+ LPA equivalent" },
            ],
            exams: [
              {
                name: "UPSC Civil Services Examination (CSE)",
                icon: "🏆", conducted_by: "UPSC (Union Public Service Commission)", mode: "Written + Interview", frequency: "Once/year",
                syllabus: "Prelims: GS Paper 1 (History, Geography, Polity, Economy, Environment, Science) + CSAT (Logical Reasoning, Reading Comprehension). Mains: 9 papers — Essay, GS1–GS4, Optional Subject (2 papers), Hindi, English. Interview: 275 marks personality test.",
                pattern: "Prelims: 200+200 marks (Prelims just qualifies you). Mains: 1750 marks (7 subjective papers). Interview: 275 marks. Total: 2025 marks. Final merit = Mains + Interview. ~10 lakh apply → ~500 become IAS.",
                colleges: [
                  { name: "IAS (Indian Administrative Service)", location: "LBSNAA, Mussoorie (training)", cutoff: "Rank 1–150 approx for IAS; 150–500 for IPS/IFS" },
                  { name: "IPS (Indian Police Service)", location: "SVP NPA, Hyderabad", cutoff: "Rank ~150–350" },
                  { name: "IFS (Indian Foreign Service)", location: "FSI, Delhi", cutoff: "Rank ~100–200" },
                ],
                prep_tips: [
                  "NCERT books (Class 6–12) — History, Geography, Polity, Economics — are the foundation",
                  "Read The Hindu newspaper DAILY — non-negotiable",
                  "Optional subject matters enormously: History, Geography, Political Science, Sociology, Psychology, Public Administration are popular",
                  "UPSC average successful attempt: 3rd try. Budget 3–5 years",
                  "Vision IAS, Vajiram & Ravi, Yojana magazine, PIB — key resources",
                  "Most IAS officers started UPSC prep during graduation or in humanities stream",
                ],
                links: [
                  { label: "UPSC Official", url: "https://upsc.gov.in" },
                  { label: "UPSC CSE Notification", url: "https://upsc.gov.in/examinations/civil-services-examination" },
                  { label: "Vision IAS (Free Material)", url: "https://www.visionias.in" },
                ],
              },
            ],
            roadmap: {
              years: "UPSC Preparation Journey",
              years_plan: [
                { year: "Class 11–12 Humanities", focus: ["Read NCERT books multiple times — this is your syllabus foundation", "Build newspaper reading habit (The Hindu / Indian Express)", "Choose optional subject wisely — History / Geography / Political Science recommended for Humanities students"] },
                { year: "Graduation (B.A.)", focus: ["Complete graduation in related field (History/Polity/Sociology — adds depth)", "Start UPSC standard books: Laxmikanth (Polity), Bipin Chandra (History), Majid Hussain (Geography)", "Prelims attempt from Year 3 of graduation if ready"] },
                { year: "Post-graduation UPSC prep (1–3 years)", focus: ["Full-time preparation or coaching", "Mock test series: Vision IAS / Insights IAS / ForumIAS", "Answer writing practice daily — Mains is won in the answer sheet"] },
              ],
              key_tip: "The single biggest differentiator in UPSC is answer writing quality. Students who practice 10–15 answers daily for 6 months have dramatically higher success rates. Don't just read — write.",
            },
            resources: [
              { label: "UPSC", url: "https://upsc.gov.in" },
              { label: "Insights IAS (free)", url: "https://www.insightsonindia.com" },
              { label: "ForumIAS", url: "https://forumias.com" },
              { label: "Yojana Magazine", url: "https://yojana.gov.in" },
            ],
          },
        ],
      },
      {
        label: "Law",
        icon: "⚖️",
        overview: "One of the most intellectually rich professions. India's legal sector is growing rapidly with startup ecosystem, international arbitration, and corporate governance needs.",
        paths: [
          {
            icon: "📜", label: "BA LLB / B.Com LLB (5 Year Integrated Law)",
            degree: "BA LLB / BBA LLB — 5 years (NLU) or LLB 3 yrs after graduation", salary_range: "₹4–1 Cr+ (NLU grads at top law firms)",
            who_fits: "Argumentative by nature (in a good way!), loves reading extensively, logical, interested in justice and societal frameworks, good written and oral communication.",
            who_avoids: "Cannot handle heavy reading and writing, want quick high salaries, dislike ambiguity in problem-solving.",
            subjects_needed: ["History", "Political Science", "English (critical)", "Economics (for BBA LLB)"],
            traits: ["Argumentative", "Analytical", "Voracious reader", "Ethical", "Confident communicator"],
            future: "Corporate law firms (AZB, Cyril Amarchand) paying ₹18–25 LPA to NLU freshers. IPO boom = capital markets lawyers in demand. Cyber law, data privacy (DPDP Act 2023) = newest frontier. International arbitration growing. India's legal market was $1.3B in 2023.",
            salary: [
              { stage: "NLU Fresher (Top Law Firm)", range: "₹12–25 LPA" },
              { stage: "5 Years Senior Associate", range: "₹25–50 LPA" },
              { stage: "Partner / Senior Counsel", range: "₹1 Cr–Unlimited" },
            ],
            exams: [
              {
                name: "CLAT (Common Law Admission Test)",
                icon: "⚖️", conducted_by: "Consortium of NLUs", mode: "Online CBT", frequency: "Once/year (Dec)",
                syllabus: "English Language (reading comprehension — heavy), Current Affairs & GK, Legal Reasoning, Logical Reasoning, Quantitative Techniques (basic maths). 120 questions, 2 hrs.",
                pattern: "+1 for correct, -0.25 for wrong. Total 120 marks. English and Legal Reasoning are the most important. For NLU Delhi (top NLU), AILET exam is separate.",
                colleges: [
                  { name: "NLSIU Bangalore (National Law School)", location: "Bangalore", cutoff: "CLAT rank < 50 (Gen)" },
                  { name: "NALSAR Hyderabad", location: "Hyderabad", cutoff: "Rank < 100" },
                  { name: "WBNUJS Kolkata", location: "Kolkata", cutoff: "Rank < 200" },
                  { name: "NLU Delhi", location: "Delhi", cutoff: "AILET rank < 50 (separate exam)" },
                  { name: "NLU Jodhpur / Bhopal / Lucknow", location: "Various", cutoff: "CLAT rank < 800" },
                ],
                prep_tips: [
                  "English comprehension is 20% of CLAT — read quality articles daily",
                  "Legal Reasoning: no prior law knowledge needed — tests logical application of given legal principles",
                  "Current Affairs: last 6 months of current events (legal/political/business focus)",
                  "CLAT consortiumexam.in has official mock tests",
                  "Logical Reasoning: practice argument analysis (LSAT-style)",
                ],
                links: [
                  { label: "CLAT Consortium", url: "https://consortiumofnlus.ac.in" },
                  { label: "AILET (NLU Delhi)", url: "https://nludelhi.ac.in/admission.aspx" },
                  { label: "NLSIU Bangalore", url: "https://nls.ac.in" },
                ],
              },
            ],
            roadmap: {
              years: "BA LLB — 5 Years at NLU",
              years_plan: [
                { year: "Year 1–2", focus: ["Constitutional Law, Law of Torts, Contract Act — foundational subjects", "Moot court competitions from Year 1 — essential for advocacy skills", "Join law journal editorial board — legal writing is a key skill"] },
                { year: "Year 3 (Mid-point)", focus: ["Internship at High Court / Supreme Court chamber (litigation track)", "OR internship at corporate law firm (transactional track — higher paying)", "Choose your track: Litigation / Corporate / Academics / UPSC"] },
                { year: "Year 4–5", focus: ["NLU campus placements: top law firms come for recruitment", "Final year dissertation: research publication is a huge differentiator", "LLM abroad (Oxford, Cambridge, Harvard) if academic/international track"] },
              ],
              key_tip: "NLSIU Bangalore + NALSAR + NLU Delhi are the top 3. NLU Delhi (through AILET) and NLS Bangalore (through CLAT rank 1–50) are the absolute gold standard. Corporate law firms (AZB, CAM, SAM) offer ₹18–25 LPA to these graduates.",
            },
            resources: [
              { label: "CLAT", url: "https://consortiumofnlus.ac.in" },
              { label: "NLU Delhi", url: "https://nludelhi.ac.in" },
              { label: "Bar Council of India", url: "https://www.barcouncilofindia.org" },
            ],
          },
        ],
      },
      {
        label: "Media, Journalism & Communication",
        icon: "📰",
        paths: [
          {
            icon: "🎙️", label: "B.A. Journalism / Mass Communication / BMM",
            degree: "BJMC / BMM — 3 years", salary_range: "₹3–15 LPA traditional | Creator = unlimited",
            who_fits: "Naturally curious about the world, strong writer, good communicator, interested in current affairs and storytelling.",
            who_avoids: "Cannot handle irregular hours, rejection, and the need to constantly find new stories.",
            subjects_needed: ["English (critical)", "History", "Political Science"],
            traits: ["Curious", "Persistent", "Strong writer", "Socially aware", "Creative"],
            future: "Digital media has transformed journalism. The 'journalist' of 2030 is a multimedia journalist, video creator, podcast host, and data analyst combined. OTT journalism (TheWire, The Print, Scroll, Newslaundry) growing. YouTube news channels creating new career paths.",
            salary: [
              { stage: "Print/TV Journalist (fresher)", range: "₹3–7 LPA" },
              { stage: "Senior Reporter / Editor", range: "₹10–20 LPA" },
              { stage: "Independent Creator / Anchor", range: "₹15 LPA–Crores" },
            ],
            exams: [
              {
                name: "IIMC Entrance Exam",
                icon: "🎬", conducted_by: "IIMC (Indian Institute of Mass Communication)", mode: "Written + Interview", frequency: "Once/year",
                syllabus: "General Awareness (current events, media, politics), English language skills, Comprehension, Essay writing",
                pattern: "Written test: MCQ + descriptive. Group discussion + interview. IIMC is the most prestigious mass comm institution in India.",
                colleges: [
                  { name: "IIMC New Delhi", location: "New Delhi", cutoff: "Highly competitive; limited seats" },
                  { name: "AJK-MCRC Jamia Millia", location: "Delhi", cutoff: "University entrance" },
                  { name: "Xavier Institute of Communications (XIC)", location: "Mumbai", cutoff: "University entrance + interview" },
                ],
                prep_tips: ["Current affairs for last 12 months — critical", "Practice essay writing on media, social issues, current events"],
                links: [
                  { label: "IIMC Official", url: "https://www.iimc.nic.in" },
                  { label: "AJK MCRC Jamia", url: "https://jmi.ac.in" },
                ],
              },
            ],
            roadmap: {
              years: "3 Years + Career in Media",
              years_plan: [
                { year: "Year 1–2", focus: ["Writing quality: practice long-form articles, news reports", "Learn video production basics: Adobe Premiere Pro, DaVinci Resolve", "Start a blog or YouTube channel — your portfolio before graduation"] },
                { year: "Year 3", focus: ["Internship at a digital media outlet (The Print, Scroll, Mint, NDTV)", "Specialize: investigative journalism / political reporting / business journalism / entertainment", "Build a strong portfolio of published work"] },
              ],
              key_tip: "In modern journalism, your digital portfolio matters more than your degree. Build a strong online presence, write regularly, and your work will speak.",
            },
            resources: [
              { label: "IIMC", url: "https://www.iimc.nic.in" },
              { label: "Journalism courses (MOOC)", url: "https://www.coursera.org/search?query=journalism" },
            ],
          },
        ],
      },
      {
        label: "Design & Fine Arts",
        icon: "🎭",
        paths: [
          {
            icon: "✏️", label: "NID / NIFT — Design (Product, Fashion, UX, Communication)",
            degree: "B.Des — 4 years", salary_range: "₹5–30 LPA | UX at tech companies = ₹15–45 LPA",
            who_fits: "Visually creative, thinks in images and solutions, loves aesthetics, can sketch ideas quickly, interested in how products look and feel.",
            who_avoids: "No visual creative ability, purely analytical with no design interest.",
            subjects_needed: ["Fine Arts / Drawing (highly advantageous)", "Basic Maths (for UCEED)", "Physics (minimal)"],
            traits: ["Visually creative", "Innovative", "Aesthetic sense", "Problem-solver through design", "Detail-oriented"],
            future: "UX/UI design is one of the fastest-growing tech careers — every app and product needs designers. Product design from NID earns ₹15–40 LPA at tech companies. Fashion design + sustainability = growing niche. India's design industry growing 25%+ annually.",
            salary: [
              { stage: "Junior Designer (NID/NIFT fresher)", range: "₹5–10 LPA" },
              { stage: "UX Designer at Tech Company", range: "₹15–35 LPA" },
              { stage: "Senior / Creative Director", range: "₹30–80 LPA" },
            ],
            exams: [
              {
                name: "NID DAT (Design Aptitude Test)",
                icon: "🎨", conducted_by: "NID (National Institute of Design)", mode: "Written + Studio Test + Interview", frequency: "Once/year",
                syllabus: "DAT Prelims: Creativity tests, visualization, drawing, general design knowledge, observation skills. No fixed syllabus — tests raw creative ability.",
                pattern: "Prelims: MCQ + design exercises (drawing, observation). Studio Test: hands-on design problems (2–3 hrs). Portfolio review + Interview for final selection.",
                colleges: [
                  { name: "NID Ahmedabad (original NID)", location: "Ahmedabad", cutoff: "Highly competitive, ~5% selection" },
                  { name: "NID Delhi / Bengaluru / Andhra", location: "Multiple", cutoff: "Slightly less competitive" },
                ],
                prep_tips: ["Practice drawing DAILY — still life, figure drawing, sketching ideas", "Study design principles: Gestalt, typography, color theory", "Build a portfolio: 10–15 best design works, sketches, models"],
                links: [
                  { label: "NID DAT Official", url: "https://admissions.nid.edu" },
                  { label: "NID Ahmedabad", url: "https://www.nid.edu" },
                ],
              },
              {
                name: "NIFT Entrance Test",
                icon: "👗", conducted_by: "NIFT (National Institute of Fashion Technology)", mode: "Written + Situation Test + Interview", frequency: "Once/year",
                syllabus: "CAT (Creative Ability Test): Visualisation, creativity, sketching. GAT (General Ability Test): English, Quantitative Ability, Communication skills, Analytical ability, GK.",
                pattern: "CAT: 3.5 hrs hands-on design/sketching test. GAT: 2 hrs MCQ. Both papers evaluated separately. GD + Interview for final round.",
                colleges: [
                  { name: "NIFT Delhi", location: "Delhi", cutoff: "Highly competitive; separate CAT+GAT cutoffs" },
                  { name: "NIFT Mumbai / Bengaluru / Chennai", location: "Multiple cities", cutoff: "Slightly lower cutoff" },
                ],
                prep_tips: ["Fashion illustration practice is key for CAT", "GAT: basic English + GK about fashion industry", "Visit NIFT graduate exhibitions for inspiration"],
                links: [{ label: "NIFT Official", url: "https://nift.ac.in/admission" }],
              },
              {
                name: "UCEED (IIT Bombay Design Entrance)",
                icon: "💡", conducted_by: "IIT Bombay", mode: "CBT + Submission", frequency: "Once/year (Jan)",
                syllabus: "Visualisation & spatial ability, Environmental & social awareness, Language, Creativity, Observation, Design thinking, Analytical & logical reasoning",
                pattern: "Part A: 80 qs, 2.5 hrs (MCQ, MSQ, NAT). Part B: Design submission. Top UCEED scorers get B.Des at IIT Bombay, IIT Delhi, IIT Guwahati.",
                colleges: [
                  { name: "IIT Bombay — B.Des", location: "Mumbai", cutoff: "UCEED rank < 200" },
                  { name: "IIT Delhi — B.Des", location: "Delhi", cutoff: "UCEED rank < 400" },
                  { name: "IIT Guwahati — B.Des", location: "Guwahati", cutoff: "UCEED rank < 600" },
                ],
                prep_tips: ["UCEED is the IIT route to design — highly prestigious", "Design thinking + spatial reasoning practice essential"],
                links: [{ label: "UCEED IIT Bombay", url: "https://www.uceed.iitb.ac.in" }],
              },
            ],
            roadmap: {
              years: "B.Des 4 Years at NID/NIFT/IIT",
              years_plan: [
                { year: "Year 1–2", focus: ["Foundation studies: typography, color, form, materials", "Learn design software: Figma (UX), Adobe CC (graphic), Rhino (product)", "Attend design workshops, craft traditions (India's craft heritage = huge design resource)"] },
                { year: "Year 3", focus: ["Internship at design studio, product company, or fashion house", "For UX track: start learning user research methods, wireframing, prototyping", "Build Behance portfolio religiously"] },
                { year: "Year 4 (Thesis)", focus: ["Final thesis project: industry-level project with social/commercial impact", "Campus placements: tech companies (Flipkart, Swiggy, Paytm, Google India) recruit UX designers from NID/UCEED", "Fashion track: FDCI (Fashion Design Council of India) events, internship at FDCI designers"] },
              ],
              key_tip: "UX/Product Design from IIT Design School (UCEED) earns the highest salaries in design — ₹15–35 LPA at tech companies. Fashion from NIFT opens runway/brand management careers.",
            },
            resources: [
              { label: "NID", url: "https://admissions.nid.edu" },
              { label: "NIFT", url: "https://nift.ac.in" },
              { label: "UCEED IIT Bombay", url: "https://www.uceed.iitb.ac.in" },
              { label: "Behance (Portfolio)", url: "https://www.behance.net" },
            ],
          },
        ],
      },
      {
        label: "Psychology",
        icon: "🧠",
        paths: [
          {
            icon: "💬", label: "B.A. / B.Sc Psychology → Clinical / Counseling / Organizational",
            degree: "B.A. Psychology 3 yrs → M.A. 2 yrs → PhD / M.Phil Clinical", salary_range: "₹4–20 LPA | Private practice = unlimited",
            who_fits: "Empathetic, fascinated by human behavior, good listener, interested in mental health, wants to genuinely help people.",
            who_avoids: "Looking for quick high salaries, cannot handle emotional labor or years of academic study.",
            subjects_needed: ["Psychology", "Sociology", "Biology (for clinical track)"],
            traits: ["Empathetic", "Patient", "Good listener", "Curious about human behavior", "Non-judgmental"],
            future: "India has 1 mental health professional per 100,000+ people (WHO recommends 3 per 1,000). Mental health awareness exploding post-COVID. Telehealth therapy platforms (YourDost, InnerHour, iCall) creating new jobs. Organizational psychology in HR = high-paying corporate path.",
            salary: [
              { stage: "Counselor / School Psychologist", range: "₹4–8 LPA" },
              { stage: "Clinical Psychologist (M.Phil/PhD)", range: "₹8–20 LPA" },
              { stage: "Organizational Psychologist / HR Analytics", range: "₹12–30 LPA" },
            ],
            exams: [
              {
                name: "CUET (for B.A./B.Sc Psychology at central universities)",
                icon: "📋", conducted_by: "NTA", mode: "CBT", frequency: "Once/year",
                syllabus: "Domain subject (Psychology if available) or Sociology/English + General Test. For DU, JNU, BHU admissions.",
                pattern: "DU BA (H) Psychology: CUET score ~720–750 needed. JNU: separate entrance exam.",
                colleges: [
                  { name: "Lady Shri Ram College (DU) — Psychology", location: "Delhi", cutoff: "CUET ~750+" },
                  { name: "Christ University — Psychology", location: "Bangalore", cutoff: "University entrance + interview" },
                  { name: "Fergusson College", location: "Pune", cutoff: "Merit-based" },
                ],
                prep_tips: ["CUET domain: NCERT Psychology Class 11–12", "For JNU: separate JNU entrance with research-oriented questions"],
                links: [
                  { label: "CUET NTA", url: "https://cuet.samarth.ac.in" },
                  { label: "LSR College Delhi", url: "https://www.lsr.edu.in" },
                ],
              },
              {
                name: "RCI (Rehabilitation Council of India) — for Clinical Psychology (M.Phil)",
                icon: "🏥", conducted_by: "NIMHANS / RCI-recognized institutions", mode: "Written + Interview", frequency: "Once/year",
                syllabus: "Psychological Assessment, Psychopathology, Counseling techniques, Research methodology",
                pattern: "Highly competitive. NIMHANS M.Phil Clinical is the most prestigious in India.",
                colleges: [
                  { name: "NIMHANS Bangalore", location: "Bangalore", cutoff: "Extremely competitive; limited seats (10–15/year)" },
                  { name: "IHBAS Delhi", location: "Delhi", cutoff: "Very competitive" },
                ],
                prep_tips: ["M.Phil Clinical from NIMHANS = gold standard in India", "Requires MA Psychology + strong academic record"],
                links: [
                  { label: "NIMHANS", url: "https://nimhans.ac.in" },
                  { label: "RCI India", url: "https://www.rehabcouncil.nic.in" },
                ],
              },
            ],
            roadmap: {
              years: "Psychology Career Path",
              years_plan: [
                { year: "BA Psychology (3 yrs)", focus: ["Foundational: Cognitive, Developmental, Social, Abnormal Psychology", "Volunteering at NGOs, helplines (iCall, Vandrevala Foundation)", "Research projects — publications strengthen MA + PhD applications"] },
                { year: "MA Psychology (2 yrs)", focus: ["Choose track: Clinical / Organizational / Educational / Counseling", "For clinical: NIMHANS/IHBAS M.Phil preparation", "For organizational: MBA HR is also an option"] },
                { year: "Clinical Practice / PhD", focus: ["NIMHANS M.Phil = license to practice as clinical psychologist", "Private practice setup: telehealth platforms allow solo practice", "Supervision and RCI registration mandatory for independent practice"] },
              ],
              key_tip: "The RCI M.Phil Clinical Psychology from NIMHANS is the most sought-after qualification for clinical practice in India. Without RCI recognition, you CANNOT practice as a clinical psychologist independently.",
            },
            resources: [
              { label: "RCI India", url: "https://www.rehabcouncil.nic.in" },
              { label: "NIMHANS", url: "https://nimhans.ac.in" },
              { label: "iCall Helpline", url: "https://icallhelpline.org" },
            ],
          },
        ],
      },
    ],
  },
  // ═══════════════════════════════════════
  // STREAM 5: VOCATIONAL / PCMB (Both sciences optional)
  // ═══════════════════════════════════════
  {
    id: "voc", colorKey: "voc", icon: "🛠️",
    label: "Vocational & Skill-Based Paths",
    tagline: "ITI · Polytechnic · Digital Skills · Entrepreneurship",
    who_should_pick: "Prefers hands-on, practical work over theory. Wants to start earning earlier. Not interested in long 4–5 year degree programs. Self-motivated learner.",
    who_should_skip: "Want a degree for the credential and professional recognition, targeting corporate/government jobs that require graduation.",
    class10_signal: "Enjoys practical lab work more than theoretical exams. Has a specific skill or interest (coding, cooking, electricals, art) they want to pursue professionally.",
    categories: [
      {
        label: "Polytechnic & Technical Diplomas",
        icon: "🔩",
        paths: [
          {
            icon: "⚙️", label: "Diploma in Engineering (Polytechnic)",
            degree: "3-year Diploma → Lateral entry to B.Tech Year 2", salary_range: "₹2.5–10 LPA | With experience = good growth",
            who_fits: "Practical, hands-on, wants technical work, prefers earning in 3 years over studying 4+ years, interested in manufacturing/maintenance/supervision.",
            who_avoids: "Targeting management or high-salary corporate roles quickly.",
            subjects_needed: ["Mathematics", "Science (Physics)"],
            traits: ["Practical", "Hands-on", "Technically minded", "Early-earner preference"],
            future: "Make in India, PLI (Production Linked Incentive) scheme in 14 sectors, EV revolution = massive demand for diploma engineers in manufacturing. Japan/Germany have high respect for technical diploma holders. Lateral entry to B.Tech is a powerful upgrade path.",
            salary: [
              { stage: "Diploma Fresh", range: "₹2.5–5 LPA" },
              { stage: "After B.Tech Lateral Entry", range: "₹6–15 LPA" },
              { stage: "10 Years Experience", range: "₹8–18 LPA" },
            ],
            exams: [
              {
                name: "State Polytechnic Entrance (JEECUP, DET, etc.)",
                icon: "📋", conducted_by: "State Governments", mode: "Written / Online", frequency: "Once/year",
                syllabus: "Mathematics, Science (Physics & Chemistry) — Class 10 level",
                pattern: "State-specific: UP (JEECUP), Karnataka (DET), Maharashtra (MSBTE), Tamil Nadu (TNPOLY). Scores used for government polytechnic admission.",
                colleges: [
                  { name: "Government Polytechnic Mumbai", location: "Mumbai", cutoff: "State rank < 5,000" },
                  { name: "Government Polytechnic Delhi (Various)", location: "Delhi", cutoff: "State merit" },
                  { name: "Thanthai Periyar Government Polytechnic", location: "Tamil Nadu", cutoff: "State merit" },
                ],
                prep_tips: ["Class 10 Maths and Science NCERT — sufficient preparation", "Government polytechnics are better than private ones — target government institutions"],
                links: [
                  { label: "JEECUP (UP)", url: "https://jeecup.admissions.nic.in" },
                  { label: "MSBTE (Maharashtra)", url: "https://msbte.org.in" },
                ],
              },
            ],
            roadmap: {
              years: "3-Year Diploma + Optional B.Tech",
              years_plan: [
                { year: "Diploma Year 1–2", focus: ["Master core subjects of your branch (mechanical, civil, electrical, computer)", "Hands-on workshop training — don't skip practical labs", "Develop technical skills that industry values (AutoCAD, PLC programming, etc.)"] },
                { year: "Diploma Year 3 + Decision Point", focus: ["Option A: Join industry directly (supervisor, technician, junior engineer role)", "Option B: Lateral entry to B.Tech Year 2 — adds 3 more years but huge salary jump", "GATE exam after B.Tech for PSU/M.Tech (long-term upgrade path)"] },
              ],
              key_tip: "Lateral entry B.Tech + GATE is the 'power move' for diploma holders — it's a 6-year total journey (3 diploma + 3 B.Tech) but ends with an engineering degree + potentially GATE score = PSU job.",
            },
            resources: [
              { label: "JEECUP Official", url: "https://jeecup.admissions.nic.in" },
              { label: "AICTE Polytechnic Portal", url: "https://www.aicte-india.org" },
            ],
          },
        ],
      },
      {
        label: "ITI (Industrial Training Institute)",
        icon: "🔌",
        paths: [
          {
            icon: "⚡", label: "ITI Trades (Electrician, Fitter, Welder, Machinist, COPA, etc.)",
            degree: "ITI Certificate — 1–2 years", salary_range: "₹2–8 LPA India | ₹15–40 LPA Gulf/Germany",
            who_fits: "Wants to learn a specific trade skill and start earning quickly. Interested in electricals, fitting, welding, computer operations.",
            who_avoids: "Want corporate or management career paths.",
            subjects_needed: ["Class 10 pass — most ITI trades only need 10th"],
            traits: ["Hands-on", "Trade-focused", "Practical", "Early-earning preference"],
            future: "Global skilled trades shortage: Germany (3 million shortage), Canada, UK, Gulf countries actively recruiting Indian ITI graduates. India's own infra boom creating domestic demand. EV technician = newest high-demand ITI trade.",
            salary: [
              { stage: "India Fresher", range: "₹1.8–4 LPA" },
              { stage: "5 Years Experience", range: "₹4–10 LPA" },
              { stage: "Gulf / Germany Placement", range: "₹15–40 LPA equivalent" },
            ],
            exams: [
              {
                name: "ITI State Admission",
                icon: "🔧", conducted_by: "State ITI Admissions Councils", mode: "Merit-based (10th marks)", frequency: "Once/year",
                syllabus: "Based on Class 10 marks — no separate entrance exam for most ITI admissions",
                pattern: "Merit list based on Class 10 percentage. Government ITIs are free/subsidized. Private ITIs charge fees.",
                colleges: [
                  { name: "Government ITI Mumbai / Delhi / Bangalore", location: "Metro cities", cutoff: "80%+ in 10th for popular trades" },
                  { name: "CIPET (plastics/polymer trades)", location: "Pan India", cutoff: "Merit-based" },
                ],
                prep_tips: ["Score well in Class 10 — especially Maths and Science", "Government ITIs are far better than private ones for quality training", "Popular high-demand trades: COPA (Computer Operator), Electrician, Fitter, Welder"],
                links: [
                  { label: "NCVT MIS (ITI Results/Info)", url: "https://ncvtmis.gov.in" },
                  { label: "DGET (Directorate General of Employment & Training)", url: "https://dgt.gov.in" },
                ],
              },
            ],
            roadmap: {
              years: "ITI 1–2 Years + Career",
              years_plan: [
                { year: "During ITI", focus: ["Master your trade completely — theory and practical", "NCVT (National Council of Vocational Training) certification is the important credential", "Apprenticeship: Mandatory apprenticeship with industry post-ITI under Apprenticeship Act"] },
                { year: "Post-ITI", focus: ["Railway Recruitment (Group D, Technical) — ITI qualification accepted", "PSU apprenticeships: BHEL, BPCL, ONGC hire ITI apprentices", "Gulf/Germany: NAPS (National Apprenticeship Promotion Scheme) for placement abroad"] },
              ],
              key_tip: "Germany's 'Triple Win' program specifically recruits Indian ITI-trained technicians for healthcare and technical roles. Language learning (German A2–B1) alongside ITI can open ₹30–50 LPA equivalent European salaries.",
            },
            resources: [
              { label: "NCVT Portal", url: "https://ncvtmis.gov.in" },
              { label: "Skill India Portal", url: "https://www.skillindia.gov.in" },
              { label: "Germany Triple Win", url: "https://www.giz.de/en/worldwide/66289.html" },
            ],
          },
        ],
      },
      {
        label: "Digital Skills & Creator Economy",
        icon: "💻",
        paths: [
          {
            icon: "🌐", label: "Full Stack Development / Coding (Self-taught or Bootcamp)",
            degree: "No formal degree required — skill + portfolio", salary_range: "₹4–20 LPA India | Freelance $20–100/hr",
            who_fits: "Self-motivated, loves solving problems with code, internet-native, can learn independently, not bound to traditional degree structures.",
            who_avoids: "Need external motivation and structure, prefer classroom learning, can't self-direct.",
            subjects_needed: ["Mathematics (logical thinking)", "Any stream works"],
            traits: ["Self-learner", "Persistent", "Problem-solver", "Internet-native", "Portfolio-builder"],
            future: "Remote work revolution = Indian developers can earn global salaries while staying in India. Toptal, Upwork, Fiverr, Braintrust allow freelancing for international clients. India's developer community is the 2nd largest in the world (after USA).",
            salary: [
              { stage: "Junior Developer (1 yr exp)", range: "₹4–10 LPA" },
              { stage: "Full Stack Mid-level (3 yrs)", range: "₹12–25 LPA" },
              { stage: "Freelance (international clients)", range: "$30–100/hr = ₹25–85 LPA" },
            ],
            exams: [
              {
                name: "No formal entrance exam — Skills + Portfolio required",
                icon: "🛠️", conducted_by: "Self / Bootcamps / Online platforms", mode: "Project-based portfolio", frequency: "Ongoing",
                syllabus: "HTML, CSS, JavaScript (frontend), React/Vue (framework), Node.js/Python (backend), SQL databases, Git, REST APIs, basic system design.",
                pattern: "No exam — companies hire based on: GitHub portfolio, coding test (HackerRank/LeetCode), technical interview. 6–12 months self-study can make you job-ready.",
                colleges: [
                  { name: "Masai School (bootcamp, income-share)", location: "Online", cutoff: "Aptitude test + interview" },
                  { name: "Newton School", location: "Online", cutoff: "Entrance test" },
                  { name: "NIIT / Aptech (traditional)", location: "Pan India", cutoff: "No entrance" },
                ],
                prep_tips: [
                  "Free resources: freeCodeCamp, The Odin Project, CS50 (Harvard free online) — as good as paid courses",
                  "Build projects: a personal website, a clone of a real app, a unique tool",
                  "LeetCode: solve 100+ problems before job applications",
                  "Deploy everything on GitHub — your GitHub is your resume",
                  "Networking: Twitter/X Tech community, LinkedIn, local developer meetups",
                ],
                links: [
                  { label: "freeCodeCamp (free)", url: "https://www.freecodecamp.org" },
                  { label: "The Odin Project (free)", url: "https://www.theodinproject.com" },
                  { label: "CS50 Harvard (free)", url: "https://cs50.harvard.edu" },
                  { label: "Masai School", url: "https://www.masaischool.com" },
                ],
              },
            ],
            roadmap: {
              years: "6–18 Month Coding Journey",
              years_plan: [
                { year: "Months 1–3: Foundation", focus: ["HTML + CSS + JavaScript basics (freeCodeCamp)", "Build 3 small frontend projects", "Learn Git and GitHub"] },
                { year: "Months 4–6: Framework + Backend", focus: ["Pick React (most in-demand frontend framework)", "Learn Node.js + Express + MongoDB or PostgreSQL", "Build a full-stack application from scratch"] },
                { year: "Months 7–12: Job-Ready", focus: ["LeetCode 80–100 problems (easy + medium)", "Build 2–3 portfolio projects with real-world complexity", "Start applying: AngelList, Instahyre, Naukri, LinkedIn", "Freelance simultaneously: Upwork, Fiverr, Toptal for income"] },
              ],
              key_tip: "The portfolio is EVERYTHING in self-taught coding. 3 well-built, deployed, real-world projects on GitHub beats a CS degree from a mediocre college for startup hiring.",
            },
            resources: [
              { label: "freeCodeCamp", url: "https://www.freecodecamp.org" },
              { label: "The Odin Project", url: "https://www.theodinproject.com" },
              { label: "LeetCode", url: "https://leetcode.com" },
              { label: "GitHub", url: "https://github.com" },
            ],
          },
        ],
      },
    ],
  },
];

