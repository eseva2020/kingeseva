import fs from 'node:fs/promises';
import crypto from 'node:crypto';

const updates = [
  {
    slug: 'tg-tet-january-2027',
    category: 'Exams',
    publishedAt: '2026-11-30',
    verifiedAt: '2026-11-30',
    lastDate: '2026-12-10T23:59:59+05:30',
    sourceUrls: ['https://tgtet.aptonline.in/Documents/TGTET-Janury-2027-Notificaiton.pdf'],
    title: {
      en: 'TG TET January 2027: Online Applications Open',
      te: 'తెలంగాణ టెట్ (TG TET) జనవరి 2027 దరఖాస్తులు ప్రారంభం'
    },
    summary: {
      en: 'School Education Department of Telangana invites online applications for TG TET January 2027 for Paper-I (Classes I to V) and Paper-II (Classes VI to VIII). Online applications close on 10 December 2026. Computer Based Tests (CBT) will be held from 03 to 15 January 2027 across Telangana.',
      te: 'తెలంగాణ పాఠశాల విద్యాశాఖ పేపర్-1 (1 నుండి 5 తరగతులు), పేపర్-2 (6 నుండి 8 తరగతులు) టీచర్ ఎలిజిబిలిటీ టెస్ట్ (TG TET Jan 2027) కోసం ఆన్‌లైన్ దరఖాస్తులను ఆహ్వానిస్తోంది. దరఖాస్తులకు చివరి తేదీ 10 డిసెంబర్ 2026. కంప్యూటర్ ఆధారిత పరీక్షలు (CBT) 2027 జనవరి 3 నుండి 15 వరకు రాష్ట్రవ్యాప్తంగా నిర్వహించబడతాయి.'
    },
    eligibility: {
      en: 'Paper-I: Intermediate with at least 50% marks and 2-year D.El.Ed / 4-year B.El.Ed (45% for SC/ST/BC/Differently Abled). Paper-II: Graduation with at least 50% marks and B.Ed / B.Ed Special Education (45% for SC/ST/BC/Differently Abled). Final year candidates can also apply.',
      te: 'పేపర్-1: కనీసం 50% మార్కులతో ఇంటర్మీడియట్ మరియు 2 ఏళ్ల D.El.Ed / 4 ఏళ్ల B.El.Ed (SC/ST/BC/దివ్యాంగులకు 45%). పేపర్-2: కనీసం 50% మార్కులతో డిగ్రీ మరియు B.Ed / స్పెషల్ B.Ed (SC/ST/BC/దివ్యాంగులకు 45%). చివరి సంవత్సరం చదువుతున్న వారు కూడా అర్హులే.'
    },
    documents: [
      { en: 'Class 10 (SSC) Memo / Date of Birth Certificate', te: '10వ తరగతి (SSC) మార్కుల మెమో / పుట్టిన తేదీ ధృవీకరణ పత్రం' },
      { en: 'Intermediate and Degree Consolidated Marks Memo & Provisional Certificate', te: 'ఇంటర్మీడియట్ మరియు డిగ్రీ మార్కుల మెమోలు & ప్రొవిజనల్ సర్టిఫికెట్' },
      { en: 'D.Ed / D.El.Ed / B.Ed Professional Course Memo / Final Year Hall Ticket', te: 'D.Ed / D.El.Ed / B.Ed ప్రొఫెషనల్ కోర్సు మెమో / ఫైనల్ ఇయర్ హాల్ టికెట్' },
      { en: 'Community / Caste Certificate (SC/ST/BC) and SADAREM Certificate if applicable', te: 'కుల ధృవీకరణ పత్రం (SC/ST/BC) మరియు వర్తించే వారికి సదరం (దివ్యాంగ) సర్టిఫికెట్' },
      { en: 'Recent Passport Size Photograph & Signature (Scanned for online upload)', te: 'ఇటీవలి పాస్‌పోర్ట్ సైజు ఫోటో మరియు సంతకం (ఆన్‌లైన్ అప్‌లోడ్ కోసం)' },
      { en: 'Aadhaar Card and Active Mobile Number linked with Aadhaar', te: 'ఆధార్ కార్డు మరియు ఆధార్‌తో లింక్ అయిన మొబైల్ నంబర్' }
    ],
    documentNote: {
      en: 'Online fee payment must be completed before filling the application form. Ensure photo and signature specifications match the official portal guidelines. KING e-Seva assists with fee payment, document scanning, and submission.',
      te: 'దరఖాస్తు ఫారమ్ నింపే ముందు ఆన్‌లైన్ ఫీజు చెల్లింపు పూర్తి చేయాలి. ఫోటో మరియు సంతకం పరిమాణం అధికారిక నిబంధనలకు అనుగుణంగా ఉండాలి. కింగ్ ఈ-సేవా కేంద్రంలో ఫీజు చెల్లింపు, డాక్యుమెంట్ స్కానింగ్ మరియు సబ్మిషన్ సహాయం లభిస్తుంది.'
    },
    isFeatured: true
  },
  {
    slug: 'bhel-engineer-supervisor-trainee-2026-27',
    category: 'Government Jobs',
    publishedAt: '2026-11-30',
    verifiedAt: '2026-11-30',
    lastDate: '2026-12-28T23:45:00+05:30',
    sourceUrls: ['https://www.bhel.com/careers-bhel'],
    title: {
      en: 'BHEL Recruitment 2026-27: 415 Engineer & Supervisor Trainee Posts',
      te: 'భారత్ హెవీ ఎలక్ట్రికల్స్ లిమిటెడ్ (BHEL): 415 ఇంజనీర్ & సూపర్ వైజర్ ట్రైనీ పోస్టులు'
    },
    summary: {
      en: 'Bharat Heavy Electricals Limited (Maharatna PSU) invites online applications for 200 Engineer/Executive Trainees and 215 Supervisor Trainees across Mechanical, Electrical, Civil, Electronics, HR, and Finance disciplines. Online registration closes on 28 December 2026 (11:45 PM). Computer Based Examination is scheduled for 27 January 2027.',
      te: 'కేంద్ర ప్రభుత్వ మహారత్న రంగ సంస్థ భారత్ హెవీ ఎలక్ట్రికల్స్ లిమిటెడ్ (BHEL) దేశవ్యాప్తంగా 200 ఇంజనీర్/ఎగ్జిక్యూటివ్ ట్రైనీ మరియు 215 సూపర్‌వైజర్ ట్రైనీ (మొత్తం 415) పోస్టుల భర్తీకి దరఖాస్తులను ఆహ్వానిస్తోంది. ఆన్‌లైన్ దరఖాస్తులకు చివరి తేదీ 28 డిసెంబర్ 2026 రాత్రి 11:45 గంటలు. కంప్యూటర్ ఆధారిత పరీక్ష (CBE) 27 జనవరి 2027న జరుగుతుంది.'
    },
    eligibility: {
      en: 'Engineer Trainee: Full-time Bachelor degree in Engineering/Technology (B.E./B.Tech) with minimum 65% marks (60% for SC/ST). Age limit: up to 27 years. Supervisor Trainee: Full-time Diploma in Engineering with minimum 65% marks (60% for SC/ST). Age limit: up to 27 years. Standard relaxations apply.',
      te: 'ఇంజనీర్ ట్రైనీ: సంబంధిత ఇంజనీరింగ్ విభాగంలో కనీసం 65% మార్కులతో B.E./B.Tech (SC/STలకు 60%). గరిష్ట వయోపరిమితి 27 ఏళ్లు (పీజీలకు 29). సూపర్‌వైజర్ ట్రైనీ: కనీసం 65% మార్కులతో డిప్లొమా (SC/STలకు 60%). వయోపరిమితి 27 ఏళ్లు. నిబంధనల ప్రకారం వయో సడలింపు వర్తిస్తుంది.'
    },
    documents: [
      { en: 'Class 10 (SSC) Certificate as proof of date of birth', te: 'పుట్టిన తేదీ ధృవీకరణ కోసం 10వ తరగతి (SSC) సర్టిఫికెట్' },
      { en: 'Consolidated Marks Memo & Degree / Diploma Provisional or Original Certificate', te: 'డిగ్రీ / డిప్లొమా మార్కుల మెమోలు మరియు ప్రొవిజనల్ లేదా ఒరిజినల్ సర్టిఫికెట్' },
      { en: 'Category / Caste Certificate (SC/ST/OBC-NCL/EWS) in prescribed format', te: 'కేంద్ర ప్రభుత్వ నిబంధనల ప్రకారం కుల / వర్గ ధృవీకరణ పత్రం (SC/ST/OBC-NCL/EWS)' },
      { en: 'Disability Certificate (PwBD) / Ex-Serviceman Certificate if applicable', te: 'వర్తించే వారికి దివ్యాంగ (PwBD) సర్టిఫికెట్ / మాజీ సైనికోద్యోగి పత్రం' },
      { en: 'Scanned Passport Size Photograph and Signature as per dimensions', te: 'నిర్దేశిత సైజులో స్కాన్ చేసిన పాస్‌పోర్ట్ సైజు ఫోటో మరియు సంతకం' },
      { en: 'Valid Photo Identity Proof (Aadhaar Card / PAN Card / Voter ID)', te: 'చెల్లుబాటు అయ్యే ఫోటో గుర్తింపు కార్డు (ఆధార్ కార్డు / పాన్ కార్డు / ఓటర్ ఐడీ)' }
    ],
    documentNote: {
      en: 'Candidates must verify that their aggregate degree percentage meets the minimum cutoff before applying. Application fee must be paid online. KING e-Seva assists with online form filling and photo resizing.',
      te: 'దరఖాస్తుదారులు వారి డిగ్రీ/డిప్లొమా సమగ్ర మార్కుల శాతం కటాఫ్ నిబంధనలకు తగినట్లుగా సరిచూసుకోవాలి. ఆన్‌లైన్ దరఖాస్తు మరియు డాక్యుమెంట్ అప్‌లోడ్ల కోసం కింగ్ ఈ-సేవను సంప్రదించండి.'
    },
    isFeatured: true
  },
  {
    slug: 'ecil-hyderabad-apprentice-recruitment-2026',
    category: 'Government Jobs',
    publishedAt: '2026-11-30',
    verifiedAt: '2026-11-30',
    lastDate: '2026-12-13T23:59:59+05:30',
    sourceUrls: ['https://www.ecil.co.in/jobs.html'],
    title: {
      en: 'ECIL Hyderabad Recruitment 2026: 242 Graduate & Diploma Apprentice Posts',
      te: 'ఈసీఐఎల్ హైదరాబాద్: 242 గ్రాడ్యుయేట్ & డిప్లొమా అప్రెంటిస్ ఖాళీలు'
    },
    summary: {
      en: 'Electronics Corporation of India Limited (ECIL), a Department of Atomic Energy Enterprise in Hyderabad, invites online applications for 242 Graduate Engineer and Technician (Diploma) Apprentice posts under the Apprentices Act. Monthly stipend ranges from 9,600 to 12,300 rupees. Last date to register online is 13 December 2026.',
      te: 'హైదరాబాద్‌లోని అణుశక్తి విభాగానికి చెందిన ప్రభుత్వ రంగ సంస్థ ఎలక్ట్రానిక్స్ కార్పొరేషన్ ఆఫ్ ఇండియా లిమిటెడ్ (ECIL) 242 గ్రాడ్యుయేట్ ఇంజనీర్ & టెక్నీషియన్ (డిప్లొమా) అప్రెంటిస్ పోస్టుల భర్తీకి దరఖాస్తులను ఆహ్వానిస్తోంది. నెలకు 9,600 నుండి 12,300 రూపాయల వరకు స్టైపెండ్ లభిస్తుంది. చివరి తేదీ 13 డిసెంబర్ 2026.'
    },
    eligibility: {
      en: 'Degree or Diploma in Engineering (ECE, EEE, Mechanical, CSE, Civil) from an AICTE recognized institution. Candidates must have registered on the NATS portal. Maximum age limit is 25 years with category relaxations.',
      te: 'గుర్తింపు పొందిన సంస్థ నుండి సంబంధిత బ్రాంచ్ (ECE, EEE, మెకానికల్, CSE, సివిల్) లో ఇంజనీరింగ్ డిగ్రీ (B.Tech) లేదా డిప్లొమా ఉత్తీర్ణులై ఉండాలి. కేంద్ర NATS పోర్టల్‌లో తప్పనిసరిగా రిజిస్టర్ అయి ఉండాలి. గరిష్ట వయస్సు 25 సంవత్సరాలు (నిబంధనల ప్రకారం సడలింపులు కలవు).'
    },
    documents: [
      { en: 'NATS Portal 16-Digit Enrollment Number / Profile Slip', te: 'NATS పోర్టల్ 16 అంకెల ఎన్‌రోల్‌మెంట్ నంబర్ / ప్రొఫైల్ స్లిప్' },
      { en: '10th Standard SSC Marks Memo as age proof', te: 'వయో ధృవీకరణ కోసం 10వ తరగతి (SSC) మార్కుల మెమో' },
      { en: 'Provisional Certificate & All Semester Marksheets of B.Tech / Diploma', te: 'B.Tech / డిప్లొమా ప్రొవిజనల్ సర్టిఫికెట్ మరియు అన్ని సెమిస్టర్ల మార్కుల మెమోలు' },
      { en: 'Caste / Community Certificate (SC/ST/OBC-NCL/EWS) if applicable', te: 'వర్తించే కుల ధృవీకరణ పత్రం (SC/ST/OBC/EWS)' },
      { en: 'Aadhaar Card copy and Bank Account details seeded with Aadhaar', te: 'ఆధార్ కార్డు కాపీ మరియు ఆధార్‌తో లింక్ అయిన బ్యాంక్ ఖాతా వివరాలు' },
      { en: 'Passport Size Photograph and Signature', te: 'పాస్‌పోర్ట్ సైజు ఫోటో మరియు సంతకం' }
    ],
    documentNote: {
      en: 'Registration on the official NATS portal is mandatory prior to submitting the ECIL online form. Candidates must not have undergone prior apprenticeship training. KING e-Seva assists with NATS enrollment and application processing.',
      te: 'ECIL ఫారమ్ నింపే ముందే NATS పోర్టల్‌లో రిజిస్ట్రేషన్ తప్పనిసరి. గతంలో అప్రెంటిస్ చేసిన వారు అర్హులు కారు. NATS రిజిస్ట్రేషన్ మరియు అప్లికేషన్ కోసం కింగ్ ఈ-సేవను సంప్రదించండి.'
    },
    isFeatured: true
  },
  {
    slug: 'nta-aissee-2027-sainik-school-admissions',
    category: 'Admissions',
    publishedAt: '2026-11-30',
    verifiedAt: '2026-11-30',
    lastDate: '2026-12-02T23:50:00+05:30',
    sourceUrls: ['https://exams.nta.nic.in/AISSEE/'],
    title: {
      en: 'AISSEE 2027: All India Sainik Schools Entrance Exam (Class 6 & 9)',
      te: 'సైనిక్ స్కూల్స్ (AISSEE 2027) 6వ & 9వ తరగతి ప్రవేశ పరీక్ష – చివరి 2 రోజులు'
    },
    summary: {
      en: 'National Testing Agency (NTA) is conducting the All India Sainik Schools Entrance Examination (AISSEE-2027) for admission to Class VI and Class IX in 33 existing Sainik Schools and 19 new approved Sainik Schools nationwide. Online application window closes on 02 December 2026 (11:50 PM). Written entrance examination will take place on 31 January 2027.',
      te: 'నేషనల్ టెస్టింగ్ ఏజెన్సీ (NTA) దేశవ్యాప్తంగా గల 33 సైనిక్ స్కూల్స్ మరియు 19 నూతన ఆమోదిత సైనిక్ స్కూల్స్‌లో (కోరుకొండ, కలికిరి సహా) 6వ మరియు 9వ తరగతుల్లో ప్రవేశాల కోసం AISSEE-2027 పరీక్షను నిర్వహిస్తోంది. ఆన్‌లైన్ దరఖాస్తుకు కేవలం 2 రోజులు మాత్రమే గడువు ఉంది (చివరి తేదీ: 02 డిసెంబర్ 2026 రాత్రి 11:50). రాత పరీక్ష 31 జనవరి 2027న జరుగుతుంది.'
    },
    eligibility: {
      en: 'Class VI: Candidate should be between 10 and 12 years of age as on 31 March 2027 (born between 01-04-2015 and 31-03-2017). Both boys and girls are eligible. Class IX: Candidate should be between 13 and 15 years of age as on 31 March 2027 and studying in Class VIII in a recognized school.',
      te: '6వ తరగతి: 31 మార్చి 2027 నాటికి 10 నుండి 12 సంవత్సరాల వయస్సు ఉండాలి (01-04-2015 నుండి 31-03-2017 మధ్య జన్మించిన బాలురు మరియు బాలికలు అర్హులు). 9వ తరగతి: 31 మార్చి 2027 నాటికి 13 నుండి 15 సంవత్సరాల వయస్సు ఉండాలి మరియు గుర్తింపు పొందిన పాఠశాలలో 8వ తరగతి చదువుతుండాలి.'
    },
    documents: [
      { en: 'Candidate Recent Passport Size Photograph', te: 'అభ్యర్థి ఇటీవలి పాస్‌పోర్ట్ సైజు ఫోటో' },
      { en: 'Candidate Signature and Left Hand Thumb Impression', te: 'అభ్యర్థి సంతకం మరియు ఎడమ చేతి బొటనవేలి ముద్ర' },
      { en: 'Official Date of Birth Certificate', te: 'అధికారిక పుట్టిన తేదీ ధృవీకరణ పత్రం' },
      { en: 'Domicile / Residence Certificate of Telangana State', te: 'తెలంగాణ రాష్ట్ర నివాస ధృవీకరణ పత్రం' },
      { en: 'Caste / Community Certificate (SC/ST/OBC-NCL) if applicable', te: 'వర్తించే కుల ధృవీకరణ పత్రం (SC/ST/OBC-NCL)' },
      { en: 'Defence Service Certificate if parent is serving in or retired from Armed Forces', te: 'తల్లిదండ్రులు రక్షణ రంగంలో పనిచేస్తున్నట్లయితే డిఫెన్స్ సర్వీస్ సర్టిఫికెట్' }
    ],
    documentNote: {
      en: 'Scanned files must adhere strictly to NTA resolution limits. Examination centres will be allocated based on district choices. KING e-Seva assists with online form submission, photo/thumb scanning, and payment.',
      te: 'NTA నిబంధనల ప్రకారం ఫోటో, బొటనవేలి ముద్ర, డాక్యుమెంట్స్ స్కాన్ చేసి అప్‌లోడ్ చేయాలి. త్వరగా దరఖాస్తు చేసుకోవడానికి కింగ్ ఈ-సేవా కేంద్రాన్ని సందర్శించండి.'
    },
    isFeatured: true
  },
  {
    slug: 'telangana-epass-post-matric-scholarships-2026-27',
    category: 'Scholarships',
    publishedAt: '2026-11-30',
    verifiedAt: '2026-11-30',
    lastDate: null,
    sourceUrls: ['https://telanganaepass.cgg.gov.in/'],
    title: {
      en: 'Telangana ePASS 2026-27: Fresh & Renewal Post-Matric Scholarships Open',
      te: 'తెలంగాణ ఈపాస్ (ePASS) 2026-27: పోస్ట్-మెట్రిక్ ఫ్రెష్ & రెన్యూవల్ స్కాలర్‌షిప్స్ ప్రారంభం'
    },
    summary: {
      en: 'Government of Telangana has opened the ePASS portal for Fresh Registrations and Renewals for Post-Matric Scholarships and Fee Reimbursement (RTF & MTF) for the Academic Year 2026-27. Eligible SC, ST, BC, EBC, Minority, and Differently Abled students pursuing Intermediate, ITI, Polytechnic, Degree, PG, and Professional courses can register now.',
      te: 'తెలంగాణ ప్రభుత్వం విద్యా సంవత్సరం 2026-27 కోసం పోస్ట్-మెట్రిక్ స్కాలర్‌షిప్‌లు మరియు ఫీజు రీయింబర్స్‌మెంట్ (RTF & MTF) ఫ్రెష్ రిజిస్ట్రేషన్లు మరియు రెన్యూవల్ ప్రక్రియను ePASS పోర్టల్‌లో ప్రారంభించింది. ఇంటర్, ఐటీఐ, పాలిటెక్నిక్, డిగ్రీ, పీజీ, ఇంజనీరింగ్ తదితర కోర్సులు చదువుతున్న SC, ST, BC, EBC, మైనారిటీ, దివ్యాంగ విద్యార్థులు దరఖాస్తు చేసుకోవచ్చు.'
    },
    eligibility: {
      en: 'Students enrolled in recognized post-matric colleges in Telangana with at least 75% attendance. Parental annual income limits: SC/ST up to 2.00 Lakh; BC, EBC, Minority up to 1.50 Lakh rural and 2.00 Lakh urban; Differently Abled up to 1.00 Lakh. Students must have Aadhaar seeded with an active bank account.',
      te: 'తెలంగాణలోని గుర్తింపు పొందిన కళాశాలల్లో ప్రవేశం పొందిన విద్యార్థులు అర్హులు. తల్లిదండ్రుల వార్షిక ఆదాయ పరిమితి: SC/STలకు 2.00 లక్షల లోపు; BC, EBC, మైనారిటీలకు గ్రామీణ ప్రాంతాల్లో 1.50 లక్షలు, పట్టణ ప్రాంతాల్లో 2.00 లక్షల లోపు; దివ్యాంగులకు 1.00 లక్ష లోపు. ఆధార్‌తో లింక్ అయిన బ్యాంక్ ఖాతా ఉండాలి.'
    },
    documents: [
      { en: 'SSC (Class 10) Hall Ticket Number and Year of Passing', te: '10వ తరగతి (SSC) హాల్ టికెట్ నంబర్ మరియు పాసైన సంవత్సరం' },
      { en: 'Student Aadhaar Card (Must be mobile-linked and NPCI bank-seeded)', te: 'విద్యార్థి ఆధార్ కార్డు (మొబైల్ మరియు బ్యాంక్ ఖాతాతో లింక్ అయి ఉండాలి)' },
      { en: 'Latest Integrated Community / Caste Certificate from MeeSeva', te: 'మీసేవ ద్వారా జారీ చేసిన లేటెస్ట్ కుల ధృవీకరణ పత్రం (Caste Certificate)' },
      { en: 'Latest Income Certificate issued by MeeSeva (Current Financial Year)', te: 'ఈ ఆర్థిక సంవత్సరానికి మీసేవ ద్వారా పొందిన ఆదాయ ధృవీకరణ పత్రం (Income Certificate)' },
      { en: 'Bonafide / Study Certificates for the previous 7 consecutive academic years', te: 'గత 7 విద్యా సంవత్సరాల బోనఫైడ్ / స్టడీ సర్టిఫికెట్లు' },
      { en: 'Current College Allotment Order and Admission Fee Receipt', te: 'ప్రస్తుత కళాశాల కౌన్సెలింగ్ అలాట్‌మెంట్ ఆర్డర్ మరియు ఫీజు రసీదు' },
      { en: 'Student Bank Passbook first page showing Account Number and IFSC', te: 'ఖాతా సంఖ్య, IFSC స్పష్టంగా కనిపించే బ్యాంక్ పాస్‌బుక్ మొదటి పేజీ' }
    ],
    documentNote: {
      en: 'Aadhaar-bank seeding (NPCI mapping) is strictly required for scholarship crediting. Renewal students must check previous academic year details before submitting. KING e-Seva assists with online registration, MeeSeva certificates, and document scanning.',
      te: 'స్కాలర్‌షిప్ మరియు రీయింబర్స్‌మెంట్ జమ కావడానికి బ్యాంక్ ఖాతాకు NPCI ఆధార్ సీడింగ్ తప్పనిసరి. ఫ్రెష్ మరియు రెన్యూవల్ విద్యార్థులు కింగ్ ఈ-సేవా కేంద్రంలో తమ ఈపాస్ దరఖాస్తును సులభంగా పూర్తి చేసుకోవచ్చు.'
    },
    isFeatured: true
  },
  {
    slug: 'asifabad-district-road-safety-coordinator-recruitment-2026',
    category: 'Government Jobs',
    publishedAt: '2026-11-30',
    verifiedAt: '2026-11-30',
    lastDate: '2026-12-01T17:00:00+05:30',
    sourceUrls: ['https://asifabad.telangana.gov.in/notice/district-road-safety-coordinator-contract-recruitment-2026/'],
    title: {
      en: 'KB Asifabad District: Road Safety Coordinator (40,000 per month)',
      te: 'కొమరం భీం ఆసిఫాబాద్: డిస్ట్రిక్ట్ రోడ్ సేఫ్టీ కోఆర్డినేటర్ పోస్టు – రేపే చివరి తేదీ'
    },
    summary: {
      en: 'District Collectorate & District Road Safety Committee, Kumuram Bheem Asifabad invites applications for the contract post of District Road Safety Coordinator on a consolidated monthly honorarium of 40,000 rupees. Last date to submit applications at the Collectorate is 01 December 2026 by 5:00 PM IST. Walk-in interview will be held on 03 December 2026 at 9:00 AM at IDOC Asifabad.',
      te: 'కొమరం భీం ఆసిఫాబాద్ జిల్లా కలెక్టరేట్ కార్యాలయం కాంట్రాక్ట్ ప్రాతిపదికన డిస్ట్రిక్ట్ రోడ్ సేఫ్టీ కోఆర్డినేటర్ పోస్టు భర్తీకి దరఖాస్తులను కోరుతోంది. గౌరవ వేతనం నెలకు 40,000 రూపాయలు. దరఖాస్తులు సమర్పించడానికి రేపే (01 డిసెంబర్ 2026 సాయంత్రం 5:00 గంటలు) చివరి తేదీ. ఇంటర్వ్యూ 03 డిసెంబర్ 2026న ఉదయం 9:00 గంటలకు IDOC ఆసిఫాబాద్‌లో జరుగుతుంది.'
    },
    eligibility: {
      en: 'B.E. or B.Tech degree in Civil Engineering or Mechanical Engineering from a recognized university. Age between 25 and 35 years as on notification date. Candidates with proficiency in MS Office and road infrastructure assessment preferred. Local district candidates given preference.',
      te: 'గుర్తింపు పొందిన యూనివర్సిటీ నుండి సివిల్ లేదా మెకానికల్ ఇంజనీరింగ్‌లో B.E./B.Tech పూర్తి చేసి ఉండాలి. వయస్సు 25 నుండి 35 సంవత్సరాల మధ్య ఉండాలి. కంప్యూటర్, ఎంఎస్ ఆఫీస్ పరిజ్ఞానం ఉన్న స్థానిక అభ్యర్థులకు ప్రాధాన్యత ఉంటుంది.'
    },
    documents: [
      { en: 'Duly completed application form with passport size photograph attached', te: 'పాస్‌పోర్ట్ సైజు ఫోటోతో పూర్తి చేసిన దరఖాస్తు ఫారమ్' },
      { en: 'SSC (10th) Board Certificate for date of birth verification', te: 'పుట్టిన తేదీ ధృవీకరణ కోసం 10వ తరగతి (SSC) సర్టిఫికెట్' },
      { en: 'B.E. / B.Tech Civil or Mechanical Engineering Marks Memo and Degree Certificate', te: 'B.E. / B.Tech సివిల్ లేదా మెకానికల్ ఇంజనీరింగ్ మార్కుల మెమోలు మరియు డిగ్రీ సర్టిఫికెట్' },
      { en: 'Local Candidature / Study Certificates (Classes 4 to 10)', te: 'స్థానికత ధృవీకరణ కోసం 4 నుండి 10వ తరగతి స్టడీ సర్టిఫికెట్లు' },
      { en: 'Aadhaar Card copy and Detailed Resume / Curriculum Vitae', te: 'ఆధార్ కార్డు జిరాక్స్ కాపీ మరియు సమగ్ర బయోడేటా / రెజ్యూమె' }
    ],
    documentNote: {
      en: 'Application must be submitted physically or by post at the Collectorate / DTO office before 5:00 PM on 01 December. Selected candidates must attend the direct interview on 03 December with all original credentials.',
      te: 'దరఖాస్తులను నిర్దేశిత ఫారమ్‌లో పూర్తి చేసి 01 డిసెంబర్ సాయంత్రం 5 గంటల్లోపు కలెక్టరేట్‌లో స్వయంగా సమర్పించాలి. 03 డిసెంబర్ నాడు అసలు పత్రాలతో ఇంటర్వ్యూకి హాజరు కావాలి.'
    },
    isFeatured: false
  },
  {
    slug: 'depwd-hyderabad-83-backlog-posts-pwbd-2026',
    category: 'Government Jobs',
    publishedAt: '2026-11-30',
    verifiedAt: '2026-11-30',
    lastDate: '2026-12-02T17:00:00+05:30',
    sourceUrls: ['https://hyderabad.telangana.gov.in/notice_category/recruitment/'],
    title: {
      en: 'DEPwD Hyderabad: 83 Backlog Vacancies for Persons with Disabilities',
      te: 'దివ్యాంగుల సాధికారత శాఖ, హైదరాబాద్: 83 బ్యాక్‌లాగ్ ప్రభుత్వ ఉద్యోగాలు – 2 రోజులే గడువు'
    },
    summary: {
      en: 'Department for Empowerment of Persons with Disabilities, Hyderabad District Collectorate is recruiting for 83 backlog Group-C and Group-D posts reserved exclusively for Persons with Benchmark Disabilities (VH, HH, OH). The extended application submission window closes on 02 December 2026 by 5:00 PM IST.',
      te: 'హైదరాబాద్ జిల్లా కలెక్టరేట్ దివ్యాంగులు, సీనియర్ సిటిజన్లు మరియు ట్రాన్స్‌జెండర్ల సాధికారత శాఖ పరిధిలో దివ్యాంగులకు (అంధులు, బధిరులు, శారీరక వైకల్యం ఉన్నవారు) కేటాయించిన 83 బ్యాక్‌లాగ్ ఉద్యోగాల భర్తీకి దరఖాస్తులను స్వీకరిస్తోంది. పొడిగించిన దరఖాస్తు గడువు 02 డిసెంబర్ 2026 సాయంత్రం 5:00 గంటలకు ముగుస్తుంది.'
    },
    eligibility: {
      en: 'Eligible local PwBD candidates of Hyderabad district with minimum 40% permanent disability certified by SADAREM or UDID card. Qualification ranges from Class 7 pass / Class 10 (SSC) pass to Intermediate / Degree depending on cadre. Age: 18 to 44 years (up to 54 years for PwBD).',
      te: 'కనీసం 40% శాశ్వత వైకల్యం ఉన్న సదరం (SADAREM) లేదా UDID సర్టిఫికెట్ కలిగిన హైదరాబాద్ స్థానిక దివ్యాంగులు అర్హులు. అర్హతలు: అటెండర్, వాచ్‌మన్ పోస్టులకు 7వ తరగతి / 10వ తరగతి పాస్; జూనియర్ అసిస్టెంట్, టైపిస్ట్ పోస్టులకు ఇంటర్మీడియట్ / డిగ్రీ మరియు టైప్‌రైటింగ్ ఉత్తీర్ణత. వయస్సు 18 నుండి 54 సంవత్సరాల వరకు.'
    },
    documents: [
      { en: 'Valid SADAREM Disability Certificate / UDID Smart Card with 40%+ disability', te: 'కనీసం 40% వైకల్యం తెలిపే సదరం (SADAREM) సర్టిఫికెట్ లేదా UDID స్మార్ట్ కార్డ్' },
      { en: 'Educational qualification certificates (Class 7 / Class 10 SSC memo / Inter / Degree)', te: 'విద్యార్హత ధృవీకరణ పత్రాలు (7వ తరగతి / 10వ తరగతి మార్కుల మెమో / ఇంటర్ / డిగ్రీ)' },
      { en: 'Local Candidature Study Certificates from Class 4 to 10 in Hyderabad district', te: 'హైదరాబాద్ జిల్లా పరిధిలో 4 నుండి 10వ తరగతి వరకు చదివిన స్టడీ సర్టిఫికెట్లు' },
      { en: 'Integrated Community / Caste Certificate (SC/ST/BC)', te: 'మీసేవ ద్వారా జారీ చేసిన కుల ధృవీకరణ పత్రం (SC/ST/BC)' },
      { en: 'Aadhaar Card copy and 3 recent passport photographs', te: 'ఆధార్ కార్డు జిరాక్స్ కాపీ మరియు 3 ఇటీవలి పాస్‌పోర్ట్ సైజు ఫోటోలు' }
    ],
    documentNote: {
      en: 'Applications must be prepared in the prescribed physical format with attested copies of all certificates and submitted to the District Welfare Officer / Collectorate Hyderabad by hand or post before 02 December 5:00 PM.',
      te: 'అన్ని సర్టిఫికెట్ల గెజిటెడ్ అటెస్టేషన్ కాపీలతో కూడిన పూర్తి దరఖాస్తును 02 డిసెంబర్ సాయంత్రం 5:00 గంటల్లోపు హైదరాబాద్ కలెక్టరేట్‌లోని జిల్లా సంక్షేమాధికారి కార్యాలయంలో సమర్పించాలి.'
    },
    isFeatured: false
  },
  {
    slug: 'tgpsc-departmental-tests-paper-code-162-cpt-hall-tickets-2026',
    category: 'Hall Tickets',
    publishedAt: '2026-11-30',
    verifiedAt: '2026-11-30',
    lastDate: '2026-12-09T17:00:00+05:30',
    sourceUrls: ['https://websitenew.tgpsc.gov.in/'],
    title: {
      en: 'TGPSC Departmental Tests: Paper Code 162 (CPT) Hall Tickets from 02 Dec',
      te: 'టీజీపీఎస్సీ (TGPSC) డిపార్ట్‌మెంటల్ టెస్ట్స్: పేపర్ కోడ్ 162 (CPT) హాల్ టికెట్లు'
    },
    summary: {
      en: 'Telangana Public Service Commission (TGPSC) has announced that the Departmental Tests November 2026 Session (Notification No. 04/2026) for Paper Code 162 (CPT - Computer Proficiency & Office Automation) will be conducted on 09 December 2026 across HMDA jurisdiction centres. Hall Tickets can be downloaded from 02 December 2026 (5:00 PM).',
      te: 'తెలంగాణ పబ్లిక్ సర్వీస్ కమిషన్ (TGPSC) నోటిఫికేషన్ నెం. 04/2026 డిపార్ట్‌మెంటల్ టెస్ట్స్ నవంబర్ 2026 సెషన్ పేపర్ కోడ్ 162 (కంప్యూటర్ ప్రొఫిషియన్సీ టెస్ట్ - CPT) పరీక్షను 09 డిసెంబర్ 2026న HMDA పరిధిలోని కేంద్రాల్లో నిర్వహించనుంది. అర్హులైన ఉద్యోగులు తమ హాల్ టికెట్లను 02 డిసెంబర్ 2026 సాయంత్రం 5:00 గంటల నుండి డౌన్‌లోడ్ చేసుకోవచ్చు.'
    },
    eligibility: {
      en: 'In-service Telangana Government employees and departmental candidates who previously submitted their online application for Paper Code 162 under TGPSC Departmental Tests Notification 04/2026.',
      te: 'TGPSC నోటిఫికేషన్ 04/2026 కింద పేపర్ కోడ్ 162 (ఆఫీస్ ఆటోమేషన్ & CPT) కోసం ఇప్పటికే దరఖాస్తు చేసుకున్న తెలంగాణ ప్రభుత్వ ఉద్యోగులు.'
    },
    documents: [
      { en: 'TGPSC Reference ID / OTR User ID and Date of Birth', te: 'TGPSC రిఫరెన్స్ ఐడీ / OTR యూజర్ ఐడీ మరియు పుట్టిన తేదీ' },
      { en: 'Official Downloaded Hall Ticket with clear photograph and signature', te: 'ఫోటో, సంతకం స్పష్టంగా ఉండేలా డౌన్‌లోడ్ చేసుకున్న హాల్ టికెట్ ప్రింట్' },
      { en: 'Departmental Employee Identity Card / Government Photo ID Proof', te: 'శాఖా ఉద్యోగి గుర్తింపు కార్డు / ప్రభుత్వం జారీ చేసిన ఫోటో గుర్తింపు కార్డు' }
    ],
    documentNote: {
      en: 'Candidates must verify their allotted exam centre, reporting session, and guidelines on the hall ticket. Bring the printed hall ticket along with original departmental ID. KING e-Seva assists in instant hall ticket retrieval and printing.',
      te: 'హాల్ టికెట్‌పై కేటాయించిన పరీక్షా కేంద్రం మరియు సమయాన్ని పరిశీలించండి. ఒరిజినల్ ఎంప్లాయ్ ఐడీతో పాటు హాల్ టికెట్ వెంట తీసుకెళ్లాలి. హాల్ టికెట్ డౌన్‌లోడ్ మరియు కలర్ ప్రింట్ల కోసం కింగ్ ఈ-సేవను సంప్రదించండి.'
    },
    isFeatured: false
  },
  {
    slug: 'telangana-state-universities-526-assistant-professor-recruitment-2026',
    category: 'Government Jobs',
    publishedAt: '2026-11-30',
    verifiedAt: '2026-11-30',
    lastDate: '2026-12-22T23:59:59+05:30',
    sourceUrls: ['https://collegaterecruitment.telangana.gov.in/'],
    title: {
      en: 'Telangana State Universities: 526 Assistant Professor Recruitment',
      te: 'తెలంగాణ వర్సిటీల్లో 526 అసిస్టెంట్ ప్రొఫెసర్ పోస్టులు – నోటిఫికేషన్ విడుదల'
    },
    summary: {
      en: 'Higher Education Department of Telangana is releasing the official recruitment notification on 01 December 2026 for 526 Assistant Professor posts (429 Regular + 97 Backlog) across 10 State Universities including Osmania, Kakatiya, Telangana, and JNTUH. Online application window commences on 02 December 2026 and closes on 22 December 2026.',
      te: 'తెలంగాణలోని 10 విశ్వవిద్యాలయాల్లో (ఉస్మానియా, కాకతీయ, తెలంగాణ, జేఎన్‌టీయూహెచ్ తదితర వర్సిటీలు) 526 అసిస్టెంట్ ప్రొఫెసర్ (429 రెగ్యులర్ + 97 బ్యాక్‌లాగ్) పోస్టుల భర్తీకి 01 డిసెంబర్ 2026న అధికారిక నోటిఫికేషన్ విడుదలవుతోంది. ఆన్‌లైన్ దరఖాస్తులు 02 డిసెంబర్ 2026 నుండి ప్రారంభమై 22 డిసెంబర్ 2026 వరకు కొనసాగుతాయి.'
    },
    eligibility: {
      en: 'Master degree with at least 55% marks (50% for SC/ST/BC/Differently Abled) in relevant subject. Candidates must have cleared UGC-NET / CSIR-NET / SLET / TS-SET or have been awarded a Ph.D. degree in compliance with UGC regulations.',
      te: 'సంబంధిత సబ్జెక్టులో కనీసం 55% మార్కులతో పీజీ (మాస్టర్స్ డిగ్రీ) ఉత్తీర్ణులై ఉండాలి (SC/ST/BC/దివ్యాంగులకు 50%). దీంతో పాటు UGC-NET / CSIR-NET / TS-SET అర్హత లేదా UGC నిబంధనల ప్రకారం Ph.D డిగ్రీ పొంది ఉండాలి.'
    },
    documents: [
      { en: '10th Standard SSC Marks Memo as proof of age', te: 'వయో ధృవీకరణ కోసం 10వ తరగతి (SSC) మార్కుల మెమో' },
      { en: 'Post Graduation (PG) Degree Certificate and Consolidated Marks Memos', te: 'పీజీ (మాస్టర్స్ డిగ్రీ) కాన్వొకేషన్ సర్టిఫికెట్ మరియు మార్కుల మెమోలు' },
      { en: 'UGC-NET / CSIR-NET / TS-SET Certificate or Ph.D. Degree Notification', te: 'UGC-NET / CSIR-NET / TS-SET సర్టిఫికెట్ లేదా Ph.D డిగ్రీ నోటిఫికేషన్' },
      { en: 'Research Publications and API score summary sheets', te: 'పరిశోధనా ప్రచురణలు మరియు API స్కోర్ ప్రతులు' },
      { en: 'Community / Caste Certificate (SC/ST/BC/EWS) if applicable', te: 'వర్తించే కుల / వర్గ ధృవీకరణ పత్రం (SC/ST/BC/EWS)' },
      { en: 'Aadhaar Card copy and Teaching / Research Experience Certificates', te: 'ఆధార్ కార్డు కాపీ మరియు టీచింగ్ / రీసెర్చ్ అనుభవ పత్రాలు' }
    ],
    documentNote: {
      en: 'Subject-wise and university-wise vacancy rosters will be accessible in the common recruitment portal. Ensure all publication indices and experience proofs are indexed before applying. KING e-Seva assists with online profile creation and document archiving.',
      te: 'యూనివర్సిటీల వారీగా, సబ్జెక్టుల వారీగా రోస్టర్ వివరాలు పోర్టల్‌లో అందుబాటులో ఉంటాయి. పీజీ, నెట్, పీహెచ్‌డీ సర్టిఫికెట్లను క్రమపద్ధతిలో సిద్ధం చేసుకుని కింగ్ ఈ-సేవ ద్వారా ఆన్‌లైన్‌లో దరఖాస్తు చేసుకోవచ్చు.'
    },
    isFeatured: true
  },
  {
    slug: 'iaf-afcat-01-2027-commissioned-officer-recruitment',
    category: 'Government Jobs',
    publishedAt: '2026-11-30',
    verifiedAt: '2026-11-30',
    lastDate: '2026-12-11T23:59:59+05:30',
    sourceUrls: ['https://afcat.cdac.in/AFCAT/'],
    title: {
      en: 'Indian Air Force AFCAT 01/2027: 284 Commissioned Officer Posts',
      te: 'భారత వైమానిక దళం (IAF): AFCAT 01/2027 ద్వారా 284 కమిషన్డ్ ఆఫీసర్ పోస్టులు'
    },
    summary: {
      en: 'Indian Air Force (IAF) invites online applications from eligible Indian citizens (men and women) for grant of Short Service Commission (SSC) in Flying Branch and Ground Duty (Technical & Non-Technical) Branches for courses commencing January 2028. Total vacancies: 284 posts. Online registration closes on 11 December 2026. Online CBT exam date is 31 January 2027.',
      te: 'భారత వైమానిక దళం (IAF) ఫ్లయింగ్ బ్రాంచ్ మరియు గ్రౌండ్ డ్యూటీ (టెక్నికల్, నాన్-టెక్నికల్) విభాగాల్లో 284 కమిషన్డ్ ఆఫీసర్ పోస్టుల భర్తీకి AFCAT 01/2027 నోటిఫికేషన్ విడుదల చేసింది. ఆన్‌లైన్ దరఖాస్తులకు చివరి తేదీ 11 డిసెంబర్ 2026. ఆన్‌లైన్ పరీక్ష 31 జనవరి 2027న నిర్వహించబడుతుంది.'
    },
    eligibility: {
      en: 'Flying Branch: Age 20 to 24 years. Minimum 50% in Maths and Physics at 10+2 and graduate with minimum 60% or B.E./B.Tech with 60%. Ground Duty: Age 20 to 26 years. Graduate degree or B.E./B.Tech/PG with minimum 60% marks as per stream specifications.',
      te: 'ఫ్లయింగ్ బ్రాంచ్: వయస్సు 20 నుండి 24 సంవత్సరాలు (ఇంటర్‌లో మ్యాథ్స్, ఫిజిక్స్ లో 50% మార్కులు మరియు ఏదైనా డిగ్రీ లేదా B.Tech లో 60% మార్కులు). గ్రౌండ్ డ్యూటీ: వయస్సు 20 నుండి 26 సంవత్సరాలు (సంబంధిత విభాగంలో డిగ్రీ / B.Tech / PG లో కనీసం 60% మార్కులు). అవివాహితులైన పురుషులు, స్త్రీలు అర్హులు.'
    },
    documents: [
      { en: 'Matriculation (10th) Certificate / Marksheet as proof of Date of Birth', te: 'పుట్టిన తేదీ ధృవీకరణ కోసం 10వ తరగతి మార్కుల మెమో' },
      { en: 'Intermediate / 10+2 Marks Sheet showing Mathematics and Physics scores', te: 'గణితం మరియు భౌతికశాస్త్ర మార్కులతో కూడిన ఇంటర్మీడియట్ మార్కుల జాబితా' },
      { en: 'Graduation / Post Graduation Provisional Certificate and Consolidated Marks Memo', te: 'డిగ్రీ / బీటెక్ / పీజీ ప్రొవిజనల్ సర్టిఫికెట్ మరియు మార్కుల మెమోలు' },
      { en: 'Aadhaar Card as primary photo identification', te: 'ప్రాథమిక ఫోటో గుర్తింపు కార్డుగా ఆధార్ కార్డు' },
      { en: 'Recent Passport Size Colour Photograph, Signature, and Left Thumb Impression', te: 'ఇటీవలి కలర్ పాస్‌పోర్ట్ ఫోటో, సంతకం మరియు ఎడమ చేతి బొటనవేలి ముద్ర' }
    ],
    documentNote: {
      en: 'Ensure signature and photo adhere to official pixel and DPI specifications. Application fee of 550 rupees must be paid online. KING e-Seva assists candidates with AFCAT registration and slot booking.',
      te: 'ఫోటో, సంతకం మరియు వేలిముద్ర స్పష్టమైన నాణ్యతతో ఉండాలి. ఆన్‌లైన్ పరీక్ష ఫీజు 550 రూపాయలు చెల్లించాలి. AFCAT రిజిస్ట్రేషన్ కోసం కింగ్ ఈ-సేవా కేంద్రాన్ని సంప్రదించండి.'
    },
    isFeatured: true
  },
  {
    slug: 'uoh-phd-admissions-january-2027-session',
    category: 'Admissions',
    publishedAt: '2026-11-30',
    verifiedAt: '2026-11-30',
    lastDate: '2026-12-01T23:59:59+05:30',
    sourceUrls: ['https://uohyd.ac.in/admissions/'],
    title: {
      en: 'University of Hyderabad (UoH): Ph.D. Admissions January 2027 Session',
      te: 'హైదరాబాద్ సెంట్రల్ యూనివర్సిటీ (UoH): పీహెచ్‌డీ ప్రవేశాలు – రేపే చివరి తేదీ'
    },
    summary: {
      en: 'University of Hyderabad (an Institution of Eminence) invites online applications for admission into Ph.D. programmes for the January 2027 session across Sciences, Engineering, Humanities, and Social Sciences. The last date to submit online applications is 01 December 2026.',
      te: 'హైదరాబాద్ కేంద్రీయ విశ్వవిద్యాలయం (UoH) జనవరి 2027 సెషన్‌కు వివిధ విభాగాల్లో (సైన్స్, ఇంజనీరింగ్, హ్యుమానిటీస్, సోషల్ సైన్సెస్) పీహెచ్‌డీ కోర్సుల్లో ప్రవేశాల కోసం దరఖాస్తులను ఆహ్వానిస్తోంది. ఆన్‌లైన్‌లో దరఖాస్తు చేసుకోవడానికి రేపే (01 డిసెంబర్ 2026) చివరి తేదీ.'
    },
    eligibility: {
      en: 'Master degree in relevant subject with minimum 55% marks (50% for SC/ST/OBC/Differently Abled) and must have qualified for JRF through CSIR-UGC NET, ICMR, ICAR, DBT, NBHM or equivalent national fellowship.',
      te: 'సంబంధిత సబ్జెక్టులో కనీసం 55% మార్కులతో పీజీ డిగ్రీ (SC/ST/OBC/దివ్యాంగులకు 50%) మరియు CSIR-UGC NET JRF, ICMR, DBT, NBHM తదితర జాతీయ ఫెలోషిప్ పొంది ఉండాలి.'
    },
    documents: [
      { en: 'Class 10 (SSC) Certificate as proof of Date of Birth', te: 'వయో ధృవీకరణ కోసం 10వ తరగతి (SSC) సర్టిఫికెట్' },
      { en: 'Master Degree Marks Memos and Degree / Provisional Certificate', te: 'పీజీ (మాస్టర్స్) మార్కుల మెమోలు మరియు డిగ్రీ / ప్రొవిజనల్ సర్టిఫికెట్' },
      { en: 'Valid National Fellowship Award Letter (CSIR-UGC JRF / ICMR / DBT)', te: 'చెల్లుబాటు అయ్యే జాతీయ ఫెలోషిప్ అవార్డు లేఖ (JRF / ICMR / DBT)' },
      { en: 'Caste / Community Certificate (SC/ST/OBC-NCL/EWS) if applicable', te: 'వర్తించే కుల / వర్గ ధృవీకరణ పత్రం (SC/ST/OBC-NCL/EWS)' },
      { en: 'Aadhaar Card, Passport Size Photo and Scanned Signature', te: 'ఆధార్ కార్డు, పాస్‌పోర్ట్ సైజు ఫోటో మరియు సంతకం' }
    ],
    documentNote: {
      en: 'Candidates with valid JRF fellowships are exempted from entrance examination and called directly for interview. KING e-Seva assists with online application submission.',
      te: 'JRF ఫెలోషిప్ ఉన్నవారికి ప్రవేశ పరీక్ష ఉండదు, నేరుగా ఇంటర్వ్యూ నిర్వహిస్తారు. ఆన్‌లైన్ దరఖాస్తు కోసం కింగ్ ఈ-సేవను సంప్రదించండి.'
    },
    isFeatured: false
  }
];

await fs.mkdir('private/updates', { recursive: true });

for (const item of updates) {
  const itemId = crypto.createHash('sha256').update(item.slug).digest('hex').slice(0, 20);
  const fullRecord = {
    id: itemId,
    status: 'approved',
    title: item.title,
    mailClaims: item.summary.en,
    sourceUrls: item.sourceUrls,
    reviewNotes: 'Verified official dated notification from daily digest 30-Nov-2026. Deduplicated across 4 daily digests.',
    slug: item.slug,
    summary: item.summary,
    eligibility: item.eligibility,
    lastDate: item.lastDate,
    documents: item.documents,
    documentNote: item.documentNote,
    category: item.category,
    publishedAt: item.publishedAt,
    verifiedAt: item.verifiedAt,
    isFeatured: item.isFeatured
  };
  await fs.writeFile(`private/updates/${itemId}.json`, JSON.stringify(fullRecord, null, 2), 'utf8');
  console.log(`Saved private draft: ${itemId} (${item.slug})`);
}

console.log(`Generated ${updates.length} deduplicated approved update records.`);
