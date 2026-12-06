export type Locale = 'en' | 'ar'
export type RouteKey = 'home' | 'about' | 'qualifications' | 'skills' | 'contact'

export interface FaqItem {
  q: string
  a: string
}

export interface RouteMetaCopy {
  path: string
  metaTitle: string
  metaDescription: string
  ogImage: string
  ogImageAlt: string
  breadcrumbLabel: string
}

export interface ValuePillar {
  id: string
  badge: string
  title: string
  summary: string
  icon: string
  points: string[]
}

export interface WorkflowModule {
  id: string
  tag: string
  title: string
  foundation: string
  description: string
  deliverables: string[]
  icon: string
}

export interface TimelineMilestone {
  period: string
  status: string
  title: string
  organization: string
  detail: string
  highlight?: string
}

export interface SkillGroup {
  id: 'hr' | 'systems' | 'compliance' | 'personal'
  title: string
  subtitle: string
  icon: string
  items: string[]
}

export interface ProfileContent {
  lang: Locale
  dir: 'ltr' | 'rtl'
  siteName: string
  name: string
  shortName: string
  monogram: string
  portraitUrl: string
  portraitAlt: string
  role: string
  targetRoles: string[]
  availability: string
  location: string
  workAreas: string
  phoneDisplay: string
  phoneHref: string
  whatsappHref: string
  email: string
  militaryLabel: string
  militaryValue: string
  skipToContent: string
  routes: Record<RouteKey, RouteMetaCopy>
  nav: {
    home: string
    about: string
    qualifications: string
    skills: string
    contact: string
    downloadCv: string
    switchLangLabel: string
    openMenu: string
    closeMenu: string
    mobileNavTitle: string
  }
  hero: {
    eyebrow: string
    headline: string
    summary: string
    primaryCta: string
    secondaryCta: string
    exploreSkillsCta: string
    dossierLabel: string
    dossierTitle: string
    dossierSubtitle: string
    copyEmailLabel: string
    copyPhoneLabel: string
    copiedLabel: string
    facts: { label: string; value: string; accent?: boolean }[]
  }
  pillars: {
    kicker: string
    title: string
    subtitle: string
    items: ValuePillar[]
  }
  qualifications: {
    kicker: string
    title: string
    subtitle: string
    educationHeading: string
    degree: string
    institution: string
    gradYear: string
    gradeLabel: string
    gradeValue: string
    educationHighlights: string[]
    certHeading: string
    certTitle: string
    certIssuerNote: string
    certDesc: string
    certHighlights: string[]
    militaryHeading: string
    militaryTitle: string
    militaryPeriod: string
    militaryBadge: string
    militaryDesc: string
    militaryHighlights: string[]
    timelineTitle: string
    timelineSubtitle: string
    timeline: TimelineMilestone[]
  }
  skills: {
    kicker: string
    title: string
    subtitle: string
    filterAll: string
    groups: SkillGroup[]
    workflowsKicker: string
    workflowsTitle: string
    workflowsSubtitle: string
    workflows: WorkflowModule[]
    languagesTitle: string
    languagesSubtitle: string
    languages: { name: string; level: string; note: string }[]
  }
  aboutPage: {
    kicker: string
    title: string
    subtitle: string
    narrativeTitle: string
    narrativeParagraphs: string[]
    positioningTitle: string
    positioningNote: string
    targetRolesTitle: string
    readinessChecksTitle: string
    readinessChecks: { label: string; value: string }[]
  }
  faq: {
    kicker: string
    title: string
    subtitle: string
    items: FaqItem[]
  }
  routeFaqs: Record<'about' | 'qualifications' | 'skills', {
    kicker: string
    title: string
    subtitle: string
    items: FaqItem[]
  }>
  contact: {
    kicker: string
    title: string
    subtitle: string
    callLabel: string
    whatsappLabel: string
    emailLabel: string
    locationLabel: string
    copyAction: string
    openAction: string
    cvDownloadsTitle: string
    cvDownloadsSubtitle: string
    cvItems: {
      title: string
      format: string
      langBadge: string
      href: string
      recommended?: boolean
    }[]
    composerTitle: string
    composerSubtitle: string
    composerRoleLabel: string
    composerCompanyLabel: string
    composerCompanyPlaceholder: string
    composerMessageLabel: string
    composerMessagePlaceholder: string
    composerSendWhatsApp: string
    composerSendEmail: string
    composerValidationError: string
    composerDefaultMessage: string
  }
  footer: {
    tagline: string
    quickLinksTitle: string
    credentialsTitle: string
    directTitle: string
    copyright: string
  }
  errorPage: {
    badge: string
    notFoundTitle: string
    notFoundDesc: string
    genericTitle: string
    backHome: string
    goContact: string
  }
}

