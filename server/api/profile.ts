import { defineEventHandler } from 'h3'
import { PROFILE_DATA } from '../../data/profile'

const SITE_ORIGIN = 'https://mohamed-abdelrahman-hr.vercel.app'

export default defineEventHandler(() => {
  return {
    schemaVersion: '1.2',
    entity: 'Person',
    updatedAt: '2026-12-06',
    portrait: {
      url: `${SITE_ORIGIN}/images/mohamed-portrait.jpg`,
      width: 600,
      height: 800,
      altEn: PROFILE_DATA.en.portraitAlt,
      altAr: PROFILE_DATA.ar.portraitAlt
    },
    ogImages: {
      en: {
        home: `${SITE_ORIGIN}${PROFILE_DATA.en.routes.home.ogImage}`,
        about: `${SITE_ORIGIN}${PROFILE_DATA.en.routes.about.ogImage}`,
        qualifications: `${SITE_ORIGIN}${PROFILE_DATA.en.routes.qualifications.ogImage}`,
        skills: `${SITE_ORIGIN}${PROFILE_DATA.en.routes.skills.ogImage}`,
        contact: `${SITE_ORIGIN}${PROFILE_DATA.en.routes.contact.ogImage}`
      },
      ar: {
        home: `${SITE_ORIGIN}${PROFILE_DATA.ar.routes.home.ogImage}`,
        about: `${SITE_ORIGIN}${PROFILE_DATA.ar.routes.about.ogImage}`,
        qualifications: `${SITE_ORIGIN}${PROFILE_DATA.ar.routes.qualifications.ogImage}`,
        skills: `${SITE_ORIGIN}${PROFILE_DATA.ar.routes.skills.ogImage}`,
        contact: `${SITE_ORIGIN}${PROFILE_DATA.ar.routes.contact.ogImage}`
      }
    },
    candidate: {
      nameEn: 'Mohamed Abdelrahman Mohamed',
      nameAr: 'محمد عبدالرحمن محمد',
      targetRole: 'Junior HR Specialist / Entry-Level Human Resources',
      targetRoles: PROFILE_DATA.en.targetRoles,
      location: 'Giza, Egypt',
      workAreas: 'Giza & Greater Cairo (On-site / Hybrid)',
      phone: '+20 111 096 8855',
      email: 'mohamed0101618411424@gmail.com',
      availability: 'Immediate full-time',
      education: {
        degree: 'Bachelor of Management Information Systems (MIS)',
        institution: 'Pharaohs Higher Institute',
        graduationYear: 2025,
        grade: 'Good (High) / جيد مرتفع'
      },
      certifications: [
        'Occupational Health and Safety Certificate (HSE) / شهادة الصحة والسلامة المهنية'
      ],
      militaryService: {
        status: 'Completed',
        period: '2025 - 2026',
        conduct: 'Exemplary Conduct / قدوة حسنة'
      },
      languages: {
        arabic: 'Native',
        english: 'Entry-Level'
      },
      skills: PROFILE_DATA.en.skills.groups.map((g) => ({
        category: g.title,
        items: g.items
      })),
      cvDownloads: PROFILE_DATA.en.contact.cvItems
    },
    routes: {
      en: ['/', '/about', '/qualifications', '/skills', '/contact'],
      ar: ['/ar', '/ar/about', '/ar/qualifications', '/ar/skills', '/ar/contact']
    },
    locales: {
      en: {
        faq: PROFILE_DATA.en.faq.items,
        routeFaqs: PROFILE_DATA.en.routeFaqs
      },
      ar: {
        faq: PROFILE_DATA.ar.faq.items,
        routeFaqs: PROFILE_DATA.ar.routeFaqs
      }
    }
  }
})
