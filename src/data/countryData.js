export const COUNTRY_DATA = {
  'USA': {
    name: 'USA',
    themeColor: '#1d4ed8', // Blue
    accentBg: 'rgba(29, 78, 216, 0.05)',
    hero: {
      title: 'Study in USA',
      subtitle: 'The United States attracts talent and the best brains from all over the world. With more than 3000 colleges and universities, it offers diverse opportunities and world-class education with the latest technology.',
      image: 'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?auto=format&fit=crop&w=1920&q=80',
      stats: [
        { icon: 'building', value: '3,000+', label: 'Universities' },
        { icon: 'users', value: '1.05M+', label: 'Int\'l Students' },
        { icon: 'check', value: '85%', label: 'Visa Success Rate' },
        { icon: 'dollar', value: 'USD ($)', label: 'Currency' }
      ]
    },
    about: {
      paragraphs: [
        "The United States is the premier destination for international students, offering unparalleled academic excellence, a vibrant campus life, and an immensely diverse cultural landscape. Spanning from the bustling East Coast cities to the innovative tech hubs of the West Coast, the US provides a dynamic environment that fosters both personal and professional growth.",
        "With the world's largest economy and a leading edge in scientific research and technological advancement, studying in the US means having direct access to industry leaders and cutting-edge facilities. American universities are renowned for their flexible academic systems, allowing students to explore various disciplines before committing to a major.",
        "Beyond academics, the US is a melting pot of cultures, making it an incredibly welcoming environment for international students. The extensive alumni networks and the presence of top Fortune 500 companies make the US an ideal launching pad for a global career."
      ],
      features: [
        { title: 'Global Recognition', desc: 'Degrees from US universities are universally respected and highly sought after by top employers worldwide, giving you a competitive edge in the global job market.' },
        { title: 'Diverse Community', desc: 'Experience a rich, multicultural environment. US campuses host students from over 200 countries, offering a global perspective and lifelong international networking.' },
        { title: 'Excellence in Research', desc: 'The US is at the forefront of global research and innovation. Students have access to state-of-the-art laboratories, exceptional funding, and Nobel-laureate faculty.' },
        { title: 'Career Opportunities', desc: 'Optional Practical Training (OPT) allows international graduates to work in the US for up to 3 years in STEM fields, providing invaluable global work experience.' }
      ]
    },
    whyStudy: [
      "Home to the highest number of top-ranked universities globally (Ivy League, MIT, Stanford).",
      "Unmatched flexibility in choosing and changing academic majors.",
      "Hub of global innovation, technology, and Fortune 500 headquarters.",
      "Optional Practical Training (OPT) allowing up to 36 months of post-study work for STEM graduates.",
      "Access to cutting-edge research facilities and extensive funding opportunities.",
      "A highly diverse, multicultural, and inclusive society.",
      "Strong emphasis on internships, co-ops, and practical industry experience.",
      "Extensive campus support systems dedicated to international student success.",
      "Opportunities for Curricular Practical Training (CPT) during studies.",
      "A globally recognized degree that significantly boosts earning potential worldwide."
    ],
    benefits: [
      "World-class universities", "Up to 3-Year OPT", "STEM specialized programs",
      "Flexible curriculum", "Global networking", "Cutting-edge research",
      "Merit-based scholarships", "Diverse campus life", "Fortune 500 access"
    ],
    educationSystem: {
      overview: [
        "Education in the United States is primarily provided by the public sector, with control and funding coming from three levels: federal, state, and local. Child education is compulsory.",
        "The higher education system includes Community Colleges (offering 2-year Associate degrees), Public State Universities (large research institutions), and Private Universities (Ivy League and prestigious liberal arts colleges).",
        "Universities offer a broad range of both undergraduate (4 years) and graduate degree programs. The size of universities varies greatly – right from small campuses to massive research hubs spanning thousands of acres."
      ],
      funding: "While tuition can be high, US universities offer substantial financial aid, merit-based scholarships, and graduate assistantships (Teaching/Research Assistantships) that often include full tuition waivers and a monthly stipend. International students are typically allowed to work up to 20 hours per week on-campus during the semester.",
      programs: [
        { type: "Graduate Degrees (Master's)", detail: "Usually 1.5 to 2 years in duration. Highly specialized, often requiring a thesis or a major capstone project." },
        { type: "Doctorate Programs (PhD)", detail: "Typically 4 to 6 years. Requires significant original research culminating in a dissertation. Often fully funded." },
        { type: "MBA Programs", detail: "Generally 2 years. US MBAs are considered the gold standard globally, offering extensive networking and lucrative post-graduate placements." }
      ],
      keyFeatures: "Characterized by continuous assessment, active class participation, credit-based flexibility, and a strong emphasis on practical, hands-on learning rather than just rote memorization."
    },
    admissionProcedure: {
      intakes: "Primary Intake: Fall (August/September). Secondary Intake: Spring (January). Minor Intake: Summer (May).",
      documents: [
        "Completed Application Form and Application Fee",
        "Official Academic Transcripts (translated and evaluated if required)",
        "Standardized Test Scores (GRE/GMAT/SAT)",
        "English Proficiency Scores (TOEFL/IELTS/Duolingo)",
        "Statement of Purpose (SOP)",
        "2 to 3 Letters of Recommendation (LORs)",
        "Updated CV/Resume",
        "Portfolio (for design/art programs)",
        "Proof of Financial Support (Bank statements)"
      ]
    },
    visaProcess: {
      overview: "International students primarily apply for the F-1 Student Visa. The process involves receiving an I-20 form from the accepted university, paying the SEVIS fee, completing the DS-160 visa application, and attending an in-person visa interview at the US Embassy or Consulate.",
      documents: [
        "Valid Passport (valid for at least 6 months beyond intended stay)",
        "Form I-20 issued by the US institution",
        "DS-160 confirmation page and barcode",
        "SEVIS I-901 fee payment receipt",
        "Visa application fee payment receipt",
        "Financial evidence showing sufficient funds to cover tuition and living expenses for at least 1 year",
        "Academic transcripts and test scores"
      ],
      specs: [
        { label: "Estimated Processing Time", value: "3 to 6 weeks (interview wait times vary)" },
        { label: "Visa Success Rate", value: "Approx. 85%" },
        { label: "Visa Type", value: "F-1 (Academic Student)" }
      ]
    },
    services: [
      "Education Counseling", "Student Profiling", "University Selection",
      "Application Support", "Test Preparation / Coaching", "Scholarship Assistance",
      "Financial Planning", "Visa Counseling", "Pre-Departure Orientation",
      "Post-Arrival Support", "Accommodation Assistance", "Career Guidance"
    ]
  },
  'Canada': {
    name: 'Canada',
    themeColor: '#e11d48', // Rose/Red
    accentBg: 'rgba(225, 29, 72, 0.05)',
    hero: {
      title: 'Study in Canada',
      subtitle: 'Canada is renowned for its high academic standards, safe campuses, and incredibly welcoming immigration policies. Experience world-class education in a highly multicultural society.',
      image: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=1920&q=80',
      stats: [
        { icon: 'building', value: '100+', label: 'Universities' },
        { icon: 'users', value: '800k+', label: 'Int\'l Students' },
        { icon: 'check', value: '92%', label: 'Visa Success Rate' },
        { icon: 'dollar', value: 'CAD ($)', label: 'Currency' }
      ]
    },
    about: {
      paragraphs: [
        "Consistently ranked as one of the safest and most livable countries in the world, Canada offers an exceptional quality of life for international students. With its breathtaking natural landscapes and bustling, modern cities like Toronto, Vancouver, and Montreal, Canada provides a vibrant backdrop for higher education.",
        "The Canadian education system is globally recognized for its high academic standards and rigorous quality controls. Degrees earned in Canada are equivalent to those from the US, UK, and other top destinations, but often come at a more affordable tuition rate.",
        "What truly sets Canada apart is its incredibly welcoming stance on immigration. The country heavily relies on skilled international graduates to boost its workforce, making the transition from a student to a permanent resident (PR) smoother and more straightforward than almost anywhere else in the world."
      ],
      features: [
        { title: 'Global Recognition', desc: 'Canadian degrees are recognized and respected worldwide, ensuring your qualifications open doors to global career opportunities.' },
        { title: 'Diverse Community', desc: 'Canada celebrates multiculturalism as national policy. Students experience an inclusive, welcoming society completely free of discrimination.' },
        { title: 'Excellence in Research', desc: 'Canadian universities are major hubs for research and innovation, heavily supported by government and industry funding.' },
        { title: 'Career Opportunities', desc: 'The Post-Graduation Work Permit (PGWP) allows you to work in Canada for up to 3 years, paving a direct path to Permanent Residency.' }
      ]
    },
    whyStudy: [
      "Affordable tuition fees compared to the US, UK, and Australia.",
      "Up to 3 years of Post-Graduation Work Permit (PGWP).",
      "One of the easiest, clearest pathways to Permanent Residency (PR) in the world.",
      "Consistently ranked among the top 10 safest countries globally.",
      "World-class, globally recognized degrees and academic excellence.",
      "Highly diverse, immigrant-friendly, and multicultural society.",
      "Excellent Co-op (co-operative education) programs integrating paid work with academic study.",
      "High standard of living with excellent healthcare and public infrastructure.",
      "Bilingual environment offering opportunities to learn or improve French.",
      "Strong tech, healthcare, and engineering job markets demanding skilled graduates."
    ],
    benefits: [
      "Pathways to PR", "Affordable Tuition", "3-Year PGWP",
      "Safe Environment", "Paid Co-op Programs", "Global Recognition",
      "Multicultural Society", "High Quality of Life", "Research Opportunities"
    ],
    educationSystem: {
      overview: [
        "Education in Canada is under the jurisdiction of the provinces and territories, meaning there is no federal ministry of education. Despite this, the standard of education is uniformly high across the country.",
        "The system includes Universities (offering undergraduate, master's, and doctoral degrees) and Colleges/Institutes (offering certificates, diplomas, applied degrees, and highly practical training).",
        "Canadian institutions are highly focused on employability, heavily integrating industry requirements into their academic curricula."
      ],
      funding: "While international students pay higher fees than domestic students, Canadian tuition is generally lower than in the US or UK. Many universities offer entrance scholarships. International students can work off-campus up to 20 hours per week during academic sessions and full-time during scheduled breaks.",
      programs: [
        { type: "Graduate Degrees (Master's)", detail: "Usually 1 to 2 years. Available as course-based (professional) or research-based (thesis) programs." },
        { type: "Doctorate Programs (PhD)", detail: "Usually takes 3 to 5 years. Highly competitive, heavily funded, and research-intensive." },
        { type: "MBA Programs", detail: "Typically 1 to 2 years. Very competitive, often requiring prior work experience and a strong GMAT score." }
      ],
      keyFeatures: "Famous for 'Co-op' programs where students alternate between academic semesters and full-time, paid employment related to their field of study."
    },
    admissionProcedure: {
      intakes: "Primary Intake: Fall (September). Secondary Intake: Winter (January). Minor Intake: Summer (May).",
      documents: [
        "Completed Application Form",
        "Academic Transcripts and Certificates",
        "English Proficiency Scores (IELTS/TOEFL/PTE)",
        "Statement of Purpose (SOP)",
        "Letters of Recommendation (LORs)",
        "Updated Resume/CV",
        "GMAT/GRE scores (if required for Master's/MBA)",
        "Copy of valid Passport"
      ]
    },
    visaProcess: {
      overview: "International students must apply for a Canadian Study Permit. Applying through the Student Direct Stream (SDS) can expedite the process for students from eligible countries, provided they meet strict language and financial requirements.",
      documents: [
        "Letter of Acceptance from a Designated Learning Institution (DLI)",
        "Valid Passport",
        "Proof of Financial Support (Guaranteed Investment Certificate - GIC of CAD 20,635 + tuition fees)",
        "Passport-size photographs",
        "Immigration Medical Examination (IME)",
        "Police Clearance Certificate",
        "Statement of Purpose detailing ties to home country"
      ],
      specs: [
        { label: "Estimated Processing Time", value: "4 to 8 weeks (faster via SDS)" },
        { label: "Visa Success Rate", value: "Approx. 92% (SDS route)" },
        { label: "Visa Type", value: "Study Permit (with TRV)" }
      ]
    },
    services: [
      "Education Counseling", "Student Profiling", "University Selection",
      "Application Support", "Test Preparation / Coaching", "Scholarship Assistance",
      "Financial Planning", "Visa Counseling", "Pre-Departure Orientation",
      "Post-Arrival Support", "Accommodation Assistance", "Career Guidance"
    ]
  },
  'Australia': {
    name: 'Australia',
    themeColor: '#059669', // Emerald/Green
    accentBg: 'rgba(5, 150, 105, 0.05)',
    hero: {
      title: 'Study in Australia',
      subtitle: 'Australia boasts a globally recognized education system with state-of-the-art facilities, excellent post-study work rights, and a fantastic, sunny lifestyle for international students.',
      image: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=1920&q=80',
      stats: [
        { icon: 'building', value: '43', label: 'Universities' },
        { icon: 'users', value: '700k+', label: 'Int\'l Students' },
        { icon: 'check', value: '88%', label: 'Visa Success Rate' },
        { icon: 'dollar', value: 'AUD ($)', label: 'Currency' }
      ]
    },
    about: {
      paragraphs: [
        "Australia is currently the third most popular destination for international students in the English-speaking world. With its stunning beaches, vibrant cities, and laid-back lifestyle, it offers an incredible quality of life alongside top-tier education.",
        "The Australian education system has produced scientists, designers, educators, entrepreneurs, and artists who have profoundly changed the world. The country is home to several 'Group of Eight' universities, which rank among the top 100 globally, ensuring a premium academic experience.",
        "Beyond academics, Australia offers excellent post-study work opportunities. The government actively encourages skilled international graduates to stay and contribute to the economy, offering generous work visa durations and pathways to permanent residency in regional areas."
      ],
      features: [
        { title: 'Global Recognition', desc: 'The Australian Qualifications Framework (AQF) ensures degrees are recognized globally, allowing seamless transfer of credits and career mobility.' },
        { title: 'Diverse Community', desc: 'Australia is a vibrant, multicultural society. Students benefit from a safe, inclusive environment that celebrates global cultures.' },
        { title: 'Excellence in Research', desc: 'Australian universities heavily invest in research, leading the world in areas like environmental science, healthcare, and engineering.' },
        { title: 'Career Opportunities', desc: 'The Temporary Graduate Visa (Subclass 485) allows you to live, study, and work full-time in Australia for 2 to 4 years after graduation.' }
      ]
    },
    whyStudy: [
      "Home to several global top 100 universities (Group of Eight).",
      "Generous Post-Study Work (PSW) rights allowing 2 to 4 years of work.",
      "High minimum wage and allowance to work up to 48 hours per fortnight during studies.",
      "Strict consumer protection laws for international students (ESOS Act).",
      "Incredible quality of life, climate, and outdoor lifestyle.",
      "Seven of the best student cities in the world are located in Australia.",
      "Pioneers in international education with massive government investment in scholarships.",
      "Pathways to PR, especially for those studying in designated regional areas.",
      "Strong demand for graduates in engineering, IT, nursing, and accounting.",
      "Highly practical and industry-focused curriculum design."
    ],
    benefits: [
      "Post-Study Work Visa", "High Minimum Wage", "Group of 8 Unis",
      "ESOS Protection", "Sunny Lifestyle", "Regional PR Pathways",
      "Global Recognition", "Diverse Cities", "High Employability"
    ],
    educationSystem: {
      overview: [
        "The Australian education system is unified under the Australian Qualifications Framework (AQF), which links school, vocational, and university education qualifications into one national system.",
        "There are 43 universities in Australia (40 public, 2 international, 1 private). The system is heavily regulated by the Tertiary Education Quality and Standards Agency (TEQSA) to ensure quality.",
        "Vocational Education and Training (VET) institutions offer practical, career-oriented certificates and diplomas that can often be credited toward a bachelor's degree."
      ],
      funding: "While tuition and living costs can be high, Australia offers the highest minimum wage in the world, allowing students to comfortably offset living expenses through part-time work (up to 48 hours per fortnight). The Australian government also offers over AUD 200 million annually in international scholarships.",
      programs: [
        { type: "Graduate Degrees (Master's)", detail: "Usually 1.5 to 2 years. Available as Master by Coursework (professional focus) or Master by Research." },
        { type: "Doctorate Programs (PhD)", detail: "Typically 3 to 4 years. Focuses entirely on original research. Often highly funded." },
        { type: "MBA Programs", detail: "1.5 to 2 years. Australian MBAs are globally respected and heavily emphasize Asian-Pacific business markets." }
      ],
      keyFeatures: "The ESOS (Education Services for Overseas Students) Act legally protects the rights of international students, ensuring tuition protection and high-quality support services."
    },
    admissionProcedure: {
      intakes: "Primary Intake: February/March (Semester 1). Secondary Intake: July/August (Semester 2). Minor Intake: November (Summer).",
      documents: [
        "Completed Application Form",
        "Certified Copies of Academic Transcripts",
        "English Proficiency Scores (IELTS/PTE/TOEFL)",
        "Statement of Purpose (GTE/GS Requirement)",
        "Updated Resume/CV",
        "Letters of Recommendation (if applicable)",
        "Copy of valid Passport"
      ]
    },
    visaProcess: {
      overview: "Students must apply for the Student Visa (Subclass 500). A critical component is the Genuine Student (GS) requirement, where applicants must prove their primary intention is to gain a quality education in Australia.",
      documents: [
        "Confirmation of Enrolment (CoE) from the university",
        "Valid Passport",
        "Overseas Student Health Cover (OSHC) policy",
        "Proof of financial capacity (living costs approx. AUD 24,505/year + tuition)",
        "English language test scores",
        "Genuine Student (GS) statement and evidence",
        "Biometrics and Health Examination"
      ],
      specs: [
        { label: "Estimated Processing Time", value: "4 to 8 weeks" },
        { label: "Visa Success Rate", value: "Approx. 88%" },
        { label: "Visa Type", value: "Subclass 500" }
      ]
    },
    services: [
      "Education Counseling", "Student Profiling", "University Selection",
      "Application Support", "Test Preparation / Coaching", "Scholarship Assistance",
      "Financial Planning", "Visa Counseling", "Pre-Departure Orientation",
      "Post-Arrival Support", "Accommodation Assistance", "Career Guidance"
    ]
  },
  'UK': {
    name: 'UK',
    themeColor: '#7c3aed', // Purple/Violet
    accentBg: 'rgba(124, 58, 237, 0.05)',
    hero: {
      title: 'Study in the UK',
      subtitle: 'With centuries of academic excellence, the UK offers shorter, intensive degree programs that save you time and money, backed by a rich cultural heritage and profound global recognition.',
      image: 'https://images.unsplash.com/photo-1520986606214-8b456906c813?auto=format&fit=crop&w=1920&q=80',
      stats: [
        { icon: 'building', value: '160+', label: 'Universities' },
        { icon: 'users', value: '600k+', label: 'Int\'l Students' },
        { icon: 'check', value: '90%', label: 'Visa Success Rate' },
        { icon: 'dollar', value: 'GBP (£)', label: 'Currency' }
      ]
    },
    about: {
      paragraphs: [
        "The United Kingdom has been a beacon of higher learning for centuries, home to some of the oldest and most prestigious universities in the world, including Oxford and Cambridge. Studying in the UK immerses you in a rich tapestry of history, culture, and academic rigor.",
        "One of the biggest advantages of the UK education system is the intensive nature of its programs. Bachelor's degrees typically take three years, and most Master's degrees are completed in just one year. This fast-track approach saves students significant tuition and living costs, allowing them to enter the workforce much faster.",
        "The reintroduction of the Graduate Route Visa has made the UK immensely attractive again, allowing international graduates to stay in the country for two years (three for PhDs) to work or look for work, providing a massive boost to their international careers."
      ],
      features: [
        { title: 'Global Recognition', desc: 'A degree from the UK is a mark of exceptional academic quality, respected by employers and academics everywhere.' },
        { title: 'Diverse Community', desc: 'The UK is remarkably diverse, with London acting as a global melting pot. You will study alongside people from all over the world.' },
        { title: 'Excellence in Research', desc: 'The UK undertakes 5% of the world’s scientific research and produces 14% of the world’s most frequently cited papers.' },
        { title: 'Career Opportunities', desc: 'The Graduate Route visa allows you to stay in the UK for 2 years (3 years for PhDs) after graduation to launch your career.' }
      ]
    },
    whyStudy: [
      "Intensive 1-year Master's and 3-year Bachelor's programs save time and money.",
      "The Graduate Route visa allows 2 years of post-study work (3 years for PhDs).",
      "Home to centuries-old, globally prestigious universities (Russell Group).",
      "Free medical care through the National Health Service (NHS) during your studies.",
      "Excellent geographical location offering cheap, fast travel across Europe.",
      "High quality of teaching strictly monitored by the Quality Assurance Agency (QAA).",
      "Work up to 20 hours per week during term time to support living costs.",
      "A highly multicultural society with massive international student communities.",
      "English is the native language, perfect for honing professional language skills.",
      "Incredible cultural heritage, arts, sports, and music scenes."
    ],
    benefits: [
      "1-Year Master's", "2-Year Post-Study Work", "Russell Group Unis",
      "Free NHS Healthcare", "Gateway to Europe", "Strict Quality Control",
      "Time & Cost Savings", "Rich History", "Global Prestige"
    ],
    educationSystem: {
      overview: [
        "The UK higher education system is highly independent but heavily regulated by the government to maintain exceptional standards. Degrees are awarded in a tiered classification system (e.g., First Class, Upper Second Class).",
        "Universities in the UK are known for fostering independent thinking, critical analysis, and self-motivation. Students are expected to read widely and participate actively in seminars.",
        "The academic year is typically divided into three terms (Autumn, Spring, Summer) with substantial reading weeks and holidays."
      ],
      funding: "While tuition fees are high, the shorter duration of courses offsets the total cost. Universities offer various merit-based scholarships (like the Chevening Scholarships). Students can work up to 20 hours per week during term time.",
      programs: [
        { type: "Graduate Degrees (Master's)", detail: "Almost universally 1 year in duration (Taught Master's). Research Master's (MRes) are also heavily prominent." },
        { type: "Doctorate Programs (PhD)", detail: "Typically 3 to 4 years. Focuses heavily on independent research without heavy coursework requirements." },
        { type: "MBA Programs", detail: "Usually 1 year. Extremely intensive, often requiring 3+ years of substantial managerial work experience." }
      ],
      keyFeatures: "The system is renowned for its 'Tutorial' or 'Seminar' structure, where small groups of students debate and discuss topics intensely with leading professors."
    },
    admissionProcedure: {
      intakes: "Primary Intake: September/October. Secondary Intake: January/February (limited courses).",
      documents: [
        "Completed UCAS Application (for Undergraduates) or Direct University Form (for Postgrads)",
        "Academic Transcripts and Certificates",
        "English Proficiency Scores (IELTS UKVI/PTE)",
        "Personal Statement (crucial for UK admissions)",
        "1 or 2 Letters of Reference",
        "Updated CV",
        "Copy of valid Passport"
      ]
    },
    visaProcess: {
      overview: "Students must apply for the Student Visa (formerly Tier 4). The process is highly streamlined and point-based, requiring a Confirmation of Acceptance for Studies (CAS) from a licensed sponsor university.",
      documents: [
        "CAS (Confirmation of Acceptance for Studies) reference number",
        "Valid Passport",
        "ATAS Certificate (if applicable for sensitive subjects)",
        "Proof of financial support (Tuition + £1,334/month for London or £1,023/month outside London for 9 months)",
        "IELTS/English test results",
        "Tuberculosis (TB) test results (depending on country of origin)",
        "Immigration Healthcare Surcharge (IHS) payment receipt"
      ],
      specs: [
        { label: "Estimated Processing Time", value: "3 to 4 weeks (Priority services available)" },
        { label: "Visa Success Rate", value: "Approx. 90%" },
        { label: "Visa Type", value: "Student Visa (Point-Based System)" }
      ]
    },
    services: [
      "Education Counseling", "Student Profiling", "University Selection",
      "Application Support", "Test Preparation / Coaching", "Scholarship Assistance",
      "Financial Planning", "Visa Counseling", "Pre-Departure Orientation",
      "Post-Arrival Support", "Accommodation Assistance", "Career Guidance"
    ]
  },
  'Germany': {
    name: 'Germany',
    themeColor: '#ea580c', // Orange
    accentBg: 'rgba(234, 88, 12, 0.05)',
    hero: {
      title: 'Study in Germany',
      subtitle: 'Germany is the hub of engineering, technology, and business in Europe. Enjoy world-class education with minimal to zero tuition fees at public universities.',
      image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1920&q=80',
      stats: [
        { icon: 'building', value: '400+', label: 'Universities' },
        { icon: 'users', value: '400k+', label: 'Int\'l Students' },
        { icon: 'check', value: '95%', label: 'Visa Success Rate' },
        { icon: 'dollar', value: 'EUR (€)', label: 'Currency' }
      ]
    },
    about: {
      paragraphs: [
        "Germany is the economic powerhouse of Europe and a global leader in engineering, technology, and automotive industries. It offers a unique combination of extremely high-quality education, a booming job market, and remarkably low living costs.",
        "The most attractive feature of studying in Germany is that the vast majority of public universities charge zero tuition fees—even for international students. You only pay a small semester contribution, making it one of the most affordable premier study destinations in the world.",
        "While knowing German is highly beneficial for daily life and long-term career prospects, German universities offer a massive and growing number of Master's programs entirely taught in English. After graduation, the EU Blue Card system makes settling and working in Europe highly accessible."
      ],
      features: [
        { title: 'Global Recognition', desc: 'German engineering, IT, and business degrees are globally revered, synonymous with precision, quality, and innovation.' },
        { title: 'Diverse Community', desc: 'With a highly affordable education system, Germany attracts a massive, diverse international student body from across the globe.' },
        { title: 'Excellence in Research', desc: 'Heavy integration with industry giants (BMW, Siemens, SAP) provides students with unparalleled applied research opportunities.' },
        { title: 'Career Opportunities', desc: 'Graduates receive an 18-month job seeker visa. Securing employment opens the door to the EU Blue Card and permanent residency.' }
      ]
    },
    whyStudy: [
      "Zero or incredibly low tuition fees at state-funded public universities.",
      "Hundreds of Master's degree programs taught entirely in English.",
      "The strongest economy in Europe, heavily demanding STEM graduates.",
      "18-month post-study job seeker visa for international graduates.",
      "Direct pathways to permanent residency and the highly coveted EU Blue Card.",
      "Extremely affordable cost of living compared to the US, UK, and Australia.",
      "World-renowned for Engineering, Automotive, IT, and Applied Sciences.",
      "Central European location offering amazing travel opportunities across the Schengen zone.",
      "Strong emphasis on practical, hands-on training (Hochschulen).",
      "Safe, clean, and highly organized society with excellent public transport."
    ],
    benefits: [
      "Zero Tuition Fees", "18-Month Job Visa", "EU Blue Card Access",
      "English Programs", "Booming STEM Market", "Affordable Living",
      "Travel Europe", "Industry Integration", "Safe Environment"
    ],
    educationSystem: {
      overview: [
        "The German higher education system is divided into traditional Universities (Universitäten), which are highly theoretical and research-oriented, and Universities of Applied Sciences (Fachhochschulen), which focus heavily on practical training and industry partnerships.",
        "There are also specialized institutions for Art, Film, and Music.",
        "The state funds higher education, which is why most public universities charge no tuition fees, only a small semester contribution (approx. €150–€300) that usually includes a public transport ticket."
      ],
      funding: "Since tuition is essentially free at public universities, students mostly need to cover living expenses (around €934/month). International students can work up to 120 full days or 240 half days per year. Scholarships like DAAD are also widely available.",
      programs: [
        { type: "Graduate Degrees (Master's)", detail: "Usually 1.5 to 2 years. Must be consecutive (in the same field as your Bachelor's degree)." },
        { type: "Doctorate Programs (PhD)", detail: "Typically 3 to 5 years. Usually free of charge and often involves working as a paid research assistant." },
        { type: "MBA Programs", detail: "1.5 to 2 years. While many are taught in English, public MBAs are rare; private universities usually offer them and charge tuition." }
      ],
      keyFeatures: "Strictly 'consecutive' Master's programs—you cannot easily change your field of study from your Bachelor's to your Master's in the public system."
    },
    admissionProcedure: {
      intakes: "Primary Intake: Winter Semester (October). Secondary Intake: Summer Semester (April).",
      documents: [
        "Completed Application (Often via Uni-Assist portal)",
        "Academic Transcripts (translated and notarized)",
        "English Proficiency Scores (IELTS/TOEFL) for English programs",
        "German Proficiency (TestDaF/DSH) ONLY if applying for German-taught programs",
        "Statement of Purpose (Motivation Letter)",
        "Letters of Recommendation (LORs)",
        "Updated CV",
        "Copy of valid Passport"
      ]
    },
    visaProcess: {
      overview: "Students outside the EU must apply for a German National Visa for study purposes. A major requirement is opening a 'Blocked Account' in a German bank to prove financial stability.",
      documents: [
        "Letter of Admission from a German University",
        "Valid Passport",
        "Proof of Financial Resources (Blocked Account containing €11,208 for one year)",
        "Proof of Health Insurance (Statutory German health insurance)",
        "Academic certificates and language test scores",
        "Motivation letter and CV",
        "Biometric passport photos"
      ],
      specs: [
        { label: "Estimated Processing Time", value: "4 to 12 weeks" },
        { label: "Visa Success Rate", value: "Approx. 95%" },
        { label: "Visa Type", value: "National Visa (Type D)" }
      ]
    },
    services: [
      "Education Counseling", "Student Profiling", "University Selection",
      "Application Support", "Test Preparation / Coaching", "Scholarship Assistance",
      "Financial Planning", "Visa Counseling", "Pre-Departure Orientation",
      "Post-Arrival Support", "Accommodation Assistance", "Career Guidance"
    ]
  }
};