export const PROFILE_DATA: Record<Locale, ProfileContent> = {
  en: {
    lang: 'en',
    dir: 'ltr',
    siteName: 'Mohamed Abdelrahman Mohamed — Junior HR Portfolio',
    name: 'Mohamed Abdelrahman Mohamed',
    shortName: 'Mohamed Abdelrahman',
    monogram: 'MA',
    portraitUrl: '/images/mohamed-portrait.jpg',
    portraitAlt:
      'Mohamed Abdelrahman Mohamed wearing a navy suit and tie — Junior HR Specialist and 2025 MIS Graduate portrait',
    role: 'Junior HR Specialist',
    targetRoles: [
      'Junior HR Specialist',
      'HR Coordinator',
      'Personnel Administrator',
      'Entry-Level Human Resources'
    ],
    availability: 'Available for Immediate Full-Time Hire',
    location: 'Giza, Egypt',
    workAreas: 'Giza & Greater Cairo (On-site / Hybrid)',
    phoneDisplay: '+20 111 096 8855',
    phoneHref: 'tel:+201110968855',
    whatsappHref: 'https://wa.me/201110968855',
    email: 'mohamed0101618411424@gmail.com',
    militaryLabel: 'Military Service',
    militaryValue: 'Completed (2025 – 2026) — Exemplary Conduct',
    skipToContent: 'Skip to main content',
    routes: {
      home: {
        path: '/',
        metaTitle: 'Mohamed Abdelrahman — Junior HR Specialist | MIS Graduate',
        metaDescription:
          'Portfolio of Mohamed Abdelrahman Mohamed, 2025 MIS graduate (Good – High), HSE certified, Military Service Completed. Ready for Junior HR roles in Giza & Cairo.',
        ogImage: '/images/og-home.jpg',
        ogImageAlt: 'Mohamed Abdelrahman Mohamed — Junior HR Specialist & 2025 MIS Graduate in Giza, Egypt',
        breadcrumbLabel: 'Overview'
      },
      about: {
        path: '/about',
        metaTitle: 'About Mohamed Abdelrahman — MIS & HSE HR Profile (Egypt)',
        metaDescription:
          'Learn how Mohamed Abdelrahman combines a 2025 MIS degree, HSE safety training, and Exemplary Conduct military service for entry-level HR operations in Egypt.',
        ogImage: '/images/og-about.jpg',
        ogImageAlt: 'About Mohamed Abdelrahman Mohamed — Entry-Level HR & MIS Background',
        breadcrumbLabel: 'About'
      },
      qualifications: {
        path: '/qualifications',
        metaTitle: 'Credentials & Education — Mohamed Abdelrahman (MIS & HSE)',
        metaDescription:
          "Verified 2025 Bachelor's in MIS from Pharaohs Higher Institute (Good – High), Occupational Health & Safety (HSE) certificate, and military discharge details.",
        ogImage: '/images/og-qualifications.jpg',
        ogImageAlt: 'Verified Credentials — B.Sc. MIS 2025, HSE Certificate, Military Service Completed',
        breadcrumbLabel: 'Credentials'
      },
      skills: {
        path: '/skills',
        metaTitle: 'HR Skills & MIS Readiness — Mohamed Abdelrahman Mohamed',
        metaDescription:
          "Explore Mohamed Abdelrahman's HR fundamentals, Excel & HRIS/ATS readiness, personnel record management, and HSE compliance skills for Giza & Cairo HR teams.",
        ogImage: '/images/og-skills.jpg',
        ogImageAlt: 'Core HR Competencies, MIS Systems & HSE Compliance Skills',
        breadcrumbLabel: 'Skills'
      },
      contact: {
        path: '/contact',
        metaTitle: 'Contact & Download ATS CV — Mohamed Abdelrahman (Junior HR)',
        metaDescription:
          'Contact Mohamed Abdelrahman directly via phone, WhatsApp, or email and download ATS-formatted English and Arabic CVs in PDF and Word formats.',
        ogImage: '/images/og-contact.jpg',
        ogImageAlt: 'Contact Mohamed Abdelrahman & Download English and Arabic ATS CVs',
        breadcrumbLabel: 'Contact'
      }
    },
    nav: {
      home: 'Overview',
      about: 'About',
      qualifications: 'Credentials',
      skills: 'Skills',
      contact: 'Contact',
      downloadCv: 'ATS CV (PDF)',
      switchLangLabel: 'العربية',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      mobileNavTitle: 'Portfolio Navigation'
    },
    hero: {
      eyebrow: 'Giza & Cairo, Egypt · Available Immediately',
      headline: 'Structured HR operations grounded in Information Systems & workplace safety.',
      summary:
        'A 2025 Management Information Systems (MIS) graduate from Pharaohs Higher Institute (Grade: Good – High), certified in Occupational Health and Safety (HSE), and honorably discharged from Military Service with Exemplary Conduct. Prepared to deliver disciplined personnel administration, recruitment coordination, and accurate HR records from day one.',
      primaryCta: 'Download ATS CV (PDF)',
      secondaryCta: 'Contact Directly',
      exploreSkillsCta: 'Explore HR Readiness',
      dossierLabel: 'Verified Candidate Dossier',
      dossierTitle: 'Mohamed Abdelrahman Mohamed',
      dossierSubtitle: 'Entry-Level HR Specialist · MIS & HSE',
      copyEmailLabel: 'Copy email address',
      copyPhoneLabel: 'Copy phone number',
      copiedLabel: 'Copied to clipboard',
      facts: [
        { label: 'Academic Degree', value: 'B.Sc. Management Information Systems (2025)' },
        { label: 'Institution & Grade', value: 'Pharaohs Higher Institute · Good (High)', accent: true },
        { label: 'Safety Certification', value: 'Occupational Health & Safety (HSE)' },
        { label: 'Military Status', value: 'Completed (2025–2026) · Exemplary Conduct', accent: true },
        { label: 'Target Location', value: 'Giza & Greater Cairo, Egypt' },
        { label: 'Languages', value: 'Arabic (Native) · English (Entry-Level)' }
      ]
    },
    pillars: {
      kicker: 'Why This Combination Matters',
      title: 'Three verified pillars built for dependable HR execution',
      subtitle:
        'Entry-level HR teams rely on accuracy, confidentiality, and structured follow-through. My academic, safety, and national service records reinforce each other.',
      items: [
        {
          id: 'mis-precision',
          badge: 'B.Sc. MIS · Good (High)',
          title: 'Systems & Data Discipline',
          summary:
            'Trained in Management Information Systems to keep employee files, attendance spreadsheets, and HR databases structured and audit-ready.',
          icon: 'database',
          points: [
            'Accurate data entry and record organization',
            'Microsoft Excel, Word & PowerPoint fluency',
            'Fast adaptation to HRIS & ATS software'
          ]
        },
        {
          id: 'hr-coordination',
          badge: 'Day-1 HR Operations',
          title: 'People & Process Support',
          summary:
            'Focused on the administrative backbone of HR—supporting recruitment screening, interview scheduling, onboarding paperwork, and employee inquiries.',
          icon: 'users',
          points: [
            'Personnel files archiving & confidentiality',
            'CV screening & interview coordination',
            'Attendance, leave tracking & onboarding prep'
          ]
        },
        {
          id: 'hse-service',
          badge: 'HSE + Exemplary Conduct',
          title: 'Safety Compliance & Reliability',
          summary:
            'Combines Occupational Health & Safety (HSE) awareness with military-service discipline (2025–2026, Exemplary Conduct) and immediate full-time readiness.',
          icon: 'shield-check',
          points: [
            'Workplace hazard awareness & safety policies',
            'Verified reliability & strong work ethic',
            'Zero pending military or academic obligations'
          ]
        }
      ]
    },
    qualifications: {
      kicker: 'Verified Background',
      title: 'Education, Certification & National Service',
      subtitle:
        'Factual academic credentials, occupational safety training, and completed military service with immediate full-time availability.',
      educationHeading: 'Academic Qualification',
      degree: 'Bachelor’s Degree in Management Information Systems (MIS)',
      institution: 'Pharaohs Higher Institute — Giza, Egypt',
      gradYear: 'Class of 2025',
      gradeLabel: 'Overall Grade',
      gradeValue: 'Good (High) — جيد مرتفع',
      educationHighlights: [
        'Information systems fundamentals & structured database design',
        'Administrative record workflows and Excel-based business reporting',
        'Graduated in 2025 with Good (High) academic standing'
      ],
      certHeading: 'Safety Certification',
      certTitle: 'Occupational Health and Safety Certificate (HSE)',
      certIssuerNote: 'Workplace Safety & Compliance Training',
      certDesc:
        'Trained in core workplace safety standards, hazard identification, risk prevention awareness, and employee health and safety compliance.',
      certHighlights: [
        'Workplace safety policy orientation for employees',
        'Proactive hazard identification & preventive reporting',
        'Employee health, safety, and confidentiality awareness'
      ],
      militaryHeading: 'National Service',
      militaryTitle: 'Mandatory Military Service Completed',
      militaryPeriod: '2025 – 2026',
      militaryBadge: 'Exemplary Conduct · قدوة حسنة',
      militaryDesc:
        'Discharged cleanly after completing service (2025–2026) with Exemplary Conduct, demonstrating discipline, teamwork, and uninterrupted full-time availability.',
      militaryHighlights: [
        'Honorably completed mandatory Egyptian military service',
        'Awarded Exemplary Conduct (قدوة حسنة) standing',
        'Available for immediate full-time onboarding in Giza or Cairo'
      ],
      timelineTitle: 'Verified Foundation Timeline',
      timelineSubtitle: 'A transparent progression from higher education through national service into Human Resources.',
      timeline: [
        {
          period: '2025',
          status: 'Academic Milestone',
          title: 'B.Sc. in Management Information Systems (MIS)',
          organization: 'Pharaohs Higher Institute — Giza, Egypt',
          detail:
            'Completed undergraduate studies in Management Information Systems, building strong analytical record-keeping, database organization, and Microsoft Office skills.',
          highlight: 'Overall Grade: Good (High)'
        },
        {
          period: 'Certified',
          status: 'Professional Training',
          title: 'Occupational Health & Safety Certificate (HSE)',
          organization: 'Workplace Safety & Compliance Qualification',
          detail:
            'Completed specialized HSE training covering workplace safety standards, hazard recognition, and employee health protection practices.',
          highlight: 'Workplace Compliance Ready'
        },
        {
          period: '2025 – 2026',
          status: 'National Service',
          title: 'Egyptian Military Service Completed',
          organization: 'Armed Forces — Completed Obligation',
          detail:
            'Successfully fulfilled national service obligations with documented Exemplary Conduct, strengthening time management, composure, and accountability.',
          highlight: 'Exemplary Conduct (قدوة حسنة)'
        },
        {
          period: 'Present',
          status: 'Immediate Availability',
          title: 'Seeking Junior HR Specialist / HR Coordinator Role',
          organization: 'Giza & Greater Cairo, Egypt',
          detail:
            'Ready to join an established HR department full-time—supporting personnel records, recruitment coordination, onboarding, attendance tracking, and HSE compliance.',
          highlight: 'Available Immediately'
        }
      ]
    },
    skills: {
      kicker: 'Capabilities Matrix',
      title: 'Core Competencies & Operational Readiness',
      subtitle:
        'Practical capabilities across HR administration, MIS technology, workplace compliance, and professional collaboration.',
      filterAll: 'All Competencies',
      groups: [
        {
          id: 'hr',
          title: 'HR Fundamentals',
          subtitle: 'Core personnel, hiring support, and employee lifecycle administration.',
          icon: 'users',
          items: [
            'Personnel Files Management',
            'Recruitment Support & CV Screening',
            'Interview Coordination',
            'Onboarding Assistance',
            'Attendance & Leave Tracking',
            'Employee Relations Support'
          ]
        },
        {
          id: 'systems',
          title: 'Systems & Technical (MIS)',
          subtitle: 'Digital recordkeeping, office productivity, and HR software adaptability.',
          icon: 'database',
          items: [
            'Management Information Systems (MIS)',
            'HRIS & ATS Readiness',
            'Microsoft Office (Excel, Word, PowerPoint)',
            'Accurate Data Entry',
            'Database & Record Organization',
            'Professional Email Correspondence'
          ]
        },
        {
          id: 'compliance',
          title: 'Workplace Compliance (HSE)',
          subtitle: 'Health, safety standards, and strict confidentiality with staff data.',
          icon: 'shield-check',
          items: [
            'Occupational Health & Safety (HSE)',
            'Workplace Safety Policies',
            'Confidentiality & Data Privacy',
            'Hazard Awareness'
          ]
        },
        {
          id: 'personal',
          title: 'Personal & Professional',
          subtitle: 'Disciplined habits built through academic rigor and military service.',
          icon: 'briefcase',
          items: [
            'Discipline & Strong Work Ethic',
            'Attention to Detail',
            'Teamwork & Communication',
            'Time Management',
            'Fast Learner'
          ]
        }
      ],
      languagesTitle: 'Language Proficiency',
      languagesSubtitle: 'Bilingual written and operational communication readiness.',
      languages: [
        {
          name: 'Arabic',
          level: 'Native',
          note: 'Full professional fluency for employee relations, official correspondence, and local labor documentation.'
        },
        {
          name: 'English',
          level: 'Entry-Level',
          note: 'Working familiarity with HR, ATS, and MIS terminology, forms, and email templates.'
        }
      ],
      workflowsKicker: 'Day-1 HR Readiness',
      workflowsTitle: 'How I Support an HR Team from Day One',
      workflowsSubtitle:
        'Honest operational workflows aligned directly with my MIS training, HSE certificate, and core HR skills—no inflated titles or invented claims.',
      workflows: [
        {
          id: 'personnel-records',
          tag: 'MIS + HR Admin',
          title: 'Personnel File & Database Organization',
          foundation: 'Backed by B.Sc. MIS & Data Privacy Awareness',
          description:
            'Structuring physical and digital employee folders, verifying completeness of hiring documents, and keeping confidential personnel logs clean and searchable.',
          deliverables: [
            'Standardized employee document checklists',
            'Accurate Excel & HRIS profile updates',
            'Strict handling of confidential staff records'
          ],
          icon: 'file-text'
        },
        {
          id: 'recruitment-coord',
          tag: 'Talent Acquisition Support',
          title: 'CV Screening & Interview Coordination',
          foundation: 'Backed by ATS Readiness & Time Management',
          description:
            'Helping hiring managers organize incoming applications, track candidate stages, schedule interviews smoothly, and send clear candidate communications.',
          deliverables: [
            'Structured candidate tracking sheets',
            'Timely interview calendar coordination',
            'Professional email & phone follow-ups'
          ],
          icon: 'calendar'
        },
        {
          id: 'attendance-onboarding',
          tag: 'People Operations',
          title: 'Attendance Tracking & Onboarding Assistance',
          foundation: 'Backed by Excel Discipline & Attention to Detail',
          description:
            'Supporting daily attendance and leave logs prior to payroll cutoff while preparing clear onboarding checklists and orientation packages for new hires.',
          deliverables: [
            'Daily attendance & leave reconciliation logs',
            'New-hire onboarding document tracking',
            'Responsive first-line employee support'
          ],
          icon: 'clock'
        },
        {
          id: 'hse-compliance',
          tag: 'HSE & Governance',
          title: 'Workplace Safety & Compliance Support',
          foundation: 'Backed by HSE Certificate & Exemplary Conduct',
          description:
            'Bridging HR onboarding with Occupational Health & Safety awareness—helping communicate safety rules, recognize workplace hazards, and maintain safety records.',
          deliverables: [
            'Safety policy orientation support for new staff',
            'Hazard awareness documentation support',
            'Consistent adherence to internal standards'
          ],
          icon: 'shield-check'
        }
      ]
    },
    aboutPage: {
      kicker: 'Candidate Profile',
      title: 'Built on discipline, systems structure, and respect for people.',
      subtitle:
        'Understanding how a 2025 Management Information Systems graduate approaches Human Resources with clarity, reliability, and readiness to learn.',
      narrativeTitle: 'Professional Perspective',
      narrativeParagraphs: [
        'Modern Human Resources is as much an operational discipline as it is a people function. Every hiring cycle, onboarding checklist, attendance sheet, and personnel file depends on accurate data and dependable follow-through.',
        'Through my Bachelor’s degree in Management Information Systems (MIS) at Pharaohs Higher Institute—graduating in 2025 with a Good (High) grade—I developed structured habits for organizing databases, managing spreadsheets, and keeping administrative workflows error-free.',
        'Complementing my technical foundation, I earned an Occupational Health and Safety (HSE) Certificate and completed my mandatory Egyptian Military Service (2025–2026) with Exemplary Conduct (قدوة حسنة). I am now ready to dedicate that consistency to a full-time Junior HR Specialist, HR Coordinator, or Personnel Administration role in Giza or Cairo.'
      ],
      positioningTitle: 'Honest Positioning',
      positioningNote:
        'As an entry-level graduate entering the HR field, this portfolio presents only verified education, certifications, military standing, and practical readiness—with zero fabricated job history or inflated claims.',
      targetRolesTitle: 'Target Entry-Level Roles',
      readinessChecksTitle: 'Hiring Logistics at a Glance',
      readinessChecks: [
        { label: 'Availability', value: 'Immediate Full-Time Start' },
        { label: 'Preferred Locations', value: 'Giza & Greater Cairo, Egypt' },
        { label: 'Military Status', value: 'Completed (2025–2026) · Exemplary Conduct' },
        { label: 'CV Formats Ready', value: 'English & Arabic (PDF + Word)' }
      ]
    },
    faq: {
      kicker: 'Recruiter Quick Answers',
      title: 'Direct answers for HR managers & ATS reviewers',
      subtitle:
        'Clear, verifiable facts covering education, certifications, military status, and contact channels.',
      items: [
        {
          q: 'Who is Mohamed Abdelrahman Mohamed?',
          a: 'Mohamed Abdelrahman Mohamed is a 2025 Management Information Systems (MIS) graduate from Pharaohs Higher Institute in Giza, Egypt (Grade: Good – High), pursuing an entry-level Human Resources (Junior HR Specialist / HR Coordinator) role.'
        },
        {
          q: 'What makes an MIS graduate a strong fit for an entry-level HR role?',
          a: 'Modern HR relies heavily on accurate personnel records, attendance tracking, Excel reporting, and HRIS/ATS systems. His MIS degree provides structured data-handling and systems skills alongside HR administration fundamentals.'
        },
        {
          q: 'What certifications does Mohamed Abdelrahman Mohamed hold?',
          a: 'He holds an Occupational Health and Safety (HSE) Certificate, giving him foundational knowledge of workplace safety policies, hazard awareness, and employee health compliance.'
        },
        {
          q: 'What is Mohamed’s military service status and availability?',
          a: 'He completed his mandatory Egyptian military service from 2025 to 2026 with Exemplary Conduct (قدوة حسنة) and is available for immediate full-time employment in Giza, Cairo, or hybrid HR roles.'
        },
        {
          q: 'How can recruiters contact Mohamed or download his CV?',
          a: 'Recruiters can reach him directly by phone or WhatsApp at +20 111 096 8855, via email at mohamed0101618411424@gmail.com, or download his ATS-formatted English and Arabic CVs directly from this site.'
        }
      ]
    },
    routeFaqs: {
      about: {
        kicker: 'Candidate Profile Q&A',
        title: 'Key facts about Mohamed’s background & work readiness',
        subtitle: 'Direct answers regarding entry-level HR positioning, work coverage, and availability.',
        items: [
          {
            q: 'Which entry-level HR roles is Mohamed Abdelrahman targeting?',
            a: 'Mohamed is targeting full-time Junior HR Specialist, HR Coordinator, Personnel Administrator, and entry-level Human Resources roles in Giza and Greater Cairo.'
          },
          {
            q: 'Does Mohamed present verified credentials without inflated job claims?',
            a: 'Yes. His profile is transparently built on his 2025 B.Sc. in Management Information Systems (Grade: Good – High), HSE Certificate, and Exemplary Conduct Military Service completion.'
          },
          {
            q: 'When can Mohamed join an HR team for interviews or full-time work?',
            a: 'With academic studies and mandatory military service fully completed (2025–2026), Mohamed is available for immediate interviews and full-time on-site or hybrid onboarding.'
          }
        ]
      },
      qualifications: {
        kicker: 'Credentials & Education Q&A',
        title: 'Verified answers on degree, HSE training & military standing',
        subtitle: 'Clear summary of academic grading, workplace safety certification, and national service discharge.',
        items: [
          {
            q: 'What university degree and graduation grade did Mohamed earn?',
            a: 'He graduated in 2025 from Pharaohs Higher Institute in Giza, Egypt with a Bachelor’s Degree in Management Information Systems (MIS) and a Good (High) grade.'
          },
          {
            q: 'What does the Occupational Health and Safety (HSE) Certificate cover?',
            a: 'The HSE Certificate covers workplace safety standards, hazard identification and prevention awareness, employee health compliance, and safety onboarding support.'
          },
          {
            q: 'What conduct standing is recorded on his military discharge?',
            a: 'He completed mandatory Egyptian Military Service (2025–2026) and received Exemplary Conduct (قدوة حسنة), reflecting discipline and accountability.'
          }
        ]
      },
      skills: {
        kicker: 'Skills & Operations Q&A',
        title: 'Direct overview of HR tools, Excel, and language readiness',
        subtitle: 'Honest summary of administrative HR workflows, technical MIS tooling, and communication languages.',
        items: [
          {
            q: 'Which daily HR and administrative workflows can Mohamed support from day one?',
            a: 'He is prepared to organize digital and physical personnel files, track daily attendance and leave sheets, screen CVs, coordinate interview schedules, and assist with onboarding checklists.'
          },
          {
            q: 'What software and systems readiness does he bring from MIS?',
            a: 'He brings structured proficiency in Microsoft Office Suite (Excel, Word, PowerPoint), accurate data entry, database recordkeeping, professional email correspondence, and readiness for HRIS and ATS platforms.'
          },
          {
            q: 'What are Mohamed’s language proficiency levels?',
            a: 'Arabic is his native language for full professional correspondence and employee relations, alongside entry-level English with familiarity in HR, ATS, MIS terminology, and forms.'
          }
        ]
      }
    },
    contact: {
      kicker: 'Direct Hiring Channels',
      title: 'Ready to join your HR team',
      subtitle:
        'Reach out directly for Junior HR Specialist, HR Coordinator, or Personnel Administration interviews in Giza and Cairo.',
      callLabel: 'Phone Call',
      whatsappLabel: 'WhatsApp Direct',
      emailLabel: 'Email Address',
      locationLabel: 'Location & Coverage',
      copyAction: 'Copy',
      openAction: 'Open',
      cvDownloadsTitle: 'ATS-Formatted CV Suite',
      cvDownloadsSubtitle:
        'Clean, single-column Applicant Tracking System (ATS) documents ready for immediate screening.',
      cvItems: [
        {
          title: 'English ATS CV',
          format: 'PDF Document',
          langBadge: 'EN',
          href: '/cv/Mohamed_Abdelrahman_HR_CV_EN.pdf',
          recommended: true
        },
        {
          title: 'Arabic ATS CV',
          format: 'PDF Document',
          langBadge: 'AR',
          href: '/cv/Mohamed_Abdelrahman_HR_CV_AR.pdf'
        },
        {
          title: 'English Editable CV',
          format: 'Word (.docx)',
          langBadge: 'EN',
          href: '/cv/Mohamed_Abdelrahman_HR_CV_EN.docx'
        },
        {
          title: 'Arabic Editable CV',
          format: 'Word (.docx)',
          langBadge: 'AR',
          href: '/cv/Mohamed_Abdelrahman_HR_CV_AR.docx'
        }
      ],
      composerTitle: 'Recruiter Quick Inquiry Builder',
      composerSubtitle:
        'Compose a pre-filled interview invitation or inquiry and launch it directly via WhatsApp or Email.',
      composerRoleLabel: 'Inquiry Focus',
      composerCompanyLabel: 'Company / Team Name (Optional)',
      composerCompanyPlaceholder: 'e.g., Giza Logistics Co.…',
      composerMessageLabel: 'Message Preview / Note',
      composerMessagePlaceholder: 'Add interview timing, role title, or location details…',
      composerSendWhatsApp: 'Send via WhatsApp',
      composerSendEmail: 'Send via Email',
      composerValidationError: 'Please enter a short message before launching your inquiry.',
      composerDefaultMessage:
        'Hello Mohamed, we reviewed your HR portfolio and would like to connect regarding an entry-level Human Resources opportunity.'
    },
    footer: {
      tagline:
        '2025 MIS Graduate (Good – High) · HSE Certified · Military Service Completed (Exemplary Conduct). Ready for Junior HR roles in Giza & Cairo.',
      quickLinksTitle: 'Portfolio Pages',
      credentialsTitle: 'ATS CV Downloads',
      directTitle: 'Direct Contact',
      copyright: 'Mohamed Abdelrahman Mohamed · Junior HR Specialist Portfolio · Giza, Egypt'
    },
    errorPage: {
      badge: 'Page Not Found',
      notFoundTitle: 'This portfolio page could not be located.',
      notFoundDesc:
        'The link may be outdated or mistyped. You can return to the portfolio overview or jump directly to CV downloads and contact details.',
      genericTitle: 'Something unexpected interrupted this view.',
      backHome: 'Return to Overview',
      goContact: 'Contact & Download CV'
    }
  },
  ar: {
    lang: 'ar',
    dir: 'rtl',
    siteName: 'محمد عبدالرحمن محمد — أخصائي موارد بشرية مبتدئ',
    name: 'محمد عبدالرحمن محمد',
    shortName: 'محمد عبدالرحمن',
    monogram: 'MA',
    portraitUrl: '/images/mohamed-portrait.jpg',
    portraitAlt:
      'صورة شخصية لمحمد عبدالرحمن محمد بالبدلة الرسمية — أخصائي موارد بشرية مبتدئ وخريج نظم معلومات إدارية 2025',
    role: 'أخصائي موارد بشرية مبتدئ',
    targetRoles: [
      'أخصائي موارد بشرية مبتدئ',
      'منسق موارد بشرية',
      'أخصائي شؤون عاملين (حديث التخرج)',
      'موارد بشرية (مستوى مبتدئ)'
    ],
    availability: 'متاح للعمل بدوام كامل فوراً',
    location: 'الجيزة، مصر',
    workAreas: 'الجيزة والقاهرة الكبرى (حضوري / هجين)',
    phoneDisplay: '+20 111 096 8855',
    phoneHref: 'tel:+201110968855',
    whatsappHref: 'https://wa.me/201110968855',
    email: 'mohamed0101618411424@gmail.com',
    militaryLabel: 'الموقف من التجنيد',
    militaryValue: 'أدى الخدمة العسكرية (2025 – 2026) — قدوة حسنة',
    skipToContent: 'الانتقال إلى المحتوى الرئيسي',
    routes: {
      home: {
        path: '/',
        metaTitle: 'محمد عبدالرحمن محمد — أخصائي موارد بشرية مبتدئ | نظم معلومات',
        metaDescription:
          'الموقع الرسمي لمحمد عبدالرحمن محمد، خريج نظم معلومات إدارية 2025 (جيد مرتفع)، شهادة صحة وسلامة مهنية، وأتم الخدمة العسكرية قدوة حسنة. متاح في الجيزة والقاهرة.',
        ogImage: '/images/og-home-ar.jpg',
        ogImageAlt: 'محمد عبدالرحمن محمد — أخصائي موارد بشرية مبتدئ وخريج نظم معلومات إدارية 2025',
        breadcrumbLabel: 'نظرة عامة'
      },
      about: {
        path: '/about',
        metaTitle: 'نبذة عن محمد عبدالرحمن — الموارد البشرية ونظم المعلومات',
        metaDescription:
          'تعرف على كيف يجمع محمد عبدالرحمن بين بكالوريوس نظم المعلومات الإدارية 2025 وشهادة السلامة المهنية والخدمة العسكرية قدوة حسنة للعمل في الموارد البشرية.',
        ogImage: '/images/og-about-ar.jpg',
        ogImageAlt: 'نبذة عن محمد عبدالرحمن محمد — خلفية الموارد البشرية ونظم المعلومات',
        breadcrumbLabel: 'نبذة عني'
      },
      qualifications: {
        path: '/qualifications',
        metaTitle: 'المؤهلات والشهادات — محمد عبدالرحمن (MIS و HSE)',
        metaDescription:
          'المؤهل العلمي الموثق: بكالوريوس نظم معلومات إدارية 2025 من معهد الفراعنة العالي بتقدير جيد مرتفع، شهادة الصحة والسلامة المهنية، وإنهاء الخدمة العسكرية.',
        ogImage: '/images/og-qualifications-ar.jpg',
        ogImageAlt: 'المؤهل العلمي والشهادات والموقف من التجنيد لمحمد عبدالرحمن محمد',
        breadcrumbLabel: 'المؤهلات'
      },
      skills: {
        path: '/skills',
        metaTitle: 'مهارات الموارد البشرية والنظم — محمد عبدالرحمن محمد',
        metaDescription:
          'استعرض مهارات محمد عبدالرحمن في أساسيات الموارد البشرية، وإدارة ملفات الموظفين، وExcel وأنظمة HRIS وATS، ومعايير الصحة والسلامة المهنية HSE.',
        ogImage: '/images/og-skills-ar.jpg',
        ogImageAlt: 'المهارات والكفاءات الأساسية في الموارد البشرية ونظم المعلومات',
        breadcrumbLabel: 'المهارات'
      },
      contact: {
        path: '/contact',
        metaTitle: 'التواصل وتحميل السيرة الذاتية ATS — محمد عبدالرحمن',
        metaDescription:
          'تواصل مباشرة مع محمد عبدالرحمن محمد عبر الهاتف أو واتساب أو البريد الإلكتروني وحمل السيرة الذاتية المتوافقة مع ATS بالعربية والإنجليزية بصيغتي PDF و Word.',
        ogImage: '/images/og-contact-ar.jpg',
        ogImageAlt: 'التواصل المباشر وتحميل السيرة الذاتية لمحمد عبدالرحمن محمد',
        breadcrumbLabel: 'تواصل'
      }
    },
    nav: {
      home: 'نظرة عامة',
      about: 'نبذة عني',
      qualifications: 'المؤهلات',
      skills: 'المهارات',
      contact: 'تواصل',
      downloadCv: 'السيرة الذاتية',
      switchLangLabel: 'English',
      openMenu: 'فتح قائمة التنقل',
      closeMenu: 'إغلاق قائمة التنقل',
      mobileNavTitle: 'التنقل في الموقع'
    },
    hero: {
      eyebrow: 'الجيزة والقاهرة، مصر · متاح للعمل فوراً',
      headline: 'عمليات موارد بشرية منظمة مدعومة بنظم المعلومات الإدارية والسلامة المهنية.',
      summary:
        'خريج بكالوريوس نظم معلومات إدارية دفعة 2025 من معهد الفراعنة العالي بتقدير جيد مرتفع، وحاصل على شهادة الصحة والسلامة المهنية (HSE)، وأنهيت الخدمة العسكرية بتقدير قدوة حسنة. جاهز لدعم إدارة ملفات الموظفين وتنسيق التوظيف ومتابعة الحضور بدقة من اليوم الأول.',
      primaryCta: 'تحميل السيرة الذاتية (PDF)',
      secondaryCta: 'تواصل مباشرة',
      exploreSkillsCta: 'استعراض الجاهزية المهنية',
      dossierLabel: 'ملف المرشح الموثق',
      dossierTitle: 'محمد عبدالرحمن محمد',
      dossierSubtitle: 'أخصائي موارد بشرية مبتدئ · نظم معلومات وسلامة مهنية',
      copyEmailLabel: 'نسخ البريد الإلكتروني',
      copyPhoneLabel: 'نسخ رقم الهاتف',
      copiedLabel: 'تم النسخ إلى الحافظة',
      facts: [
        { label: 'المؤهل العلمي', value: 'بكالوريوس نظم معلومات إدارية (2025)' },
        { label: 'المعهد والتقدير', value: 'معهد الفراعنة العالي · جيد مرتفع', accent: true },
        { label: 'الشهادة المهنية', value: 'شهادة الصحة والسلامة المهنية (HSE)' },
        { label: 'الموقف من التجنيد', value: 'أدى الخدمة (2025–2026) · قدوة حسنة', accent: true },
        { label: 'نطاق العمل', value: 'الجيزة والقاهرة الكبرى، مصر' },
        { label: 'اللغات', value: 'العربية (اللغة الأم) · الإنجليزية (مستوى مبتدئ)' }
      ]
    },
    pillars: {
      kicker: 'لماذا هذا التكامل',
      title: 'ثلاث ركائز موثقة لعمل موارد بشرية دقيق ومنضبط',
      subtitle:
        'تعتمد فرق الموارد البشرية في المستوى المبتدئ على الدقة، السرية، والالتزام بالمتابعة. خلفيتي الأكاديمية والمهنية والعسكرية تكمل بعضها البعض.',
      items: [
        {
          id: 'mis-precision',
          badge: 'بكالوريوس MIS · جيد مرتفع',
          title: 'انضباط النظم والبيانات',
          summary:
            'تأهيل أكاديمي في نظم المعلومات الإدارية لحفظ ملفات الموظفين، وجداول الحضور، وقواعد البيانات بصورة منظمة وخالية من الأخطاء.',
          icon: 'database',
          points: [
            'دقة إدخال البيانات وتنظيم السجلات',
            'إجادة برامج أوفيس (Excel و Word و PowerPoint)',
            'استعداد سريع للعمل على أنظمة HRIS و ATS'
          ]
        },
        {
          id: 'hr-coordination',
          badge: 'جاهزية الموارد البشرية',
          title: 'دعم الأفراد والعمليات',
          summary:
            'التركيز على البنية الإدارية الأساسية للموارد البشرية: فرز السير الذاتية، تنسيق المقابلات، تهيئة الموظفين الجدد، ودعم علاقات العاملين.',
          icon: 'users',
          points: [
            'تنظيم وأرشفة ملفات الموظفين بسرية تامة',
            'دعم التوظيف وتنسيق مواعيد المقابلات',
            'متابعة الحضور والانصراف والإجازات'
          ]
        },
        {
          id: 'hse-service',
          badge: 'شهادة HSE + قدوة حسنة',
          title: 'الالتزام بالسلامة والاعتمادية',
          summary:
            'الجمع بين الوعي بالصحة والسلامة المهنية والانضباط المكتسب من الخدمة العسكرية (2025–2026 بتقدير قدوة حسنة) مع تفرغ كامل فوري.',
          icon: 'shield-check',
          points: [
            'الوعي بالمخاطر وسياسات السلامة في بيئة العمل',
            'أخلاقيات عمل قوية والتزام بالمواعيد',
            'لا توجد أي التزامات دراسية أو تجنيدية'
          ]
        }
      ]
    },
    qualifications: {
      kicker: 'الخلفية الموثقة',
      title: 'المؤهل العلمي والشهادات والموقف من التجنيد',
      subtitle:
        'سجل أكاديمي موثق وتدريب متخصص في السلامة المهنية وإنهاء كامل للخدمة العسكرية مع جاهزية فورية للعمل.',
      educationHeading: 'المؤهل الجامعي',
      degree: 'بكالوريوس نظم معلومات إدارية (MIS)',
      institution: 'معهد الفراعنة العالي — الجيزة، مصر',
      gradYear: 'دفعة 2025',
      gradeLabel: 'التقدير العام',
      gradeValue: 'جيد مرتفع',
      educationHighlights: [
        'أساسيات نظم المعلومات الإدارية وتنظيم قواعد البيانات',
        'تنظيم سير العمل الإداري وإعداد التقارير عبر Excel',
        'التخرج في عام 2025 بتقدير عام جيد مرتفع'
      ],
      certHeading: 'شهادة مهنية',
      certTitle: 'شهادة الصحة والسلامة المهنية (HSE)',
      certIssuerNote: 'التدريب على السلامة والالتزام في بيئة العمل',
      certDesc:
        'التدريب على أساسيات السلامة في بيئة العمل، والتعرف على المخاطر المهنية، والالتزام بمعايير حماية وصحة الموظفين.',
      certHighlights: [
        'دعم توعية الموظفين بسياسات السلامة المهنية',
        'التعرف المبكر على المخاطر والإبلاغ الوقائي',
        'الالتزام بحماية صحة وسلامة العاملين وسرية البيانات'
      ],
      militaryHeading: 'الخدمة الوطنية',
      militaryTitle: 'أدى الخدمة العسكرية كاملة',
      militaryPeriod: '2025 – 2026',
      militaryBadge: 'قدوة حسنة',
      militaryDesc:
        'إنهاء الخدمة العسكرية الإلزامية (2025–2026) بتقدير قدوة حسنة، مما يؤكد الانضباط والقدرة على العمل الجماعي والالتحاق الفوري بدوام كامل.',
      militaryHighlights: [
        'إتمام الخدمة العسكرية المصرية بالكامل',
        'الحصول على شهادة قدوة حسنة',
        'تفرغ كامل وفوري للعمل في الجيزة أو القاهرة'
      ],
      timelineTitle: 'المسار الزمني الموثق',
      timelineSubtitle: 'تدرج واضح وموثق من الدراسة الجامعية إلى الشهادة المهنية والخدمة الوطنية وصولاً للموارد البشرية.',
      timeline: [
        {
          period: '2025',
          status: 'الإنجاز الأكاديمي',
          title: 'بكالوريوس نظم معلومات إدارية (MIS)',
          organization: 'معهد الفراعنة العالي — الجيزة، مصر',
          detail:
            'إتمام الدراسة الجامعية في نظم المعلومات الإدارية، وبناء قاعدة متينة في تنظيم السجلات وقواعد البيانات وبرامج مايكروسوفت أوفيس.',
          highlight: 'التقدير العام: جيد مرتفع'
        },
        {
          period: 'شهادة معتمدة',
          status: 'التأهيل المهني',
          title: 'شهادة الصحة والسلامة المهنية (HSE)',
          organization: 'تدريب السلامة والالتزام في بيئة العمل',
          detail:
            'الحصول على شهادة الصحة والسلامة المهنية لتعزيز الفهم العملي لمعايير السلامة والوعي بالمخاطر وحماية الموظفين.',
          highlight: 'تأهيل للالتزام والسلامة'
        },
        {
          period: '2025 – 2026',
          status: 'الخدمة الوطنية',
          title: 'إنهاء الخدمة العسكرية المصرية',
          organization: 'القوات المسلحة — أداء كامل للخدمة',
          detail:
            'إتمام فترة التجنيد بنجاح والحصول على تقدير قدوة حسنة، مع تعزيز مهارات إدارة الوقت وتحمل المسؤولية والعمل الجماعي.',
          highlight: 'تقدير قدوة حسنة'
        },
        {
          period: 'الآن',
          status: 'متاح فوراً',
          title: 'باحث عن فرصة أخصائي موارد بشرية مبتدئ / منسق',
          organization: 'الجيزة والقاهرة الكبرى، مصر',
          detail:
            'جاهز للانضمام فوراً إلى فريق موارد بشرية بدوام كامل للمساهمة في شؤون العاملين، وتنسيق التوظيف، ومتابعة الحضور، والالتزام بالسلامة.',
          highlight: 'تفرغ كامل وفوري'
        }
      ]
    },
    skills: {
      kicker: 'مصفوفة الكفاءات',
      title: 'المهارات والكفاءات الأساسية والجاهزية العملية',
      subtitle:
        'جاهزية عملية عبر أساسيات الموارد البشرية ونظم المعلومات الإدارية والالتزام بالسلامة والمهارات الشخصية.',
      filterAll: 'جميع الكفاءات',
      groups: [
        {
          id: 'hr',
          title: 'أساسيات الموارد البشرية',
          subtitle: 'إدارة ملفات العاملين ودعم التوظيف ومتابعة دورة حياة الموظف.',
          icon: 'users',
          items: [
            'تنظيم وإدارة ملفات الموظفين',
            'دعم عمليات التوظيف وفرز السير الذاتية',
            'تنسيق المقابلات الشخصية',
            'المساعدة في تهيئة الموظفين الجدد',
            'متابعة الحضور والانصراف والإجازات',
            'دعم علاقات الموظفين'
          ]
        },
        {
          id: 'systems',
          title: 'المهارات التقنية ونظم المعلومات',
          subtitle: 'تنظيم السجلات الرقمية وأدوات المكتب والاستعداد لأنظمة الموارد البشرية.',
          icon: 'database',
          items: [
            'نظم المعلومات الإدارية (MIS)',
            'الاستعداد للعمل على أنظمة HRIS و ATS',
            'برامج مايكروسوفت أوفيس (Excel و Word و PowerPoint)',
            'دقة إدخال البيانات',
            'إدارة السجلات وقواعد البيانات',
            'المراسلات الرسمية عبر البريد الإلكتروني'
          ]
        },
        {
          id: 'compliance',
          title: 'الالتزام والصحة والسلامة',
          subtitle: 'سياسات السلامة المهنية والسرية التامة لبيانات الموظفين.',
          icon: 'shield-check',
          items: [
            'الصحة والسلامة المهنية (HSE)',
            'سياسات السلامة في مكان العمل',
            'السرية وحماية خصوصية البيانات',
            'الوعي بالمخاطر المهنية'
          ]
        },
        {
          id: 'personal',
          title: 'المهارات الشخصية والمهنية',
          subtitle: 'عادات عمل منضبطة نابعة من الالتزام الأكاديمي والخدمة العسكرية.',
          icon: 'briefcase',
          items: [
            'الانضباط وأخلاقيات العمل القوية',
            'الدقة والانتباه للتفاصيل',
            'العمل الجماعي ومهارات التواصل',
            'إدارة الوقت',
            'سرعة التعلم'
          ]
        }
      ],
      languagesTitle: 'إجادة اللغات',
      languagesSubtitle: 'جاهزية التواصل باللغتين في بيئة العمل المصرية.',
      languages: [
        {
          name: 'اللغة العربية',
          level: 'اللغة الأم',
          note: 'إجادة تامة في المراسلات الرسمية، والتواصل مع الموظفين، ومتابعة مستندات العمل.'
        },
        {
          name: 'اللغة الإنجليزية',
          level: 'مستوى مبتدئ',
          note: 'إلمام عملي بمصطلحات الموارد البشرية وأنظمة ATS و MIS ونماذج البريد الإلكتروني.'
        }
      ],
      workflowsKicker: 'جاهزية اليوم الأول',
      workflowsTitle: 'كيف أدعم فريق الموارد البشرية منذ اليوم الأول',
      workflowsSubtitle:
        'مسارات عمل عملية مبنية بصدق على تخصص نظم المعلومات الإدارية وشهادة السلامة المهنية ومهارات الموارد البشرية دون أي مبالغة أو ادعاء خبرات غير حقيقية.',
      workflows: [
        {
          id: 'personnel-records',
          tag: 'نظم معلومات + شؤون عاملين',
          title: 'تنظيم ملفات الموظفين وقواعد البيانات',
          foundation: 'مبني على بكالوريوس MIS والوعي بخصوصية البيانات',
          description:
            'ترتيب الملفات الورقية والرقمية للموظفين، ومراجعة استيفاء مسوغات التعيين، والحفاظ على سجلات العاملين دقيقة ومنظمة وسهلة الاسترجاع.',
          deliverables: [
            'قوائم تدقيق منظمة لمستندات التعيين',
            'تحديث دقيق لبيانات Excel وأنظمة HRIS',
            'حفظ سرية وخصوصية ملفات العاملين'
          ],
          icon: 'file-text'
        },
        {
          id: 'recruitment-coord',
          tag: 'دعم التوظيف',
          title: 'فرز السير الذاتية وتنسيق المقابلات',
          foundation: 'مبني على الجاهزية لأنظمة ATS وإدارة الوقت',
          description:
            'مساعدة فريق التوظيف في تنظيم طلبات المتقدمين، ومتابعة مراحل الترشيح، وجدولة المقابلات الشخصية بدقة، والتواصل المهني مع المرشحين.',
          deliverables: [
            'جداول متابعة منظمة للمرشحين',
            'تنسيق دقيق لمواعيد المقابلات',
            'مراسلات مهنية واضحة عبر البريد والهاتف'
          ],
          icon: 'calendar'
        },
        {
          id: 'attendance-onboarding',
          tag: 'عمليات الموارد البشرية',
          title: 'متابعة الحضور وتهيئة الموظفين الجدد',
          foundation: 'مبني على دقة Excel والانتباه للتفاصيل',
          description:
            'مراجعة سجلات الحضور والانصراف والإجازات قبل إقفال الشهر، مع المساهمة في تجهيز ملفات ومتطلبات استقبال الموظفين الجدد بسلاسة.',
          deliverables: [
            'سجلات مراجعة يومية للحضور والإجازات',
            'متابعة مستندات التهيئة للموظفين الجدد',
            'استجابة منظمة لاستفسارات العاملين اليومية'
          ],
          icon: 'clock'
        },
        {
          id: 'hse-compliance',
          tag: 'السلامة والالتزام',
          title: 'دعم سياسات الصحة والسلامة المهنية',
          foundation: 'مبني على شهادة HSE وتقدير قدوة حسنة',
          description:
            'ربط التهيئة الإدارية بالوعي بالسلامة المهنية عبر المساعدة في نشر تعليمات الأمان، ورصد المخاطر المحتملة، وحفظ سجلات السلامة.',
          deliverables: [
            'دعم التعريف بسياسات السلامة للجدد',
            'توثيق الملاحظات المتعلقة بمخاطر العمل',
            'التزام تام باللوائح والمعايير الداخلية'
          ],
          icon: 'shield-check'
        }
      ]
    },
    aboutPage: {
      kicker: 'الملف التعريفي للمرشح',
      title: 'أساس من الانضباط، وتنظيم النظم، والاهتمام ببيئة العمل.',
      subtitle:
        'كيف يتعامل خريج نظم معلومات إدارية دفعة 2025 مع العمل الإداري للموارد البشرية بدقة واعتمادية واستعداد للتطور.',
      narrativeTitle: 'الرؤية المهنية',
      narrativeParagraphs: [
        'تعتمد إدارة الموارد البشرية الحديثة على الانضباط التشغيلي بقدر اعتمادها على التواصل الإنساني؛ فكل دورة توظيف، أو ملف موظف، أو كشف حضور وانصراف يرتكز على دقة البيانات وسرعة المتابعة.',
        'من خلال حصولي على بكالوريوس نظم المعلومات الإدارية من معهد الفراعنة العالي دفعة 2025 بتقدير جيد مرتفع، اكتسبت منهجية عملية في تنظيم قواعد البيانات وإعداد جداول Excel وإدارة السجلات الإدارية بأقل نسبة خطأ.',
        'وإلى جانب الخلفية التقنية، حصلت على شهادة الصحة والسلامة المهنية (HSE) وأتممت الخدمة العسكرية المصرية (2025–2026) بتقدير قدوة حسنة. أنا الآن متاح للالتحاق الفوري بوظيفة أخصائي موارد بشرية مبتدئ أو منسق موارد بشرية أو شؤون عاملين في الجيزة والقاهرة.'
      ],
      positioningTitle: 'الوضوح والمصداقية',
      positioningNote:
        'بصفتي حديث التخرج في بداية مساري المهني بالموارد البشرية، يعرض هذا الموقع فقط المؤهلات والشهادات والموقف التجنيدي الفعلي والجاهزية العملية دون أي مسميات وظيفية أو خبرات مصطنعة.',
      targetRolesTitle: 'الوظائف المستهدفة (مستوى مبتدئ)',
      readinessChecksTitle: 'معلومات التعيين المباشرة',
      readinessChecks: [
        { label: 'التفرغ', value: 'متاح للعمل بدوام كامل فوراً' },
        { label: 'مناطق العمل', value: 'الجيزة والقاهرة الكبرى، مصر' },
        { label: 'الموقف من التجنيد', value: 'أدى الخدمة (2025–2026) · قدوة حسنة' },
        { label: 'صيغ السيرة الذاتية', value: 'العربية والإنجليزية (PDF + Word)' }
      ]
    },
    faq: {
      kicker: 'أسئلة التوظيف السريعة',
      title: 'إجابات مباشرة لمسؤولي الموارد البشرية وأنظمة التوظيف',
      subtitle:
        'معلومات موثقة ومختصرة حول المؤهل العلمي، الشهادات، الموقف من التجنيد، ووسائل التواصل.',
      items: [
        {
          q: 'من هو محمد عبدالرحمن محمد؟',
          a: 'محمد عبدالرحمن محمد خريج بكالوريوس نظم معلومات إدارية دفعة 2025 من معهد الفراعنة العالي بالجيزة بتقدير جيد مرتفع، يسعى للعمل في مجال الموارد البشرية (أخصائي موارد بشرية مبتدئ / منسق شؤون عاملين).'
        },
        {
          q: 'كيف يدعم تخصص نظم المعلومات الإدارية العمل في الموارد البشرية؟',
          a: 'تعتمد إدارة الموارد البشرية الحديثة على دقة ملفات الموظفين، متابعة الحضور والإجازات، تقارير Excel، وأنظمة HRIS و ATS؛ وهو ما يمنحه تخصص نظم المعلومات الإدارية بجانب أساسيات شؤون العاملين.'
        },
        {
          q: 'ما الشهادات التي يحملها محمد عبدالرحمن محمد؟',
          a: 'حاصل على شهادة الصحة والسلامة المهنية (HSE)، مما يؤهله لفهم سياسات السلامة في بيئة العمل والالتزام بمعايير حماية الموظفين.'
        },
        {
          q: 'ما الموقف من التجنيد ومدى التفرغ للعمل؟',
          a: 'أدى الخدمة العسكرية كاملة من 2025 إلى 2026 بتقدير قدوة حسنة، ومتاح للالتحاق بالعمل بدوام كامل فوراً في الجيزة أو القاهرة.'
        },
        {
          q: 'كيف يمكن التواصل معه أو تحميل سيرته الذاتية؟',
          a: 'يمكن التواصل مباشرة عبر الهاتف أو واتساب على الرقم +20 111 096 8855، أو البريد الإلكتروني mohamed0101618411424@gmail.com، أو تحميل السيرة الذاتية المتوافقة مع ATS باللغتين العربية والإنجليزية من هذا الموقع.'
        }
      ]
    },
    routeFaqs: {
      about: {
        kicker: 'أسئلة الملف التعريفي',
        title: 'حقائق مباشرة حول التوجه المهني والتفرغ للعمل',
        subtitle: 'إجابات واضحة حول المسميات الوظيفية المستهدفة ونطاق العمل في الجيزة والقاهرة.',
        items: [
          {
            q: 'ما المسميات الوظيفية التي يستهدفها محمد عبدالرحمن محمد؟',
            a: 'يستهدف العمل بدوام كامل في وظائف أخصائي موارد بشرية مبتدئ، منسق موارد بشرية، أو أخصائي شؤون عاملين في الجيزة والقاهرة الكبرى.'
          },
          {
            q: 'هل يعرض الموقع مؤهلات موثقة دون خبرات مصطنعة؟',
            a: 'نعم، يرتكز الملف على المؤهلات الحقيقية فقط: بكالوريوس نظم المعلومات الإدارية 2025 بتقدير جيد مرتفع، شهادة HSE، وإنهاء الخدمة العسكرية قدوة حسنة.'
          },
          {
            q: 'متى يمكنه الانضمام إلى فريق العمل وإجراء المقابلات؟',
            a: 'بعد إتمام الدراسة والخدمة العسكرية كاملة (2025–2026)، محمد متاح للمقابلات المباشرة والالتحاق الفوري بدوام كامل حضوري أو هجين.'
          }
        ]
      },
      qualifications: {
        kicker: 'أسئلة المؤهلات والشهادات',
        title: 'إجابات موثقة حول الدرجة العلمية والسلامة المهنية والتجنيد',
        subtitle: 'ملخص دقيق للتقدير الجامعي، شهادة الصحة والسلامة المهنية HSE، والموقف من التجنيد.',
        items: [
          {
            q: 'ما المؤهل الجامعي والتقدير الحاصل عليه؟',
            a: 'حاصل على بكالوريوس نظم المعلومات الإدارية من معهد الفراعنة العالي بالجيزة دفعة 2025 بتقدير عام جيد مرتفع.'
          },
          {
            q: 'ماذا تشمل شهادة الصحة والسلامة المهنية (HSE)؟',
            a: 'تشمل معايير السلامة في بيئة العمل، التعرف على المخاطر والوقاية منها، ودعم الالتزام بإجراءات حماية وصحة الموظفين.'
          },
          {
            q: 'ما الموقف التجنيدي والتقدير المسجل عند إنهاء الخدمة؟',
            a: 'أتم الخدمة العسكرية الإلزامية (2025–2026) وحصل على شهادة قدوة حسنة، مما يتيح تفرغاً كاملاً للعمل الفوري.'
          }
        ]
      },
      skills: {
        kicker: 'أسئلة المهارات والجاهزية',
        title: 'نظرة مباشرة على أدوات العمل والمهارات واللغات',
        subtitle: 'توضيح واقعي للمهام الإدارية اليومية والمهارات التقنية ومستوى اللغات.',
        items: [
          {
            q: 'ما المهام الإدارية التي يمكنه دعمها في الموارد البشرية منذ اليوم الأول؟',
            a: 'تنظيم ملفات الموظفين الورقية والرقمية، متابعة كشوف الحضور والإجازات، فرز السير الذاتية، تنسيق جداول المقابلات، ودعم تهيئة الموظفين الجدد.'
          },
          {
            q: 'ما المهارات التقنية والبرامج المكتبية التي يجيدها؟',
            a: 'برامج Microsoft Office (Excel, Word, PowerPoint)، إدخال البيانات بدقة، تنظيم السجلات وقواعد البيانات، المراسلات الرسمية، والاستعداد لأنظمة HRIS و ATS.'
          },
          {
            q: 'ما مستوى إجادة اللغتين العربية والإنجليزية؟',
            a: 'اللغة العربية هي اللغة الأم لإدارة شؤون العاملين والمراسلات، مع مستوى مبتدئ في اللغة الإنجليزية وإلمام بمصطلحات HR و MIS و ATS.'
          }
        ]
      }
    },
    contact: {
      kicker: 'قنوات التوظيف المباشرة',
      title: 'جاهز للانضمام إلى فريق الموارد البشرية',
      subtitle:
        'للتواصل المباشر بشأن مقابلات وظائف أخصائي موارد بشرية مبتدئ أو منسق موارد بشرية أو شؤون عاملين في الجيزة والقاهرة.',
      callLabel: 'اتصال هاتفي',
      whatsappLabel: 'واتساب مباشر',
      emailLabel: 'البريد الإلكتروني',
      locationLabel: 'الموقع ونطاق العمل',
      copyAction: 'نسخ',
      openAction: 'فتح',
      cvDownloadsTitle: 'حزمة السير الذاتية (متوافقة مع ATS)',
      cvDownloadsSubtitle:
        'ملفات احترافية منسقة بعمود واحد لتوافق أنظمة فرز السير الذاتية والاطلاع السريع.',
      cvItems: [
        {
          title: 'السيرة الذاتية بالعربية',
          format: 'ملف PDF',
          langBadge: 'AR',
          href: '/cv/Mohamed_Abdelrahman_HR_CV_AR.pdf',
          recommended: true
        },
        {
          title: 'السيرة الذاتية بالإنجليزية',
          format: 'ملف PDF',
          langBadge: 'EN',
          href: '/cv/Mohamed_Abdelrahman_HR_CV_EN.pdf'
        },
        {
          title: 'السيرة الذاتية بالعربية (قابلة للتعديل)',
          format: 'ملف Word (.docx)',
          langBadge: 'AR',
          href: '/cv/Mohamed_Abdelrahman_HR_CV_AR.docx'
        },
        {
          title: 'السيرة الذاتية بالإنجليزية (قابلة للتعديل)',
          format: 'ملف Word (.docx)',
          langBadge: 'EN',
          href: '/cv/Mohamed_Abdelrahman_HR_CV_EN.docx'
        }
      ],
      composerTitle: 'منشئ رسالة التوظيف السريعة',
      composerSubtitle:
        'جهز رسالة دعوة لمقابلة أو استفسار وأرسلها مباشرة عبر واتساب أو البريد الإلكتروني.',
      composerRoleLabel: 'الوظيفة أو الموضوع',
      composerCompanyLabel: 'اسم الشركة أو الفريق (اختياري)',
      composerCompanyPlaceholder: 'مثال: شركة الجيزة للخدمات…',
      composerMessageLabel: 'نص الرسالة',
      composerMessagePlaceholder: 'أضف تفاصيل المسمى الوظيفي أو موعد المقابلة أو الموقع…',
      composerSendWhatsApp: 'إرسال عبر واتساب',
      composerSendEmail: 'إرسال عبر البريد الإلكتروني',
      composerValidationError: 'يرجى كتابة رسالة قصيرة قبل الإرسال.',
      composerDefaultMessage:
        'مرحباً محمد، اطلعنا على ملفك التعريفي في الموارد البشرية ونود التواصل معك بخصوص فرصة عمل في مجال الموارد البشرية.'
    },
    footer: {
      tagline:
        'خريج نظم معلومات إدارية 2025 (جيد مرتفع) · شهادة HSE · أدى الخدمة العسكرية (قدوة حسنة). متاح لوظائف الموارد البشرية في الجيزة والقاهرة.',
      quickLinksTitle: 'أقسام الموقع',
      credentialsTitle: 'تحميل السيرة الذاتية',
      directTitle: 'التواصل المباشر',
      copyright: 'محمد عبدالرحمن محمد · الموقع التعريفي للموارد البشرية · الجيزة، مصر'
    },
    errorPage: {
      badge: 'الصفحة غير موجودة',
      notFoundTitle: 'تعذر العثور على هذه الصفحة في الموقع.',
      notFoundDesc:
        'قد يكون الرابط غير صحيح أو تم تحديثه. يمكنك العودة إلى الصفحة الرئيسية أو الانتقال مباشرة إلى صفحة التواصل وتحميل السيرة الذاتية.',
      genericTitle: 'حدث خطأ غير متوقع أثناء عرض هذه الصفحة.',
      backHome: 'العودة للرئيسية',
      goContact: 'التواصل وتحميل السيرة الذاتية'
    }
  }
}
