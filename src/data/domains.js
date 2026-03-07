export const DOMAINS = [

  // ══════════════════════════════════
  // 1. HOSPITALITY, TOURISM & CULINARY
  // ══════════════════════════════════
  {
    id: "hosp", colorKey: "hosp", icon: "🏨",
    label: "Hospitality, Tourism & Culinary Arts",
    tagline: "Hotel Management · Tourism · Culinary · Event Management",
    who_should_pick: "Enjoy meeting people, have a service mindset, love food/travel/events, good at managing situations under pressure, interested in luxury experiences or tourism industry.",
    who_should_skip: "Introverted, dislike shift work or physical presence-based jobs, want desk/remote careers.",
    stream_compat: "Any stream after Class 10. No specific stream requirement — arts, commerce, or science all work. PCM/PCB not needed.",
    categories: [
      {
        label: "Hotel Management",
        icon: "🏩",
        overview: "One of India's most globally-connected sectors. IHM graduates work at 5-star chains globally. India's hotel industry is ₹2.4 lakh crore, growing 18% annually.",
        paths: [
          {
            icon: "🏨", label: "B.Sc Hotel Management (IHM / NCHMCT)",
            degree: "B.Sc HM — 3 years (IHMs) or BHM — 4 years (private)", salary_range: "₹3–15 LPA India | ₹20–60 LPA abroad",
            who_fits: "Warm, people-oriented, love food and ambiance, enjoy operational work, have good English communication, want to potentially work globally.",
            who_avoids: "Introvert who dislikes customer-facing roles, cannot handle irregular shifts or physical workload.",
            subjects_needed: ["English (critical)", "General Science", "Any stream works"],
            traits: ["People-oriented", "Service-minded", "Adaptable", "Good communicator", "Energetic"],
            future: "India's tourism sector is targeting $250B by 2030. Boutique hotels, Airbnb-style luxury experiences, heritage tourism = new growth areas. International hotel chains expanding aggressively in tier-2 cities. Post-pandemic revenge travel = sustained boom.",
            salary: [
              { stage: "Management Trainee", range: "₹3–5 LPA" },
              { stage: "Hotel Manager (5–8 yrs)", range: "₹8–18 LPA" },
              { stage: "GM / International (10+ yrs)", range: "₹25–60 LPA" },
            ],
            exams: [
              {
                name: "NCHMCT JEE (National Council for Hotel Management Joint Entrance Exam)",
                icon: "🍽️", conducted_by: "NTA (on behalf of NCHMCT)", mode: "CBT", frequency: "Once/year (April–May)",
                syllabus: "Numerical Ability & Analytical Aptitude, Reasoning & Logical Deduction, General Knowledge & Current Affairs, English Language, Aptitude for Service Sector. No specific PCM needed.",
                pattern: "200 questions, 3 hrs. +1 for correct, -0.25 for wrong. 200 marks total. Conducted for admissions to 21 Central IHMs + 15 State IHMs + affiliated institutes.",
                colleges: [
                  { name: "IHM Mumbai (Dadar)", location: "Mumbai", cutoff: "NCHMCT rank < 500" },
                  { name: "IHM Delhi (Pusa)", location: "New Delhi", cutoff: "Rank < 600" },
                  { name: "IHM Chennai", location: "Chennai", cutoff: "Rank < 800" },
                  { name: "IHM Bangalore", location: "Bangalore", cutoff: "Rank < 900" },
                  { name: "IHM Kolkata", location: "Kolkata", cutoff: "Rank < 1000" },
                  { name: "IHM Aurangabad (Oberoi School)", location: "Aurangabad", cutoff: "Separate exam + interview" },
                ],
                prep_tips: [
                  "English and service aptitude are most important — focus on them",
                  "GK: tourism news, famous hotels, hospitality industry current events",
                  "IHM Aurangabad (run by Oberoi Group) is the most prestigious — 100% placement at Oberoi, Marriott, Hyatt",
                  "NCHMCT rank < 1000 generally opens Central IHMs",
                  "Service sector aptitude: practice situational judgment questions",
                ],
                links: [
                  { label: "NCHMCT JEE (NTA)", url: "https://nchmjee.nta.nic.in" },
                  { label: "NCHMCT Official", url: "https://www.nchm.nic.in" },
                  { label: "IHM Mumbai (Dadar)", url: "https://ihmctan.edu.in" },
                ],
              },
              {
                name: "IIHM eCHAT / Welcomgroup / WGSHA Entrance",
                icon: "🌟", conducted_by: "Private hotel schools", mode: "Online/Written + Interview", frequency: "Once/year",
                syllabus: "English, GK, Reasoning, Aptitude for hospitality",
                pattern: "Welcomgroup Graduate School of Hotel Administration (WGSHA, Manipal) is the best private HM school in India. ITC Hotels preference in placements.",
                colleges: [
                  { name: "WGSHA Manipal (ITC Hotel tie-up)", location: "Manipal", cutoff: "University entrance + interview" },
                  { name: "IIHM Kolkata (International)", location: "Multiple cities", cutoff: "eCHAT exam" },
                  { name: "Amity School of Hospitality", location: "Noida", cutoff: "University entrance" },
                ],
                prep_tips: ["WGSHA + ITC Welcomgroup brand = strong placement for luxury hotel sector"],
                links: [
                  { label: "WGSHA Manipal", url: "https://www.manipal.edu/wgsha.html" },
                  { label: "IIHM", url: "https://iihm.ac.in" },
                ],
              },
            ],
            roadmap: {
              years: "3–4 Years Hotel Management",
              years_plan: [
                { year: "Year 1", focus: ["Foundation: Food Production (cooking), F&B Service, Front Office, Housekeeping", "All 4 departments rotated — don't focus only on your favorite", "Learn 1 foreign language: French or German (huge advantage globally)", "Start: barista/sommelier/bartender certifications (even as a student)"] },
                { year: "Year 2", focus: ["Industrial Training (mandatory 22-week): try to get into 5-star properties", "Taj Hotels, Marriott, Oberoi, Hyatt industrial training = gold for resume", "Specialization interest: F&B / Rooms Division / Events / Revenue Management", "Learn Opera PMS (hotel software) + Excel/Yield Management tools"] },
                { year: "Year 3 (Final + Placement)", focus: ["Final semester project + campus placement", "IHM Mumbai/Delhi campus placement: Taj, Marriott, Hyatt, ITC, Oberoi recruit directly", "Consider international pathway: Glion (Switzerland), Les Roches — master's abroad post-IHM", "Revenue Management specialization = highest-paying hotel back-office role (₹12–25 LPA)"] },
              ],
              key_tip: "Industrial Training placement is the most important thing in hotel management. Getting into Oberoi / Taj for industrial training almost guarantees a placement offer. Aim aggressively for top-tier properties.",
            },
            resources: [
              { label: "NCHMCT JEE", url: "https://nchmjee.nta.nic.in" },
              { label: "NCHM Official", url: "https://www.nchm.nic.in" },
              { label: "Oberoi Centre of Learning", url: "https://www.oberoihotels.com/careers/ocld" },
            ],
          },
          {
            icon: "👨‍🍳", label: "Culinary Arts / Chef (Professional)",
            degree: "B.Sc Culinary Arts — 3–4 years OR Diploma 1–2 years", salary_range: "₹3–25 LPA India | International chefs: ₹40–1 Cr+",
            who_fits: "Passionate about food beyond just eating it — about creating, experimenting, understanding flavors. Creative, physically resilient (kitchen work is hard), loves feeding people.",
            who_avoids: "Casual food lover but not committed to long kitchen hours, heat, physical demands of professional cooking.",
            subjects_needed: ["Any stream", "Food interest (paramount)", "Basic Science (for molecular gastronomy)"],
            traits: ["Creative", "Physically resilient", "Detail-oriented", "Passionate about food", "Team player"],
            future: "India's F&B industry is ₹7.7 lakh crore. Cloud kitchens, specialty restaurants, food content creators, culinary tourism = explosive growth. Celebrity chef culture via YouTube/Instagram creates new revenue paths. International competition circuit (Bocuse d'Or, World Skills) = global recognition.",
            salary: [
              { stage: "Commis/Junior Chef (0–2 yrs)", range: "₹2.5–5 LPA" },
              { stage: "Sous Chef / Chef de Partie", range: "₹7–15 LPA" },
              { stage: "Executive Chef / Own Restaurant", range: "₹20–1 Cr+" },
            ],
            exams: [
              {
                name: "NCHMCT JEE (same exam, Culinary Arts track)",
                icon: "🍳", conducted_by: "NTA", mode: "CBT", frequency: "Once/year",
                syllabus: "Same as Hotel Management entrance",
                pattern: "Same NCHMCT JEE exam. IHMs offering culinary arts programs use the same rank list.",
                colleges: [
                  { name: "IHM Mumbai — Culinary Arts", location: "Mumbai", cutoff: "NCHMCT rank < 2000" },
                  { name: "IICA (Indian Institute of Culinary Arts)", location: "Various", cutoff: "Institution-level" },
                  { name: "Academy of Pastry Arts India", location: "Multiple cities", cutoff: "Portfolio + interview" },
                ],
                prep_tips: ["Culinary programs: portfolio of your cooking work can help in interviews", "Consider global culinary schools after IHM: Le Cordon Bleu (Paris/London), CIA (USA)"],
                links: [
                  { label: "NCHMCT JEE", url: "https://nchmjee.nta.nic.in" },
                  { label: "Le Cordon Bleu India enquiry", url: "https://www.cordonbleu.edu/home/en" },
                ],
              },
            ],
            roadmap: {
              years: "Culinary Career Path",
              years_plan: [
                { year: "Education (1–4 yrs)", focus: ["Master classical techniques: French cuisine fundamentals", "Specialize: Pastry / Indian regional / Asian / Continental", "Food photography + Instagram presence = modern chef's portfolio"] },
                { year: "Kitchen Career (Years 1–7)", focus: ["Start at the bottom: Commis 3, work up through all stations", "Work in different cuisine kitchens: one Indian, one Continental, one Asian", "Stage (apprentice) at Michelin-starred restaurants in Europe if possible"] },
                { year: "Senior Level", focus: ["Executive Chef: menu design, costing, team management", "Own restaurant or cloud kitchen venture", "Media presence: YouTube channel, cookbook, food consulting"] },
              ],
              key_tip: "The fastest modern culinary career path combines classic training + strong social media presence. Chef Ranveer Brar, Vikas Khanna — all have massive digital followings that amplified their careers.",
            },
            resources: [
              { label: "NCHMCT", url: "https://www.nchm.nic.in" },
              { label: "Le Cordon Bleu", url: "https://www.cordonbleu.edu" },
              { label: "World Skills Culinary India", url: "https://www.worldskillsindia.co.in" },
            ],
          },
        ],
      },
      {
        label: "Tourism & Event Management",
        icon: "✈️",
        paths: [
          {
            icon: "🌍", label: "B.Sc Tourism / Travel & Tourism Management",
            degree: "B.Sc Tourism — 3 years", salary_range: "₹3–12 LPA",
            who_fits: "Love travel and geography, interested in cultural exchange, want to work in tourism sector, enjoy planning and logistics.",
            who_avoids: "Want purely digital/remote careers, dislike travel logistics.",
            subjects_needed: ["Geography", "English", "Any stream"],
            traits: ["Wanderlust", "Organized", "People-oriented", "Cultural curiosity"],
            future: "India targets 100 million inbound tourists by 2030 (from 18M in 2023). MICE tourism (Meetings, Incentives, Conferences, Exhibitions) growing. Adventure tourism (Himalayan trekking, wildlife safaris) booming. G20 hosting supercharged India's global tourism profile.",
            salary: [
              { stage: "Travel Consultant", range: "₹3–6 LPA" },
              { stage: "Tour Operations Manager", range: "₹7–15 LPA" },
              { stage: "Director / Own Agency", range: "₹12–40 LPA" },
            ],
            exams: [
              {
                name: "CUET / IITTM Entrance",
                icon: "🗺️", conducted_by: "NTA (CUET) / IITTM (own exam)", mode: "CBT", frequency: "Once/year",
                syllabus: "English, GK, Tourism awareness, Reasoning",
                pattern: "IITTM (Indian Institute of Tourism and Travel Management) has its own entrance. CUET used for central university tourism programs.",
                colleges: [
                  { name: "IITTM Gwalior", location: "Gwalior", cutoff: "IITTM entrance rank < 500" },
                  { name: "Pondicherry University — Tourism", location: "Puducherry", cutoff: "CUET merit" },
                  { name: "IGNOU Tourism programs", location: "Distance/Online", cutoff: "Open admission" },
                ],
                prep_tips: ["IITTM is the best tourism institution in India for placement", "Tourism sector: learn foreign languages alongside degree"],
                links: [
                  { label: "IITTM Official", url: "https://www.iittm.ac.in" },
                  { label: "Ministry of Tourism", url: "https://tourism.gov.in" },
                ],
              },
            ],
            roadmap: {
              years: "3 Years Tourism + Career",
              years_plan: [
                { year: "Degree + Skills", focus: ["Learn 1–2 foreign languages: French, Spanish, German, Mandarin", "IATA Travel & Tourism certification (industry standard)", "Internship at tour operator (Cox & Kings, MakeMyTrip, Thomas Cook India)"] },
                { year: "Career Path", focus: ["Corporate travel management (for MNCs) = higher pay", "Adventure tourism operator = growing niche", "MICE specialist: corporate conference + events = highest paying tourism sub-sector"] },
              ],
              key_tip: "IATA certification (International Air Transport Association) is recognized worldwide for travel professionals — get it during graduation.",
            },
            resources: [
              { label: "IITTM", url: "https://www.iittm.ac.in" },
              { label: "IATA Training", url: "https://www.iata.org/en/training/" },
              { label: "India Tourism", url: "https://tourism.gov.in" },
            ],
          },
          {
            icon: "🎪", label: "Event Management",
            degree: "BEM / BMM Events — 3 years OR MBA Events", salary_range: "₹3–20 LPA",
            who_fits: "Love organizing things, energy from events and people, creative but also logistical thinker, enjoy high-pressure multi-tasking.",
            who_avoids: "Cannot handle stress and unpredictability, prefer routine structured work.",
            subjects_needed: ["Any stream", "Business Studies (helpful)"],
            traits: ["Multi-tasker", "Creative organizer", "Handles pressure well", "Networker"],
            future: "India's events industry is ₹10,000 crore+ growing 16% annually. IPL, weddings (India has 10 million weddings/year — each a massive event), corporate events, concerts, MICE = massive market. Virtual/hybrid events post-COVID created new permanent sub-sector.",
            salary: [
              { stage: "Event Coordinator", range: "₹3–6 LPA" },
              { stage: "Event Manager (5 yrs)", range: "₹8–20 LPA" },
              { stage: "Own Agency / Director", range: "₹15 LPA–Unlimited" },
            ],
            exams: [
              {
                name: "NIEM / Whistling Woods / University entrances",
                icon: "🎭", conducted_by: "Respective institutions", mode: "Written + Interview", frequency: "Once/year",
                syllabus: "English, GK, Creativity aptitude, Communication skills",
                pattern: "No standardized national exam. Whistling Woods International (Mumbai) is the most prestigious for media + events.",
                colleges: [
                  { name: "Whistling Woods International", location: "Mumbai", cutoff: "Entrance test + portfolio" },
                  { name: "NIEM (National Institute of Event Management)", location: "Mumbai/Delhi", cutoff: "Institute exam" },
                  { name: "Symbiosis — Event Management", location: "Pune", cutoff: "SET exam" },
                ],
                prep_tips: ["Portfolio of events organized (school events, fests) is key for admission", "Volunteer for every event during school — build experience early"],
                links: [
                  { label: "Whistling Woods", url: "https://www.whistlingwoods.net" },
                  { label: "NIEM", url: "https://www.niemindia.com" },
                ],
              },
            ],
            roadmap: {
              years: "Event Management Career",
              years_plan: [
                { year: "Degree (3 yrs)", focus: ["Event planning tools: Eventbrite, Cvent, basic project management", "Execute real events: college fests, organizing committees, charity events", "Network with vendors: caterers, AV companies, decorators"] },
                { year: "Career", focus: ["Start at event management company (Percept, E-Factor, Wizcraft)", "Specialize: weddings / corporate events / sports events / music festivals", "Own venture: wedding planning is the highest margin event sub-sector"] },
              ],
              key_tip: "Celebrity wedding planning is the most lucrative niche in event management — top planners like Shaadi Squad charge ₹50 lakh–₹5 crore per wedding.",
            },
            resources: [
              { label: "NIEM", url: "https://www.niemindia.com" },
              { label: "Eventbrite India", url: "https://www.eventbrite.in" },
            ],
          },
        ],
      },
    ],
  },

  // ══════════════════════════════════
  // 2. AVIATION & MARITIME
  // ══════════════════════════════════
  {
    id: "sports", colorKey: "sports", icon: "✈️",
    label: "Aviation, Maritime & Transport",
    tagline: "Pilot · Cabin Crew · Merchant Navy · Logistics",
    who_should_pick: "Love aviation, the sea, or travel. Want to see the world through your career. Strong in English and Physics. Physically fit.",
    who_should_skip: "Motion sickness, fear of heights or water, cannot spend extended time away from family.",
    stream_compat: "PCM required for Pilot / Marine Engineering. Any stream for Cabin Crew / Airport Management / Logistics.",
    categories: [
      {
        label: "Commercial Pilot",
        icon: "🛫",
        overview: "One of the most aspirational careers. India's aviation sector is the world's 3rd largest and growing — IndiGo, Air India, Akasa are on massive expansion.",
        paths: [
          {
            icon: "🧑‍✈️", label: "Commercial Pilot License (CPL) → Airline Transport Pilot",
            degree: "CPL — 18–24 months training (after Class 12 PCM)", salary_range: "₹15–50 LPA (junior first officer to captain)",
            who_fits: "Dream of flying since childhood, good at science (especially Physics), disciplined, calm under pressure, good spatial awareness, strong English.",
            who_avoids: "Motion sickness, poor eyesight (correctable), unable to pass medical requirements, fear of heights.",
            subjects_needed: ["Physics (Class 12 PCM — mandatory)", "Mathematics", "English"],
            traits: ["Disciplined", "Calm under pressure", "Spatial awareness", "Responsible", "Good communicator"],
            future: "India needs 9,000+ additional pilots by 2028 (DGCA estimate). IndiGo alone ordered 500 aircraft (Airbus A320 family). SpiceJet, Akasa, Air India Express expanding. Pilot shortage globally — Indian pilots welcomed in Gulf, Southeast Asia, Europe.",
            salary: [
              { stage: "Junior First Officer (fresh CPL)", range: "₹15–25 LPA" },
              { stage: "Captain (5,000+ hours)", range: "₹30–50 LPA" },
              { stage: "Senior Captain / Training Captain", range: "₹50–80 LPA" },
            ],
            exams: [
              {
                name: "DGCA Class 2 Medical + CPL Training",
                icon: "🛩️", conducted_by: "DGCA (Directorate General of Civil Aviation)", mode: "Medical + Written + Flight Tests", frequency: "Ongoing",
                syllabus: "CPL Written: Air Navigation, Meteorology, Air Regulations, Technical General (Airframes & Engines), Radio Telephony. All DGCA-prescribed subjects.",
                pattern: "Step 1: DGCA Class 2 Medical exam (eyesight, fitness). Step 2: Flying school (200+ hours minimum). Step 3: DGCA written exams (7 papers). Step 4: Skill Test (flight). Step 5: CPL issued. Step 6: Type Rating on specific aircraft (A320, B737) — airline-funded typically.",
                colleges: [
                  { name: "Indira Gandhi Rashtriya Uran Akademi (IGRUA)", location: "Rae Bareli, UP", cutoff: "Entrance exam + medical. Most affordable govt flying school." },
                  { name: "National Flying Training Institute (NFTI)", location: "Gondia, Maharashtra", cutoff: "Entrance + medical" },
                  { name: "Bombay Flying Club", location: "Mumbai", cutoff: "Merit + medical" },
                  { name: "CAE Oxford Aviation (international)", location: "Oxford, UK", cutoff: "Aptitude test + medical. Expensive but faster." },
                  { name: "Indigo Cadet Program / Air India Cadet", location: "Pan India", cutoff: "Airline-selected + airline funded" },
                ],
                prep_tips: [
                  "IGRUA is the best govt flying school — cheapest and most respected (₹40–50 lakh total vs ₹80–1.2 Cr private)",
                  "Get DGCA Class 2 Medical done FIRST before committing any money — vision and health requirements are strict",
                  "IndiGo Cadet Programme, Air India Flying Academy — apply for airline-sponsored cadetships (saves ₹40–60 lakh)",
                  "Physics Class 12: focus on mechanics, fluid dynamics, weather — directly relevant",
                  "Learn: aviation weather, navigation charts, radiotelephony from early on (YouTube DGCA prep channels)",
                  "Total cost: ₹40–1.2 Cr depending on school. ROI: recovered in 3–4 years of flying salary",
                ],
                links: [
                  { label: "DGCA India", url: "https://www.dgca.gov.in" },
                  { label: "IGRUA", url: "https://www.igrua.gov.in" },
                  { label: "NFTI Gondia", url: "https://www.nfti.in" },
                  { label: "IndiGo Cadet Program", url: "https://www.goindigo.in/information/cadet-pilot-programme.html" },
                ],
              },
            ],
            roadmap: {
              years: "Pilot Career Path",
              years_plan: [
                { year: "Class 11–12 PCM (prep phase)", focus: ["Physics and Maths are essential — score 70%+ in Class 12 for flying school eligibility", "Get DGCA Class 2 Medical check done early (before Class 12 boards)", "Join NCC Air Wing if available — gives 10% hours discount in some flying schools", "Study basic aviation: how planes fly, weather, navigation (free resources online)"] },
                { year: "Flying Training (18–24 months)", focus: ["Solo flight milestone — typically 15–20 hrs into training", "Complete 200+ hours: solo, cross-country, instrument, night flights", "Simultaneously study: DGCA written exams (7 papers across training period)", "DGCA written tip: buy DGCA paper sets, study Air Navigation deeply (most fail this)"] },
                { year: "CPL + Job Search", focus: ["CPL issued by DGCA post skill test", "Apply to all Indian airlines: IndiGo, Air India, SpiceJet, Akasa, Star Air, Blue Dart (cargo)", "Type Rating: A320 (most common) funded by airline typically — ₹20–25 lakh cost", "Join as First Officer (FO): co-pilot with senior captain, work toward 5,000 hours for command"] },
                { year: "Captain Upgrade (5–8 years into career)", focus: ["Command upgrade: minimum 5,000 hours total time + airline requirements", "Line Training as Captain: initially with Check Captain supervising", "Senior Captain: ₹50–80 LPA, training captains can earn ₹80–90 LPA at IndiGo/Air India"] },
              ],
              key_tip: "The single biggest cost-saver: apply for IndiGo/Air India cadet programs — they sponsor your training in exchange for a bond period. Saves ₹50–80 lakh. Apply to every cadet programme available before committing to self-funded flying school.",
            },
            resources: [
              { label: "DGCA Official", url: "https://www.dgca.gov.in" },
              { label: "IGRUA", url: "https://www.igrua.gov.in" },
              { label: "IndiGo Cadet Pilot", url: "https://www.goindigo.in/information/cadet-pilot-programme.html" },
              { label: "Air India Academy", url: "https://www.airindia.com" },
            ],
          },
          {
            icon: "👩‍✈️", label: "Airport Management / Ground Staff / Cabin Crew",
            degree: "BBA Aviation / Airport Management — 3 years OR short diploma", salary_range: "₹3–12 LPA",
            who_fits: "Love aviation environment without flight training cost, good at customer service, physically presentable, good English.",
            who_avoids: "Want to actually fly, dislike shift work.",
            subjects_needed: ["English (critical)", "Any stream"],
            traits: ["Well-groomed", "Calm", "Service-oriented", "Multi-lingual (advantage)"],
            future: "India has 148 airports (plan for 220+ by 2030). 200M+ air passengers/year. Every expansion = jobs in ground handling, airport operations, airline customer service.",
            salary: [
              { stage: "Ground Staff / Cabin Crew", range: "₹3–7 LPA + benefits" },
              { stage: "Airport Manager", range: "₹8–18 LPA" },
              { stage: "Aviation Operations Director", range: "₹20–40 LPA" },
            ],
            exams: [
              {
                name: "ATIAS / Frankfinn / University Aviation Entrances",
                icon: "🛄", conducted_by: "Private aviation academies / Universities", mode: "Written + Interview + GD", frequency: "Rolling",
                syllabus: "English, GK, personality assessment. Airlines directly recruit with their own tests.",
                pattern: "Frankfinn, Aptech Aviation — diploma programs (1 yr) prepare for cabin crew/ground staff. BBA Aviation from Amity/Symbiosis is 3-year degree.",
                colleges: [
                  { name: "Frankfinn Institute", location: "Pan India", cutoff: "Interview + personality test" },
                  { name: "Amity School of Aviation", location: "Noida", cutoff: "University entrance" },
                  { name: "Indira Gandhi Institute of Aeronautics", location: "Various", cutoff: "Written + interview" },
                ],
                prep_tips: ["Good English, grooming, and customer service skills > academic scores for cabin crew", "Airlines (IndiGo, Air India, Vistara) recruit directly — no specific institute needed"],
                links: [
                  { label: "AAI Careers", url: "https://www.aai.aero/en/careers" },
                  { label: "IndiGo Careers", url: "https://careers.goindigo.in" },
                ],
              },
            ],
            roadmap: {
              years: "Aviation Ground Career",
              years_plan: [
                { year: "Preparation", focus: ["Spoken English + communication skills — non-negotiable", "IATA Diploma in Airport Operations (online course, globally recognized)", "Physical fitness + grooming standards maintained"] },
                { year: "Career Progression", focus: ["Entry: Check-in agent / Ramp handling / Customer service", "Mid-level: Airport duty manager, airline operations coordinator", "Senior: Airport terminal director, airline operations director (AAI / private airports)"] },
              ],
              key_tip: "AAI (Airports Authority of India) has 4,000+ officers and conducts its own recruitment — stable government jobs with excellent perks for non-pilot aviation careers.",
            },
            resources: [
              { label: "AAI Recruitment", url: "https://www.aai.aero/en/careers" },
              { label: "IATA Courses", url: "https://www.iata.org/en/training" },
            ],
          },
        ],
      },
      {
        label: "Merchant Navy",
        icon: "⚓",
        overview: "Tax-free income, global travel, extraordinary pay. India is the world's largest supplier of seafarers after Philippines and China.",
        paths: [
          {
            icon: "🚢", label: "Merchant Navy — Marine Engineering / Nautical Science",
            degree: "B.Tech Marine Engineering — 4 years OR B.Sc Nautical Science — 3 years", salary_range: "₹8–60 LPA (tax-free at sea)",
            who_fits: "PCM student okay with spending 4–6 months at sea continuously, wants extraordinary income, okay with non-conventional lifestyle and delayed family life.",
            who_avoids: "Cannot handle long separations from family, prone to motion sickness, claustrophobic.",
            subjects_needed: ["Physics", "Mathematics", "Chemistry (for Marine Engg)"],
            traits: ["Adventurous", "Physically resilient", "Independent", "Disciplined", "Good under isolation"],
            future: "90% of global trade moves by sea — this will not change. Autonomous ships (reducing crew from 20 to 5) may reduce demand long-term, but current shortage means excellent pay for 15–20 years. India produces 9,000 officers annually, still short of demand.",
            salary: [
              { stage: "Junior Engineer / Officer (entry)", range: "₹8–15 LPA (tax-free)" },
              { stage: "Second Engineer / 2nd Officer", range: "₹20–35 LPA (tax-free)" },
              { stage: "Chief Engineer / Captain", range: "₹50–80 LPA (tax-free)" },
            ],
            exams: [
              {
                name: "IMU CET (Indian Maritime University Common Entrance Test)",
                icon: "⚓", conducted_by: "IMU (Indian Maritime University)", mode: "CBT", frequency: "Once/year",
                syllabus: "Physics, Chemistry, Mathematics (Class 11–12 PCM level). English. General Aptitude.",
                pattern: "200 questions, 3 hrs. +1 correct, -0.25 wrong. Used for B.Tech Marine Engineering, B.Sc Nautical Science, MBA Port & Shipping Mgmt admissions at IMU Chennai + 9 campuses.",
                colleges: [
                  { name: "IMU Chennai (Main Campus)", location: "Chennai", cutoff: "IMU CET rank < 2000" },
                  { name: "IMU Mumbai", location: "Mumbai", cutoff: "Rank < 3000" },
                  { name: "T.S. Chanakya (Mumbai) — Nautical", location: "Mumbai", cutoff: "Separate entrance" },
                  { name: "Tolani Maritime Institute", location: "Pune", cutoff: "IMU CET + institute cutoff" },
                  { name: "SAMASA / HIMT", location: "Chennai", cutoff: "IMU CET rank" },
                ],
                prep_tips: [
                  "JEE Main preparation directly covers IMU CET PCM syllabus",
                  "T.S. Chanakya (under MERI, Mumbai) is the most prestigious nautical science institution",
                  "Medical: Merchant Navy requires ENG 1 medical — strict eye and fitness standards",
                  "Sponsorship: Shipping companies (Essar, Maersk, Stolt-Nielsen) sponsor cadets — reduces cost significantly",
                  "Join a sponsored cadetship if possible: your training is paid by the company",
                ],
                links: [
                  { label: "IMU CET Official", url: "https://imu.edu.in/imucet" },
                  { label: "Indian Maritime University", url: "https://imu.edu.in" },
                  { label: "DG Shipping India", url: "https://dgshipping.gov.in" },
                ],
              },
            ],
            roadmap: {
              years: "4 Years B.Tech Marine + Career",
              years_plan: [
                { year: "B.Tech Year 1–2", focus: ["Naval architecture basics, thermodynamics, fluid mechanics", "Workshop training: welding, fitting, electrical — all mandatory", "Learn: STCW (Standards of Training, Certification, Watchkeeping) basic safety course"] },
                { year: "B.Tech Year 3–4 (Sea Phases)", focus: ["Mandatory sea time: 12 months on ship integrated into degree", "Cadet watch on bridge (Nautical) or engine room (Marine Engineering)", "Important certificates: EFA, FPFF, PST, PSSR, Medical First Aid — get them all"] },
                { year: "Post-Graduation (Certificate of Competency)", focus: ["MEO Class 4 exam (DGMS) — required for junior engineer rank", "2nd Mate exam (DGMS) for navigation officers", "Each COC (Certificate of Competency) upgrade means significant pay jump", "Chief Engineer / Master Mariner = highest certificates, ₹60–80 LPA"] },
              ],
              key_tip: "Tax-free income is the biggest advantage — a Chief Engineer earning $8,000/month at sea pays ZERO income tax in India. Effective CTC equivalent of ₹80–1 Cr for senior ranks.",
            },
            resources: [
              { label: "IMU CET", url: "https://imu.edu.in/imucet" },
              { label: "DG Shipping", url: "https://dgshipping.gov.in" },
              { label: "STCW Convention", url: "https://www.imo.org/en/OurWork/HumanElement/Pages/STCW-Conv.aspx" },
            ],
          },
        ],
      },
    ],
  },

  // ══════════════════════════════════
  // 3. SPORTS, FITNESS & PHYSICAL EDUCATION
  // ══════════════════════════════════
  {
    id: "teach", colorKey: "teach", icon: "🏃",
    label: "Sports, Physical Education & Fitness",
    tagline: "Professional Sports · Coaching · Sports Management · Fitness",
    who_should_pick: "Physically active, passionate about sports, want to make sports a career either as an athlete, coach, manager, or fitness professional.",
    who_should_skip: "Not physically active, prefer desk-based careers, cannot handle physical performance demands.",
    stream_compat: "Any stream. PCB students have advantage for Sports Science. Sports achievement matters more than stream.",
    categories: [
      {
        label: "Sports Science & Management",
        icon: "🏆",
        paths: [
          {
            icon: "⚽", label: "B.P.Ed / B.Sc Sports Science / Sports Management",
            degree: "B.P.Ed — 2 years (post graduation) OR B.Sc Sports Science — 3–4 years", salary_range: "₹3–20 LPA",
            who_fits: "Passionate about sport at professional level, interested in athlete development, sports coaching, sports business, or physical education.",
            who_avoids: "Only casual sports interest without professional commitment.",
            subjects_needed: ["Physical Education (Class 12)", "Biology (for sports science)", "Any stream"],
            traits: ["Physically active", "Competitive", "Motivating", "Analytical (for sports science)", "Leadership"],
            future: "India's sports ecosystem is transforming: 36 gold at Asian Games 2023, growing Olympic ambition. Sports franchise business (IPL, ISL, Pro Kabaddi) = massive management jobs. SAI (Sports Authority of India) expanding to 1000+ training centers. Sports tech (performance analytics, biomechanics) = emerging high-pay niche.",
            salary: [
              { stage: "Physical Education Teacher", range: "₹3–8 LPA" },
              { stage: "Sports Coach / Analyst", range: "₹6–20 LPA" },
              { stage: "Sports Franchise Manager / IPL", range: "₹15–50 LPA" },
            ],
            exams: [
              {
                name: "LNUPE / SAI Entrance / University Sports Entrances",
                icon: "🏅", conducted_by: "LNUPE (Gwalior) / State Universities", mode: "Written + Physical test + Sports trial", frequency: "Once/year",
                syllabus: "General Knowledge, Sports science basics, Anatomy & Physiology (basics), Sports rules and regulations. Physical fitness tests specific to the institution.",
                pattern: "Two components: Written exam (GK + Science + Sports GK) + Physical Performance Test (800m run, shot put, standing broad jump etc.). Sports achievement certificates give weightage.",
                colleges: [
                  { name: "LNUPE Gwalior (Lakshmibai National University of PE)", location: "Gwalior", cutoff: "Written + Physical test merit" },
                  { name: "Netaji Subhas National Institute of Sports (NSNIS)", location: "Patiala", cutoff: "Coaching courses — coaches only" },
                  { name: "YMCA College of Physical Education", location: "Chennai", cutoff: "State-level admission" },
                  { name: "Sri Ramachandra Institute — Sports Science", location: "Chennai", cutoff: "University entrance" },
                ],
                prep_tips: [
                  "LNUPE Gwalior is the national institute for sports education — most prestigious",
                  "NIS Patiala produces India's Olympic coaches — for coaching career, NIS certification is gold",
                  "Maintain a sports achievement portfolio: district/state/national medals strengthen admission",
                  "Get SAI (Sports Authority of India) register — opens pathways for government sports jobs",
                ],
                links: [
                  { label: "LNUPE Gwalior", url: "https://www.lnupe.ac.in" },
                  { label: "SAI (Sports Authority of India)", url: "https://sai.gov.in" },
                  { label: "NIS Patiala", url: "https://www.nsnis.org" },
                ],
              },
            ],
            roadmap: {
              years: "Sports Career Path",
              years_plan: [
                { year: "Class 11–12 + Sports Achievement", focus: ["Represent school/district/state in your sport — essential for admission and scholarships", "Apply to Khelo India (government sports scheme) — ₹50,000/year scholarship for talented athletes", "SAI Training Centres: apply for residential training under government coaches", "Physical Education as Class 12 subject strengthens admission + future PE teaching career"] },
                { year: "B.Sc / B.P.Ed", focus: ["Sports Science track: biomechanics, exercise physiology, sports nutrition", "Coaching track: NIS coaching certificate alongside degree", "Management track: sports analytics, franchise management, sports law"] },
                { year: "Career Paths", focus: ["Athlete: elite sport requires continuous performance + national team selection", "Coach: NIS diploma + NSNIS certificate = credentialed coach for national-level", "Sports Management: ISM (Indian School of Sports Management) or MBA in sports", "Fitness Industry: NSCA CSCS or ACE/ACSM certification (internationally recognized personal trainer certs)"] },
              ],
              key_tip: "Khelo India is the government's biggest sports investment — Khelo India scholarship athletes get ₹5 lakh/year support. Apply from Class 9–12 while your sports career is active.",
            },
            resources: [
              { label: "SAI Official", url: "https://sai.gov.in" },
              { label: "Khelo India", url: "https://kheloindia.gov.in" },
              { label: "LNUPE", url: "https://www.lnupe.ac.in" },
              { label: "NSCA (International Fitness)", url: "https://www.nsca.com" },
            ],
          },
        ],
      },
    ],
  },

  // ══════════════════════════════════
  // 4. TEACHING & EDUCATION
  // ══════════════════════════════════
  {
    id: "social", colorKey: "social", icon: "📚",
    label: "Teaching, Education & Social Work",
    tagline: "School Teaching · University · EdTech · Social Work · NGO",
    who_should_pick: "Passionate about a subject and want to share knowledge. Care about social impact. Patient, empathetic, good communicator. Want to make a difference in people's lives.",
    who_should_skip: "Want high salaries quickly or prefer corporate/industry careers.",
    stream_compat: "Any stream. Subject expertise matters — a science teacher needs PCM, a history teacher needs Humanities background.",
    categories: [
      {
        label: "School Teaching (B.Ed pathway)",
        icon: "🏫",
        overview: "India's NEP 2020 is transforming teaching from a low-prestige job to a respected profession with better pay, particularly in private international schools.",
        paths: [
          {
            icon: "👩‍🏫", label: "B.Ed → School Teacher / Principal",
            degree: "B.A./B.Sc/B.Com (3 yrs) + B.Ed (2 yrs) = 5 yrs total OR Integrated 4-yr B.Ed", salary_range: "₹3–20 LPA",
            who_fits: "Love a subject deeply AND love explaining it to others, naturally patient with young people, find satisfaction in others' success, good communicator.",
            who_avoids: "Find teaching children or teenagers draining, want high corporate salaries.",
            subjects_needed: ["Subject expertise in your chosen teaching area", "English (essential for school teaching)"],
            traits: ["Patient", "Empathetic", "Good communicator", "Subject-passionate", "Mentoring instinct"],
            future: "NEP 2020 is professionalizing teaching — 4-year integrated B.Ed from 2030 becomes mandatory. International schools in India (British, IB, American curriculum) pay ₹8–20 LPA. EdTech teaching (recorded content, live online) = new income stream. Government school teachers (after TET/CTET) get excellent stability.",
            salary: [
              { stage: "Govt Primary/Secondary Teacher", range: "₹3.5–8 LPA + DA" },
              { stage: "Private Intl School Teacher", range: "₹6–20 LPA" },
              { stage: "Principal / Head of Department", range: "₹12–30 LPA" },
            ],
            exams: [
              {
                name: "CTET (Central Teacher Eligibility Test)",
                icon: "📝", conducted_by: "NTA / CBSE", mode: "CBT", frequency: "Once–Twice/year",
                syllabus: "Paper 1 (Classes 1–5): Child Development & Pedagogy, Language 1 (Hindi/English), Language 2, Mathematics, Environmental Studies. Paper 2 (Classes 6–8): CDP, Language 1, Language 2, Maths/Science OR Social Studies.",
                pattern: "150 MCQs, 2.5 hrs, +1 each, no negative marking. 60% needed to pass (90/150). CTET pass is mandatory for Central Government schools (Kendriya Vidyalaya, NVS, Army schools etc.).",
                colleges: [
                  { name: "Kendriya Vidyalaya (KVS) recruitment", location: "Pan India", cutoff: "CTET qualified + KVS written + interview" },
                  { name: "Navodaya Vidyalaya (NVS)", location: "Pan India", cutoff: "CTET + NVS written" },
                  { name: "Army Public Schools", location: "Pan India", cutoff: "CTET + AWES selection" },
                ],
                prep_tips: [
                  "Child Development & Pedagogy (CDP) is 30 marks in BOTH papers — study thoroughly",
                  "NCERT books of your subject teaching area — read completely",
                  "Previous year CTET papers — questions repeat heavily",
                  "KVS (Kendriya Vidyalaya) jobs are among the best teaching jobs — stable, respected, transferable",
                ],
                links: [
                  { label: "CTET Official (CBSE)", url: "https://ctet.nic.in" },
                  { label: "KVS Recruitment", url: "https://kvsangathan.nic.in" },
                  { label: "NVS Recruitment", url: "https://navodaya.gov.in" },
                ],
              },
              {
                name: "State TET (Teacher Eligibility Tests)",
                icon: "📚", conducted_by: "State Education Boards", mode: "Written", frequency: "Once–Twice/year",
                syllabus: "Same broad areas as CTET — CDP, Language, Subject-specific knowledge",
                pattern: "State-specific: UPTET, MAHA-TET, HTET, TNTET, KTET, REET, etc. Pass = eligibility for state government school teaching jobs.",
                colleges: [
                  { name: "State Govt Schools (post TET)", location: "State-specific", cutoff: "State-specific TET qualifying marks" },
                ],
                prep_tips: ["Give both CTET and State TET — doubles your job options", "State TET qualifying gives state government school jobs which have pension + DA"],
                links: [
                  { label: "UPTET", url: "https://updeled.gov.in" },
                  { label: "MPTET", url: "https://peb.mp.gov.in" },
                ],
              },
            ],
            roadmap: {
              years: "B.A. + B.Ed + Teaching Career",
              years_plan: [
                { year: "Graduation (B.A./B.Sc/B.Com)", focus: ["Choose subject of interest: your teaching subject should be your graduation subject", "Score 50%+ in graduation (B.Ed eligibility requirement)", "Simultaneously: read about pedagogy, child psychology — head start for B.Ed"] },
                { year: "B.Ed (2 years)", focus: ["Teaching practice schools: take teaching internship seriously", "Learn: Bloom's Taxonomy, differentiated instruction, ICT in education", "Get comfortable with Google Classroom, Khan Academy — modern teaching tools"] },
                { year: "Post B.Ed: Exams + Career", focus: ["Appear for CTET + State TET simultaneously", "Apply for: KVS, NVS, Army schools (best Govt teaching jobs)", "International schools: Cambridge/IB curriculum training adds ₹4–8 LPA premium", "EdTech: Byju's, Unacademy, PW hire teacher-educators for content creation"] },
              ],
              key_tip: "IB (International Baccalaureate) and Cambridge IGCSE certified teachers earn ₹10–20 LPA at international schools in India. Cambridge International Teacher Certificate is worth getting — it's an online certification.",
            },
            resources: [
              { label: "CTET", url: "https://ctet.nic.in" },
              { label: "KVS", url: "https://kvsangathan.nic.in" },
              { label: "NEP 2020 (Govt)", url: "https://www.education.gov.in/nep/about-nep" },
              { label: "Cambridge Teacher Cert", url: "https://www.cambridgeinternational.org/teaching-and-learning/cambridge-professional-development" },
            ],
          },
          {
            icon: "🎓", label: "University Professor / Academic Researcher",
            degree: "Graduation (3 yrs) → Post-Graduation (2 yrs) → PhD (3–5 yrs)", salary_range: "₹8–35 LPA (7th Pay Commission scale)",
            who_fits: "Love your subject at a deep level, enjoy research and writing, want to contribute to knowledge creation, comfortable with a long academic journey.",
            who_avoids: "Want quick financial returns, not interested in research or writing papers.",
            subjects_needed: ["Deep subject expertise", "Research methodology", "Academic English writing"],
            traits: ["Intellectually curious", "Research-driven", "Patient", "Independent thinker", "Good writer"],
            future: "India has 1,000+ universities and is expanding higher education massively. NEP targets 50% Gross Enrollment Ratio by 2035 (currently ~28%). New IITs, IIMs, central universities opening. Research funding increasing. International collaborations growing.",
            salary: [
              { stage: "Assistant Professor (NET qualified)", range: "₹8–12 LPA (AGP 6000)" },
              { stage: "Associate Professor", range: "₹12–18 LPA" },
              { stage: "Professor", range: "₹18–35 LPA" },
            ],
            exams: [
              {
                name: "UGC NET (National Eligibility Test for Lectureship)",
                icon: "🏛️", conducted_by: "NTA (on behalf of UGC)", mode: "CBT", frequency: "Twice/year (June & December)",
                syllabus: "Paper 1 (all candidates): Teaching aptitude, Research methodology, Reading comprehension, Communication, ICT, Higher education, Environment, Reasoning. Paper 2: Subject-specific (100 subjects to choose from: History, English, Commerce, Economics, Psychology, Political Science, etc.)",
                pattern: "Paper 1: 50 qs, 100 marks. Paper 2: 100 qs, 200 marks. Total 300 marks, 3 hrs (combined). No negative marking. Qualifying = JRF (Junior Research Fellowship + lectureship) or just lectureship eligibility.",
                colleges: [
                  { name: "Central Universities (DU, JNU, BHU, AMU)", location: "Pan India", cutoff: "NET + University selection process" },
                  { name: "IIT / NIT — Humanities/Social Science depts", location: "Pan India", cutoff: "NET + PhD + interview" },
                  { name: "State Universities", location: "State-specific", cutoff: "NET + state-level selection" },
                ],
                prep_tips: [
                  "Paper 1 is same for all — study Teaching Aptitude and Research Methodology carefully",
                  "Paper 2: use standard textbooks of your subject + previous year papers (last 5 years)",
                  "JRF (Junior Research Fellowship) qualifier gets ₹31,000/month scholarship for PhD — apply for JRF",
                  "PhD from IIT/IISc/JNU + NET = best academic profile for professor jobs",
                ],
                links: [
                  { label: "UGC NET (NTA)", url: "https://ugcnet.nta.nic.in" },
                  { label: "UGC Official", url: "https://ugc.gov.in" },
                  { label: "JRF Fellowships", url: "https://ugc.gov.in/page/Junior-Research-Fellowship.aspx" },
                ],
              },
            ],
            roadmap: {
              years: "Academic Career (8–12 yrs total journey)",
              years_plan: [
                { year: "Graduation + Post-Graduation", focus: ["Score 55%+ in PG (NET eligibility requirement)", "Research projects and seminars — builds academic profile early", "GATE/CSIR NET/JEST for science subjects (separate from UGC NET)"] },
                { year: "PhD", focus: ["PhD admission: JRF scholarship + institute fellowships fund PhD", "Publish 2–3 research papers during PhD (mandatory for good placement)", "International conference presentations add prestige to academic CV", "Target: PhD from IIT/IISc/JNU — opens top university professor positions"] },
                { year: "Post-Doc + Professorship", focus: ["Post-doctoral fellowship: ₹45,000–60,000/month (SERB, DST, CSIR funded)", "Apply for Assistant Professor positions (NET + PhD required)", "Research grants: apply to DST, UGC, DBT — builds independent research profile", "International academic position (US, UK, Canada) possible with strong publication record"] },
              ],
              key_tip: "A PhD from IIT/IISc + 5 good research publications in indexed journals = a near-guaranteed professor position at a central university or top private university paying ₹18–35 LPA.",
            },
            resources: [
              { label: "UGC NET", url: "https://ugcnet.nta.nic.in" },
              { label: "CSIR Fellowship", url: "https://csirhrdg.res.in" },
              { label: "SERB India", url: "https://serb.gov.in" },
            ],
          },
        ],
      },
      {
        label: "Social Work & Development Sector",
        icon: "🤝",
        paths: [
          {
            icon: "🌱", label: "B.S.W. / M.S.W. (Social Work) → NGO / CSR / Development Sector",
            degree: "B.S.W. — 3 years → M.S.W. — 2 years", salary_range: "₹3–18 LPA (varies widely by organization)",
            who_fits: "Strong social conscience, want to work for marginalized communities, interested in policy, development, gender, child welfare, disability rights.",
            who_avoids: "Primarily money-motivated, cannot handle emotionally demanding field work.",
            subjects_needed: ["Sociology", "Psychology", "Political Science", "Any humanities stream"],
            traits: ["Empathetic", "Resilient", "Social awareness", "Communication skills", "Field-work ready"],
            future: "India's development sector employs 1.5 crore people in NGOs. CSR (Corporate Social Responsibility) is now mandatory for large corporates (₹25,000 crore+ CSR spending annually) — creating well-paid social sector professionals. UN agencies, World Bank, UNICEF, WHO India offices hire MSW professionals. International development careers possible.",
            salary: [
              { stage: "NGO Field Worker / Program Associate", range: "₹3–6 LPA" },
              { stage: "Program Manager / CSR Manager", range: "₹8–18 LPA" },
              { stage: "UN/UNICEF/World Bank consultant", range: "₹20–60 LPA" },
            ],
            exams: [
              {
                name: "TISS National Entrance Test (TISS NET)",
                icon: "🏛️", conducted_by: "TISS (Tata Institute of Social Sciences)", mode: "CBT + Personal Interview", frequency: "Once/year (January)",
                syllabus: "General Awareness (social issues, current events, development sector), English comprehension, Logical reasoning, Quantitative ability",
                pattern: "100 questions, 100 marks, 90 mins. Followed by Personal Interview + Writing Ability Test at campus. TISS Mumbai is the Harvard of social work globally.",
                colleges: [
                  { name: "TISS Mumbai (Main Campus)", location: "Mumbai", cutoff: "TISS NET ~70/100 + strong interview" },
                  { name: "TISS Hyderabad / Guwahati / Tuljapur", location: "Multiple", cutoff: "TISS NET merit" },
                ],
                prep_tips: [
                  "TISS is the most prestigious social sciences institution in India — TISS MSW = UN agencies, CSR jobs, World Bank",
                  "General Awareness: social policy, poverty, gender, SC/ST issues, rural development schemes",
                  "Interview: genuine passion for social causes is tested rigorously — fake motivation doesn't pass",
                  "Volunteer experience with NGOs before application = huge advantage",
                ],
                links: [
                  { label: "TISS NET Official", url: "https://www.tiss.edu/view/6/admissions/tiss-net-bat" },
                  { label: "TISS Mumbai", url: "https://www.tiss.edu" },
                ],
              },
            ],
            roadmap: {
              years: "Social Work Career",
              years_plan: [
                { year: "B.S.W. (3 years)", focus: ["Field placements are the core of BSW — choose organizations carefully", "Specialize interest: child welfare / women's rights / disability / urban poverty / mental health", "Volunteer with established NGOs: CRY, Save the Children, Pratham, Goonj"] },
                { year: "M.S.W. at TISS / Jamia / Nirmala (2 years)", focus: ["Specialize: Development Studies / HR Management / Community Organization / Psychiatric Social Work", "Field work placements: international NGOs (UNICEF, Oxfam, CARE India)", "Research: publish on social issues — needed for academic track or policy roles"] },
                { year: "Career Paths", focus: ["CSR: large MNCs (Tata, Infosys, HDFC) hire MSW professionals for CSR wings — ₹8–18 LPA", "International NGOs: UNICEF India, WHO India, UNDP — excellent pay + global exposure", "Government: MGNREGS, ICDS, social welfare dept — stability", "Academia: PhD after MSW → TISS/JNU faculty"] },
              ],
              key_tip: "TISS Mumbai MSW + placement at UNICEF/UNDP India = the most prestigious social work career path. TISS placement median is ₹8–12 LPA, with UNICEF/World Bank roles going to ₹25–50 LPA.",
            },
            resources: [
              { label: "TISS", url: "https://www.tiss.edu" },
              { label: "UNDP India Careers", url: "https://www.undp.org/india/jobs" },
              { label: "UNICEF India", url: "https://www.unicef.org/india/careers" },
              { label: "Development Aid Jobs", url: "https://www.devex.com/jobs" },
            ],
          },
        ],
      },
    ],
  },

  // ══════════════════════════════════
  // 5. EMERGING CAREERS (2025–2040)
  // ══════════════════════════════════
  {
    id: "emerge", colorKey: "emerge", icon: "🚀",
    label: "Emerging & Future Careers (2025–2040)",
    tagline: "AI/ML · Climate Tech · Esports · Blockchain · Space Tech · Mental Health Tech",
    who_should_pick: "Forward-thinking, self-learner, comfortable with uncertainty and change, interested in building the future rather than joining established systems.",
    who_should_skip: "Need guaranteed pathways and structured career ladders from Day 1.",
    stream_compat: "Varies by specific field — noted for each path. Many emerging fields welcome any stream with right skill set.",
    categories: [
      {
        label: "Artificial Intelligence & Data Science",
        icon: "🤖",
        overview: "The defining technology of the next 30 years. Every industry is being transformed by AI. India has the 2nd largest AI talent pool globally.",
        paths: [
          {
            icon: "🧠", label: "B.Tech AI/ML / Data Science",
            degree: "B.Tech AI-ML / Data Science — 4 years", salary_range: "₹8–60 LPA+ (most in-demand field globally)",
            who_fits: "Strong in Maths (linear algebra, statistics, calculus), loves data patterns, interested in building intelligent systems, curious about how machines learn.",
            who_avoids: "Find mathematics challenging and unstimulating, prefer practical hands-on engineering over computational research.",
            subjects_needed: ["Mathematics (linear algebra, statistics — critical)", "Physics", "Computer Science basics"],
            traits: ["Mathematical", "Analytically curious", "Pattern-seeker", "Research-minded", "Lifelong learner"],
            future: "The most transformative technology in human history is happening NOW. AI engineers are the highest-paid professionals globally. India's AI market will be $17B by 2027. Every company — from agriculture to healthcare — needs AI talent. Models like GPT, Gemini are creating entirely new job categories that didn't exist 5 years ago.",
            salary: [
              { stage: "AI/ML Fresher", range: "₹10–25 LPA" },
              { stage: "3–5 Year AI Engineer", range: "₹25–60 LPA" },
              { stage: "AI Research Scientist (top firms)", range: "₹60 LPA–₹2 Cr+" },
            ],
            exams: [
              {
                name: "JEE Main / JEE Advanced (AI/ML is a CSE specialization at top colleges)",
                icon: "🏆", conducted_by: "NTA / IITs", mode: "CBT", frequency: "Twice/year / Once/year",
                syllabus: "PCM Class 11–12 + beyond for JEE Advanced",
                pattern: "Same as JEE. New IITs (Hyderabad, Jodhpur, Mandi) have dedicated B.Tech AI departments. IIT Hyderabad pioneered AI B.Tech in India.",
                colleges: [
                  { name: "IIT Hyderabad — B.Tech AI", location: "Hyderabad", cutoff: "JEE Advanced AIR ~2000–5000" },
                  { name: "IIT Kharagpur — AI & Data Science", location: "Kharagpur", cutoff: "AIR ~3000–6000" },
                  { name: "IIT Ropar — AI", location: "Punjab", cutoff: "AIR ~5000–9000" },
                  { name: "IIIT Hyderabad — CSE with AI focus", location: "Hyderabad", cutoff: "~99 percentile JEE / separate exam" },
                  { name: "VIT AI & Robotics", location: "Vellore", cutoff: "VITEEE rank < 2000" },
                ],
                prep_tips: [
                  "B.Tech AI/ML at IITs is through JEE — standard JEE prep applies",
                  "Alongside JEE prep: start Python basics (free on Kaggle), learn about neural networks conceptually",
                  "IIIT Hyderabad has a separate exam (UGEE) with Math + Reasoning + English — consider applying",
                  "AI doesn't require a special degree: strong CS degree + self-learning = same outcome",
                ],
                links: [
                  { label: "IIT Hyderabad AI Dept", url: "https://cse.iith.ac.in/academics/btech-ai.html" },
                  { label: "IIIT Hyderabad UGEE", url: "https://ugadmissions.iiit.ac.in" },
                  { label: "Kaggle (free ML learning)", url: "https://www.kaggle.com/learn" },
                ],
              },
            ],
            roadmap: {
              years: "4 Years B.Tech AI/ML",
              years_plan: [
                { year: "Year 1 — Mathematics & Foundations", focus: ["Master: Linear Algebra (3Blue1Brown YouTube), Calculus, Probability & Statistics", "Python programming: NumPy, Pandas, Matplotlib — the AI toolkit", "Free courses: Fast.ai, Andrew Ng's Machine Learning Specialization (Coursera)", "Kaggle competitions: start with beginner competitions from Day 1"] },
                { year: "Year 2 — Core ML", focus: ["Machine Learning algorithms: regression, classification, clustering, decision trees, SVMs", "Deep Learning: Neural networks, CNNs, RNNs — PyTorch framework", "Computer Vision or NLP — choose your specialization", "Start: contribute to open-source AI projects on GitHub"] },
                { year: "Year 3 — Research / Applied AI", focus: ["Research paper reading habit: ArXiv.org — read 2 papers/week minimum", "Internship at AI company (Sarvam AI, Krutrim, Fractal Analytics, TCS Research, MSRI)", "Large Language Models (LLMs): understand transformer architecture, prompt engineering, fine-tuning", "Publish if possible: even a workshop paper at NeurIPS / ICML = elite credential"] },
                { year: "Year 4 — Industry Ready", focus: ["MLOps: deploying models to production (AWS SageMaker, Google Vertex AI)", "Target: FAANG ML roles (Google DeepMind, Microsoft AI, Meta AI, Amazon Science) for global pay", "India startups: dozens of AI startups paying ₹20–50 LPA for strong AI engineers", "Graduate studies: MS/PhD at CMU, Stanford, MIT, MIT Media Lab = premium outcome"] },
              ],
              key_tip: "Andrew Ng's Deep Learning Specialization on Coursera and Fast.ai courses are FREE or near-free and are used by Stanford students. Start them in Class 12 itself — you'll enter college 2 years ahead of peers.",
            },
            resources: [
              { label: "Kaggle Learn (free)", url: "https://www.kaggle.com/learn" },
              { label: "Fast.ai (free)", url: "https://www.fast.ai" },
              { label: "Andrew Ng Coursera", url: "https://www.coursera.org/specializations/deep-learning" },
              { label: "ArXiv AI papers", url: "https://arxiv.org/list/cs.AI/recent" },
              { label: "IIIT Hyderabad UGEE", url: "https://ugadmissions.iiit.ac.in" },
            ],
          },
        ],
      },
      {
        label: "Climate Tech & Sustainability",
        icon: "🌍",
        overview: "The $50 trillion global opportunity of the 21st century. India's renewable energy target: 500 GW by 2030. ESG compliance now mandatory for large Indian companies.",
        paths: [
          {
            icon: "☀️", label: "Climate Tech / Renewable Energy / Sustainability",
            degree: "B.Tech Energy / Environmental Engg OR B.Sc Environmental Science + Specialized PG", salary_range: "₹5–30 LPA",
            who_fits: "Deeply concerned about climate change, wants to work on real solutions, comfortable with interdisciplinary field (combines engineering + policy + economics).",
            who_avoids: "Only casual environmentalism without technical commitment.",
            subjects_needed: ["Physics (for energy engineering)", "Chemistry", "Mathematics", "Biology (for environmental science)"],
            traits: ["Mission-driven", "Systems thinker", "Interdisciplinary", "Long-term focused", "Resilient"],
            future: "India is investing $1 trillion in renewable energy by 2030. Solar, wind, green hydrogen, EV charging infrastructure, carbon markets = massive job creation. International: IRENA, UNEP, World Bank Green Climate Fund hire Indian climate professionals. Carbon credit market = entirely new profession.",
            salary: [
              { stage: "Junior Sustainability Analyst", range: "₹5–9 LPA" },
              { stage: "Climate/ESG Manager (5 yrs)", range: "₹12–25 LPA" },
              { stage: "Climate Finance / Carbon Market", range: "₹20–50 LPA" },
            ],
            exams: [
              {
                name: "JEE Main (for B.Tech Energy/Environmental)",
                icon: "⚡", conducted_by: "NTA", mode: "CBT", frequency: "Twice/year",
                syllabus: "Standard PCM",
                pattern: "Energy Engineering at IITs (Delhi, Bombay) requires JEE Advanced. Environmental Engineering at NITs requires ~90–94 percentile JEE Main.",
                colleges: [
                  { name: "IIT Delhi — Energy Studies (M.Tech)", location: "Delhi", cutoff: "GATE score (for PG)" },
                  { name: "IIT Bombay — Environmental Engineering", location: "Mumbai", cutoff: "JEE Advanced AIR ~5000–8000" },
                  { name: "NIT Calicut — Environmental Engineering", location: "Kerala", cutoff: "JEE Main ~93 percentile" },
                  { name: "SRM — Renewable Energy Engineering", location: "Chennai", cutoff: "SRMJEEE rank < 10,000" },
                ],
                prep_tips: [
                  "Climate tech is also accessible without engineering: TERI University (New Delhi) offers excellent Environmental Studies programs",
                  "TERI School of Advanced Studies + internship at TERI (The Energy & Resources Institute) = premium climate career",
                  "Certifications: LEED AP (green buildings), GRI sustainability reporting — industry credentials",
                ],
                links: [
                  { label: "TERI University", url: "https://www.teri.res.in" },
                  { label: "IRENA (International)", url: "https://www.irena.org/careers" },
                  { label: "Climate Jobs India", url: "https://www.climatebase.org" },
                  { label: "MNRE (Ministry of Renewable Energy)", url: "https://mnre.gov.in" },
                ],
              },
            ],
            roadmap: {
              years: "Climate Tech Career Path",
              years_plan: [
                { year: "Education", focus: ["Any STEM degree + Environmental specialization works", "IIT/NIT → join energy/environment research group", "Certifications: LEED AP (green building), CSRD (European sustainability), ISSB reporting standards"] },
                { year: "Career Building", focus: ["Internship at: TERI, MNRE, renewable energy firms (ReNew Power, Greenko, Adani Green)", "Carbon Market: understand carbon credits, voluntary carbon standards (Verra, Gold Standard)", "ESG Analyst roles at investment firms now mandatory — growing fast", "Policy track: join government think tanks, NITI Aayog, UNFCCC India delegation"] },
              ],
              key_tip: "Green Finance is the highest-paying climate career — ESG analysts at investment banks (Goldman Sachs, Macquarie) earn ₹20–50 LPA. Study finance + environment combination for maximum impact + pay.",
            },
            resources: [
              { label: "TERI", url: "https://www.teri.res.in" },
              { label: "MNRE", url: "https://mnre.gov.in" },
              { label: "Klimato (carbon market learning)", url: "https://www.klimato.co" },
            ],
          },
        ],
      },
      {
        label: "Actuarial Science",
        icon: "📊",
        overview: "One of the world's most intellectually rigorous and consistently highest-paid professions. Actuaries are the mathematicians of risk.",
        paths: [
          {
            icon: "🎲", label: "Actuarial Science",
            degree: "B.Sc Actuarial Science / Statistics + IAI Fellowship (India) or IFoA/SOA (global)", salary_range: "₹8–60 LPA+ (Fellow actuary)",
            who_fits: "Exceptional at Mathematics and Statistics, love probability and risk analysis, strong analytical mind, patient for a multi-year professional exam journey.",
            who_avoids: "Average in mathematics, prefer creative/people-facing careers, cannot commit to years of exam preparation.",
            subjects_needed: ["Mathematics (PCM essential, exceptional level)", "Statistics", "Economics"],
            traits: ["Highly mathematical", "Analytical", "Meticulous", "Long-term thinker", "Detail-obsessed"],
            future: "Insurance sector in India growing 15%+ annually. Only ~450 Fellows of IAI in India — massive shortage. IRDAI mandates actuaries for insurance companies. Global market: UK, USA, Singapore, UAE — actuaries are among the most universally hireable professionals. AI will create MORE actuarial need (new risk categories emerge).",
            salary: [
              { stage: "Student Actuary (2–3 exams cleared)", range: "₹8–15 LPA" },
              { stage: "Associate (5–7 exams)", range: "₹15–30 LPA" },
              { stage: "Fellow IAI / FIAA / FSA", range: "₹40–1 Cr+" },
            ],
            exams: [
              {
                name: "IAI (Institute of Actuaries of India) — CT/CM/CA Series",
                icon: "📈", conducted_by: "IAI (Institute of Actuaries of India)", mode: "Written", frequency: "Twice/year (April & October)",
                syllabus: "CM1 (Actuarial Mathematics — Core), CM2 (Financial Engineering), CB1 (Business Finance), CB2 (Business Economics), CS1 (Actuarial Statistics), CS2 (Risk Modelling), CA1 (Actuarial Risk Management), CA2 (Model Documentation), CA3 (Communications). 13 exams total for Fellowship.",
                pattern: "Each exam: 3 hrs written. Pass rates: 25–45% per exam. International mutual recognition: IAI ↔ IFoA (UK) ↔ SOA (USA) — pass some in India, complete abroad.",
                colleges: [
                  { name: "IACT (Institute of Actuarial & Financial Studies)", location: "Delhi/Mumbai", cutoff: "Open enrollment; exam performance matters" },
                  { name: "Amity University — B.Sc Actuarial Science", location: "Noida", cutoff: "University entrance" },
                  { name: "Christ University — Actuarial Science", location: "Bangalore", cutoff: "University entrance" },
                ],
                prep_tips: [
                  "Start CM1 (Core Mathematics) as soon as possible — it's the foundation exam",
                  "IFoA (UK) membership is internationally preferred over IAI — consider IFoA route for international career",
                  "Each cleared exam significantly increases your salary — 3 exams cleared = ₹10–12 LPA starting",
                  "Excel and R/Python are essential tools — learn them alongside exams",
                  "Join student actuarial societies: SCAS (Student Chapter of Actuarial Society) — networking critical",
                ],
                links: [
                  { label: "IAI India", url: "https://www.actuariesindia.org" },
                  { label: "IFoA (UK — preferred for global)", url: "https://www.actuaries.org.uk" },
                  { label: "SOA (USA)", url: "https://www.soa.org" },
                  { label: "IRDAI (Insurance regulator)", url: "https://www.irdai.gov.in" },
                ],
              },
            ],
            roadmap: {
              years: "Actuarial Fellowship (7–10 year journey)",
              years_plan: [
                { year: "B.Sc Maths/Statistics + Start Exams", focus: ["Start CM1 in Year 1 of graduation — don't wait", "Strong Maths grades in B.Sc build foundation", "Learn Excel, R, Python — actuarial tools", "Aim: 2–3 IAI exams cleared by graduation"] },
                { year: "Post-Graduation + Exams Continuing", focus: ["M.Sc Statistics or M.Sc Actuarial Science (optional but helpful)", "Target: 5–6 exams cleared = Associate Actuary status", "Work at insurance companies (LIC, ICICI Lombard, Max Life) as actuarial analyst"] },
                { year: "Fellowship (7–10 years total)", focus: ["Fellowship (13 exams total) = lifetime financial security", "CRO (Chief Risk Officer) or Chief Actuary roles at insurance companies", "Global roles: UK, USA, Singapore, Gulf — Fellow Actuaries hired globally"] },
              ],
              key_tip: "Actuarial science is one of the few fields where salary increases dramatically with each exam passed — 3 exams cleared = ₹10 LPA, 8 exams = ₹25 LPA, Fellow = ₹50–1 Cr. The exam journey IS the career progress.",
            },
            resources: [
              { label: "IAI India", url: "https://www.actuariesindia.org" },
              { label: "IFoA UK", url: "https://www.actuaries.org.uk" },
              { label: "Actuarial Outpost (forum)", url: "https://www.actuarialoutpost.com" },
            ],
          },
        ],
      },
      {
        label: "Foreign Languages & International Careers",
        icon: "🌐",
        overview: "India's multilingual advantage in a globalized world. Language professionals bridge cultures for government, MNCs, and international organizations.",
        paths: [
          {
            icon: "🗣️", label: "Foreign Languages (French / German / Spanish / Mandarin / Japanese / Arabic)",
            degree: "B.A. Foreign Language — 3 years OR Language certification alongside any degree", salary_range: "₹4–40 LPA (government translation premium)",
            who_fits: "Fascinated by foreign cultures, love learning languages quickly, interested in international relations, diplomacy, translation, or global business.",
            who_avoids: "Only practical/technical career interest, find language learning tedious.",
            subjects_needed: ["English (essential base)", "History", "Any stream"],
            traits: ["Linguistically gifted", "Culturally curious", "Patient learner", "Good memory", "Cross-cultural sensitivity"],
            future: "India's exports ($800B+ target by 2030) need language professionals. IFS (Indian Foreign Service) officers need 2 foreign languages. BPO/KPO: German, French, Spanish language professionals earn 40–60% premium. Japan/Germany actively hiring Indian engineers with language skills.",
            salary: [
              { stage: "Translator / Interpreter", range: "₹4–10 LPA" },
              { stage: "Corporate Language Specialist", range: "₹10–25 LPA" },
              { stage: "IFS / UN Interpreter", range: "₹20–50 LPA" },
            ],
            exams: [
              {
                name: "JNU Foreign Language Entrance / EFLU Hyderabad Entrance",
                icon: "🌍", conducted_by: "JNU / EFLU (English & Foreign Languages University)", mode: "Written + Language test", frequency: "Once/year",
                syllabus: "Language proficiency, comprehension, translation exercises. JNU Language School has programs in French, German, Spanish, Russian, Arabic, Chinese, Japanese, Persian, Portuguese.",
                pattern: "JNUEE (JNU Entrance Exam) for B.A. Foreign Language. Written + oral language test. JNU is India's premier institution for foreign languages.",
                colleges: [
                  { name: "JNU — School of Language, Literature and Culture Studies", location: "Delhi", cutoff: "JNUEE merit — highly competitive" },
                  { name: "EFLU Hyderabad", location: "Hyderabad", cutoff: "University entrance" },
                  { name: "Alliance Française / Goethe Institut / Instituto Cervantes", location: "Major cities", cutoff: "No entrance — open enrollment for language courses" },
                ],
                prep_tips: [
                  "Start a language from Class 9–10 itself — 4 years of learning = near-fluency",
                  "DELF/DALF (French), Goethe Zertifikat (German), DELE (Spanish), JLPT (Japanese), HSK (Chinese) are internationally recognized certifications",
                  "B2 level certification in German + technical degree = direct Germany job placement programs",
                  "German B2 + engineering degree = salary of ₹30–60 LPA equivalent in Germany",
                ],
                links: [
                  { label: "JNUEE (JNU)", url: "https://jnuee.jnu.ac.in" },
                  { label: "EFLU Hyderabad", url: "https://www.efluniversity.ac.in" },
                  { label: "Alliance Française India (French)", url: "https://www.alliancefrancaise.in" },
                  { label: "Goethe Institut India (German)", url: "https://www.goethe.de/ins/in/en/index.html" },
                  { label: "JLPT (Japanese)", url: "https://www.jlpt.jp/e" },
                  { label: "HSK (Chinese)", url: "https://www.chinesetest.cn/gosign.do" },
                ],
              },
            ],
            roadmap: {
              years: "Foreign Language Career Path",
              years_plan: [
                { year: "Language Foundation (Class 10 onwards)", focus: ["Choose 1 language: German or French (highest career demand in India)", "Alliance Française / Goethe Institut classes: 2 hrs/week alongside school", "Target B1 level by Class 12 — gives significant head start"] },
                { year: "Graduation with Language", focus: ["Option A: B.A. Foreign Language (JNU/EFLU) — language as primary career", "Option B: Any degree + language as additional qualification — e.g., B.Tech + German B2 = Germany job", "DELF B2 (French) or Goethe B2 (German) certification during graduation"] },
                { year: "Career Application", focus: ["Germany: 'Germany Job Seeker Visa' for Indian graduates with B2 German", "France: Franco-Indian companies: L'Oréal, Michelin, Renault hire French speakers", "Translation industry: technical translation (legal, medical, technical manuals) pays ₹15–30 LPA", "UN/diplomatic: UN Translator exam (highly competitive, excellent UN salary)"] },
              ],
              key_tip: "German language B2 + any engineering degree = fastest pathway to a Germany job. Germany has 2 million skilled worker shortage and India-Germany Mobility Agreement (2023) fast-tracks work visas. Salary in Germany: €35,000–65,000/year (₹35–65 LPA equivalent).",
            },
            resources: [
              { label: "Goethe Institut India", url: "https://www.goethe.de/ins/in/en" },
              { label: "Alliance Française India", url: "https://www.alliancefrancaise.in" },
              { label: "JNUEE", url: "https://jnuee.jnu.ac.in" },
              { label: "Germany Work Visa (DAAD)", url: "https://www.daad.de/en" },
            ],
          },
        ],
      },
      {
        label: "Esports & Gaming",
        icon: "🎮",
        overview: "India's newest recognized sport and growing industry. Esports was included in Asian Games 2022/2023. India's gaming market: $3.9B in 2024.",
        paths: [
          {
            icon: "🕹️", label: "Professional Esports / Game Design / Gaming Industry",
            degree: "B.Des Game Design / B.Tech (for game dev) / No degree for professional player", salary_range: "₹3–2 Cr+ (professional player)",
            who_fits: "Passionate about gaming at a deep level, either as competitive player OR game creator, interested in the business and technology of gaming.",
            who_avoids: "Casual gamer who doesn't have competitive drive or technical interest in game creation.",
            subjects_needed: ["Computer Science (for game dev)", "Design (for game art)", "Any stream for professional player"],
            traits: ["Competitive", "Strategic", "Disciplined", "Tech/creative oriented", "Community builder"],
            future: "India Esports market will reach $140M by 2027. BGMI, Free Fire, Valorant, CS2 growing prize pools. Asian Games 2023 Esports events included. Game development: India has 900+ game studios. Mobile gaming especially: India = world's largest mobile gaming market by downloads.",
            salary: [
              { stage: "Professional Player (national level)", range: "₹3–20 LPA (prize + salary)" },
              { stage: "Game Designer / Developer", range: "₹5–25 LPA" },
              { stage: "Esports Brand Manager / Tournament Organizer", range: "₹8–30 LPA" },
            ],
            exams: [
              {
                name: "MIT Institute of Design / Backstage Pass / UCEED (Game Design track)",
                icon: "🎯", conducted_by: "Various institutions", mode: "Portfolio + Interview + Written", frequency: "Once/year",
                syllabus: "Game design principles, visual art, programming basics (for technical track), game narrative, level design concepts",
                pattern: "Backstage Pass Institute of Gaming and Technology (Hyderabad) — India's first dedicated game design school. MIT ADT Pune has game design programs. UCEED (IIT Bombay) can lead to game design at IIT.",
                colleges: [
                  { name: "Backstage Pass — Game Design", location: "Hyderabad", cutoff: "Portfolio + aptitude test" },
                  { name: "MIT ADT — B.Sc Game Design", location: "Pune", cutoff: "University entrance" },
                  { name: "MAAC / Arena Animation — Game Art", location: "Pan India", cutoff: "Portfolio test" },
                  { name: "IIT Bombay B.Des (Game Design specialization possible)", location: "Mumbai", cutoff: "UCEED rank < 200" },
                ],
                prep_tips: [
                  "Portfolio of game mods, levels, or indie games you've made is more valuable than marks",
                  "Learn Unity or Unreal Engine (free) — start building small games now",
                  "For professional play: practice 8–12 hrs/day with structured improvement, not just casual play",
                  "Esports business/management track: combine gaming passion with MBA/BBA education",
                ],
                links: [
                  { label: "Backstage Pass Gaming", url: "https://www.backstagepass.co.in" },
                  { label: "Unity Learn (free)", url: "https://learn.unity.com" },
                  { label: "ESFI (Esports Federation of India)", url: "https://www.esportsfederation.in" },
                  { label: "IGDC (India Game Dev Conference)", url: "https://www.igdc.in" },
                ],
              },
            ],
            roadmap: {
              years: "Gaming Career Path",
              years_plan: [
                { year: "Skill Building", focus: ["For professional play: specialize in ONE game, track performance data, join amateur tournaments", "For game development: Unity + C# (programming) from free Unity Learn resources", "Build indie games: jam.io game jams, Ludum Dare — build and release something"] },
                { year: "Career Launch", focus: ["Professional player: join or form a team, participate in NODWIN, ESL India, BGMI tournaments", "Game developer: build portfolio, apply to Indian studios (Nazara, Hashstash, 99Games, nCore)", "YouTube/streaming: content creation around gaming = additional income stream while competing"] },
                { year: "Senior Career", focus: ["Professional player career typically peaks at 25 — plan transition early: coaching, casting, management", "Game designer → Lead Designer at studio", "Esports organization management: team management, tournament operations, brand partnerships"] },
              ],
              key_tip: "India's Esports Federation (ESFI) is now part of IOA and Asian Esports Federation — being a nationally recognized player opens sponsorship and official pathway to represent India at Asian Games.",
            },
            resources: [
              { label: "ESFI", url: "https://www.esportsfederation.in" },
              { label: "Unity Learn", url: "https://learn.unity.com" },
              { label: "Unreal Engine (free)", url: "https://www.unrealengine.com" },
              { label: "IGDC India", url: "https://www.igdc.in" },
            ],
          },
        ],
      },
    ],
  },

  // ══════════════════════════════════
  // 6. INTERNATIONAL & ABROAD OPTIONS
  // ══════════════════════════════════
  {
    id: "intl", colorKey: "intl", icon: "🌏",
    label: "Study Abroad & International Career Pathways",
    tagline: "USA · UK · Canada · Germany · Australia · Singapore",
    who_should_pick: "Open to living abroad, willing to invest in international education, want global exposure, comfortable adapting to new cultures.",
    who_should_skip: "Strong ties to India, uncomfortable with uncertainty abroad, financially not prepared for international education costs.",
    stream_compat: "All streams. Science + Engineering for STEM. Commerce for MBA abroad. Humanities for LLM/MA abroad.",
    categories: [
      {
        label: "Study Abroad Pathways",
        icon: "🎓",
        paths: [
          {
            icon: "🇺🇸", label: "USA — Undergraduate & MS (STEM Focus)",
            degree: "4-year Bachelor's or 2-year MS after Indian graduation", salary_range: "$70k–200k+ (USA) ≈ ₹58L–1.67 Cr",
            who_fits: "Top academic performer, financially backed or scholarship-eligible, aspires to cutting-edge research/tech, self-reliant.",
            who_avoids: "Need strong family support system, financial constraints, prefer India-based career.",
            subjects_needed: ["English (TOEFL/IELTS)", "Maths/Science for STEM", "SAT for UG admissions"],
            traits: ["Independent", "Academically driven", "Culturally adaptable", "Long-term planner"],
            future: "US degree + OPT (3-year STEM work authorization) = pathway to H1-B and Green Card. Silicon Valley, Wall Street, research universities — highest concentration of top-tier opportunity globally. Annual Indian student intake in USA: 350,000+ (largest international student group).",
            salary: [
              { stage: "MS STEM Entry (USA)", range: "$80,000–120,000/year" },
              { stage: "3–5 Years (Senior Engineer)", range: "$130,000–200,000/year" },
              { stage: "FAANG / Quant Finance", range: "$200,000–500,000+/year" },
            ],
            exams: [
              {
                name: "SAT (for US Undergraduate) / GRE (for MS) / GMAT (for MBA)",
                icon: "🇺🇸", conducted_by: "College Board (SAT) / ETS (GRE) / GMAC (GMAT)", mode: "CBT", frequency: "Multiple times/year",
                syllabus: "SAT: Evidence-Based Reading & Writing + Math (up to Class 12 level). GRE: Verbal Reasoning, Quantitative Reasoning (Class 12 math), Analytical Writing. GMAT: Verbal, Quant, Integrated Reasoning, Analytical Writing.",
                pattern: "SAT: 1600 max score. MIT/Stanford need 1550+. GRE: 340 max (170V+170Q). Top MS programs need 320+. TOEFL/IELTS mandatory for non-native English speakers.",
                colleges: [
                  { name: "MIT — Computer Science", location: "Cambridge, USA", cutoff: "SAT 1570+ / GRE 330+ for MS" },
                  { name: "Stanford University", location: "California, USA", cutoff: "SAT 1550+ / GRE 328+" },
                  { name: "Carnegie Mellon — CS/ML", location: "Pittsburgh, USA", cutoff: "GRE 325+" },
                  { name: "State Universities (UT Austin, UIUC, Purdue)", location: "Various, USA", cutoff: "GRE 315–325 for MS" },
                ],
                prep_tips: [
                  "GRE Quant for Indian students is the easiest section — Class 12 math is sufficient",
                  "Verbal (GRE) is the challenging part — build vocabulary from Class 11",
                  "For UG USA: SAT + strong extracurriculars + essays determine admission more than marks",
                  "Scholarships: apply to 15–20 universities; many offer full/partial tuition waivers for MS",
                  "Cost: MS in USA = $40,000–80,000/year fees. Education loan or scholarship planning from Class 11",
                ],
                links: [
                  { label: "SAT (College Board)", url: "https://satsuite.collegeboard.org" },
                  { label: "GRE (ETS)", url: "https://www.ets.org/gre" },
                  { label: "Common App (US UG)", url: "https://www.commonapp.org" },
                  { label: "TOEFL", url: "https://www.ets.org/toefl" },
                ],
              },
            ],
            roadmap: {
              years: "US Study Pathway",
              years_plan: [
                { year: "Class 11–12 (UG pathway)", focus: ["SAT prep: Khan Academy SAT (free, official)", "Strong Class 12 marks (>90% for top UG programs)", "Extracurriculars: research, olympiads, community service — US admissions are holistic", "Essays: 'Common App' essays — start writing in Class 12 (practice from June)"] },
                { year: "Indian degree + GRE (MS pathway)", focus: ["Complete B.Tech/B.Sc in India (cheaper)", "GRE in final year of graduation", "Research experience + publication strengthens MS application enormously", "Apply to 15–20 programs (safe/match/reach mix)"] },
                { year: "In USA", focus: ["OPT: 3-year STEM work authorization after graduation — start job search immediately", "H1-B sponsorship: many companies offer it — target large tech firms (Microsoft, Google, Amazon)", "Build US network: LinkedIn, alumni connections, professional meetups"] },
              ],
              key_tip: "Doing B.Tech in India + MS in USA is cost-optimal: 4 years cheap India education + 2 years premium US degree = best ROI. Total cost: ₹5–20 lakh (India) + ₹50–70 lakh (USA MS) vs ₹2 Cr+ for 4-year US UG.",
            },
            resources: [
              { label: "GRE ETS", url: "https://www.ets.org/gre" },
              { label: "Common App", url: "https://www.commonapp.org" },
              { label: "Khan Academy SAT Prep (Free)", url: "https://www.khanacademy.org/sat" },
              { label: "Yocket (India US guidance)", url: "https://yocket.com" },
            ],
          },
          {
            icon: "🇩🇪", label: "Germany — Engineering & STEM (Free Education)",
            degree: "B.Tech or M.Tech in Germany (most public universities FREE)", salary_range: "€30,000–65,000/year (₹30–65 LPA equivalent)",
            who_fits: "Engineering/science student, willing to learn German, wants excellent education nearly FREE, open to European career.",
            who_avoids: "Cannot commit to 1–2 years of German language learning, strongly want to stay in India.",
            subjects_needed: ["Mathematics (strong)", "German B2 level (mandatory for most programs)", "English B2 for some English-medium programs"],
            traits: ["Disciplined", "Systematic", "Language learner", "Independent", "Career-focused"],
            future: "Germany has 2 million skilled worker shortage — Indian engineers are actively recruited. EU Blue Card for non-EU graduates. Permanent residency possible after 21 months of work (for STEM). Germany's engineering sector (automotive: BMW, Mercedes, Bosch; manufacturing: Siemens, BASF) = world-class employers.",
            salary: [
              { stage: "Graduate Trainee (Germany)", range: "€30,000–45,000/year" },
              { stage: "Engineer (5 yrs)", range: "€50,000–70,000/year" },
              { stage: "Senior Engineer / Manager", range: "€70,000–120,000/year" },
            ],
            exams: [
              {
                name: "TestDaF / DSH (German Language) + APS (Academic Evaluation)",
                icon: "🇩🇪", conducted_by: "TestDaF Institut / Goethe Institut / German Embassy", mode: "Written + Oral", frequency: "Multiple times/year",
                syllabus: "German language at B2/C1 level. TestDaF tests Reading, Listening, Writing, Speaking in academic German.",
                pattern: "TestDaF: 4 modules, ~3.5 hrs. Score TDN 3–5 per module (TDN 4 = most universities minimum). APS (Academic Evaluation Center): verifies Indian graduation certificate — mandatory for university admission.",
                colleges: [
                  { name: "TU Munich (Technical University Munich)", location: "Munich", cutoff: "Good B.Tech CGPA 7.5+ + German/English B2+" },
                  { name: "RWTH Aachen (Engineering)", location: "Aachen", cutoff: "CGPA 7.0+ + German B2" },
                  { name: "TU Berlin", location: "Berlin", cutoff: "CGPA 7.0+ + German B2 or English B2 for English programs" },
                  { name: "Karlsruhe Institute of Technology (KIT)", location: "Karlsruhe", cutoff: "CGPA 7.5+" },
                ],
                prep_tips: [
                  "Start German at Goethe Institut: A1→A2→B1→B2 takes 18–24 months if regular",
                  "Germany has many English-medium Master's programs (search DAAD database) — no German needed",
                  "DAAD Scholarship: partial or full funding available for Indian students — apply annually",
                  "APS certificate: allow 4–6 months processing time — apply early",
                  "Blocked Account: €11,208 required in German blocked account for visa — plan savings",
                ],
                links: [
                  { label: "DAAD (German Academic Exchange)", url: "https://www.daad.de/en" },
                  { label: "Goethe Institut India (German learning)", url: "https://www.goethe.de/ins/in/en" },
                  { label: "Germany Universities DB (DAAD)", url: "https://www.daad.de/en/studying-in-germany/universities" },
                  { label: "TestDaF", url: "https://www.testdaf.de/en" },
                  { label: "APS India", url: "https://www.aps-india.de" },
                ],
              },
            ],
            roadmap: {
              years: "Germany Education & Career Path",
              years_plan: [
                { year: "Class 11 onwards (Language Start)", focus: ["Join Goethe Institut: A1 start from Class 11", "Target: B2 by end of Class 12 / first year of college", "Alternatively: choose English-medium MS in Germany (no German needed)"] },
                { year: "B.Tech in India + German Language", focus: ["Complete B.Tech with good CGPA (7.5+ preferred)", "Complete German B2 / TestDaF TDN 4 by Year 3", "APS certificate application: start in Year 4 of B.Tech", "DAAD scholarship application (February deadline usually)"] },
                { year: "Germany (2-year Masters)", focus: ["Many programs FREE (tuition: €0 at most public universities; only semester fee €250–350)", "Work 20 hrs/week allowed during studies", "German job market: very strong for engineering graduates", "EU Blue Card: easier to get than US H1-B; faster PR pathway"] },
              ],
              key_tip: "Germany is the best deal in global education: world-class engineering education (TU Munich is ranked higher than most US state schools) for nearly FREE. Total cost: ₹15–25 lakh for 2-year MS (living expenses only) vs ₹50–80 lakh for same in USA.",
            },
            resources: [
              { label: "DAAD Germany", url: "https://www.daad.de/en" },
              { label: "Study in Germany (official)", url: "https://www.studying-in-germany.org" },
              { label: "Goethe Institut", url: "https://www.goethe.de/ins/in/en" },
              { label: "Make it in Germany (work visa)", url: "https://www.make-it-in-germany.com/en" },
            ],
          },
        ],
      },
    ],
  },
];
