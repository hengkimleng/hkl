/*
 * i18n.js — bilingual (English / Khmer) text dictionary and helpers
 * used by both index.html (marketing site) and app.html (clinic app demo).
 */

const translations = {
  en: {
    "brand.name": "QlinicOS Dental",
    "brand.tagline": "Smart Dental Clinic System",

    // ---- Nav ----
    "nav.home": "Home",
    "nav.features": "Features",
    "nav.services": "Services",
    "nav.modules": "Modules",
    "nav.pricing": "Pricing",
    "nav.contact": "Contact",
    "nav.openApp": "Open Live Demo",
    "nav.lang": "ខ្មែរ",

    // ---- Hero ----
    "hero.title": "An intelligent dental clinic system made for Cambodia, built for the world.",
    "hero.subtitle": "AI-powered dental clinic management to improve care quality and clinical efficiency.",
    "hero.ctaDemo": "Try Live Demo",
    "hero.ctaPricing": "See Pricing",
    "hero.mock.tab1": "OPD Visit",
    "hero.mock.tab2": "IPD Admission",
    "hero.mock.tab3": "Dental Visit",
    "hero.mock.desc": "Dental Visit — walk-in consult with digital chart & e-prescription",
    "hero.mock.modules": "MODULES",
    "hero.mock.intake": "INTAKE",
    "hero.mock.clinical": "CLINICAL",
    "hero.mock.ancillary": "ANCILLARY",
    "hero.mock.registration": "Registration",
    "hero.mock.triage": "Triage",
    "hero.mock.consult": "Consult",
    "hero.mock.copilot": "Copilot",
    "hero.mock.lab": "Lab",
    "hero.mock.imaging": "Imaging",
    "hero.mock.pharmacy": "Pharmacy",
    "hero.mock.triageCard": "Triage — AI · vitals · prioritize",
    "hero.mock.consultCard": "Consult — dental chart & SOAP notes",
    "hero.mock.copilotCard": "Copilot — AI assist · review",

    // ---- Feature badges ----
    "feature.ai.title": "AI-Powered",
    "feature.ai.desc": "AI-powered analysis for accurate, confident clinical decisions.",
    "feature.secure.title": "Secure & Compliant",
    "feature.secure.desc": "Built for healthcare providers, with complete data privacy.",
    "feature.integration.title": "Seamless Integration",
    "feature.integration.desc": "Fits into any partner system you already use.",

    // ---- Services ----
    "services.heading": "Our Services",
    "services.sub": "Everything a modern dental clinic needs, in one platform.",
    "services.triage.title": "Smart Clinical Triage",
    "services.triage.desc": "AI helps assess patient condition to prioritize treatment and reduce waiting time.",
    "services.scribe.title": "AI Medical Scribe",
    "services.scribe.desc": "Automatically turns the dentist's dictation into structured clinical notes, saving time.",
    "services.automate.title": "Automated Dental Workflow",
    "services.automate.desc": "Streamlines appointments, treatment, and billing to cut administrative workload.",
    "services.transform.title": "Clinical Digital Transformation",
    "services.transform.desc": "A complete digital solution designed for modern dental clinics.",
    "services.cdss.title": "Clinical Decision Support System",
    "services.cdss.desc": "Evidence-based alerts that support the dentist's clinical judgement.",

    // ---- Modules ----
    "modules.heading": "Clinic Modules",
    "modules.sub": "Every stage of the patient journey, covered.",
    "modules.intake": "Intake",
    "modules.clinical": "Clinical",
    "modules.dental": "Dental",
    "modules.frontdesk": "Front Desk",
    "modules.registration": "Registration",
    "modules.triage": "Triage",
    "modules.consult": "Consult",
    "modules.copilot": "AI Copilot",
    "modules.dentalChart": "Dental Chart",
    "modules.treatmentPlan": "Treatment Plan",
    "modules.imaging": "Imaging (X-ray)",
    "modules.pharmacy": "Pharmacy",
    "modules.lab": "Lab",
    "modules.billing": "Billing",

    // ---- Pricing ----
    "pricing.heading": "Simple Pricing",
    "pricing.sub": "One plan, everything included.",
    "pricing.perMonth": "per month",
    "pricing.feature1": "Unlimited patient records",
    "pricing.feature2": "Appointment scheduling",
    "pricing.feature3": "AI clinical scribe",
    "pricing.feature4": "Dental chart & treatment plans",
    "pricing.feature5": "Billing & invoicing",
    "pricing.feature6": "Priority support",
    "pricing.cta": "Start Free Trial",

    // ---- Footer ----
    "footer.rights": "All rights reserved.",
    "footer.contact": "Contact",
    "footer.address": "Phnom Penh, Cambodia",

    // ---- App shell ----
    "app.sidebar.dashboard": "Dashboard",
    "app.sidebar.registration": "Registration",
    "app.sidebar.appointments": "Appointments",
    "app.sidebar.dentalChart": "Dental Chart",
    "app.sidebar.copilot": "AI Copilot",
    "app.sidebar.billing": "Billing",
    "app.sidebar.backSite": "← Back to Website",
    "app.clinicName": "Smile Dental Clinic",
    "app.demoBadge": "Demo Mode",

    // Dashboard
    "dash.title": "Dashboard",
    "dash.todayAppts": "Today's Appointments",
    "dash.waiting": "Patients Waiting",
    "dash.revenue": "Revenue Today",
    "dash.pendingLab": "Pending Lab Orders",
    "dash.upcoming": "Upcoming Appointments",
    "dash.noAppts": "No appointments scheduled yet.",
    "dash.col.patient": "Patient",
    "dash.col.time": "Time",
    "dash.col.dentist": "Dentist",
    "dash.col.reason": "Reason",
    "dash.col.status": "Status",

    // Registration
    "reg.title": "Patient Registration",
    "reg.fullName": "Full Name",
    "reg.phone": "Phone Number",
    "reg.dob": "Date of Birth",
    "reg.gender": "Gender",
    "reg.gender.male": "Male",
    "reg.gender.female": "Female",
    "reg.gender.other": "Other",
    "reg.address": "Address",
    "reg.submit": "Register Patient",
    "reg.listTitle": "Registered Patients",
    "reg.col.name": "Name",
    "reg.col.phone": "Phone",
    "reg.col.dob": "Date of Birth",
    "reg.col.gender": "Gender",
    "reg.col.actions": "Actions",
    "reg.empty": "No patients registered yet.",
    "reg.delete": "Delete",

    // Appointments
    "appt.title": "Schedule Appointment",
    "appt.patient": "Patient",
    "appt.selectPatient": "Select a patient…",
    "appt.date": "Date",
    "appt.time": "Time",
    "appt.dentist": "Dentist",
    "appt.reason": "Reason",
    "appt.reason.placeholder": "e.g. Cleaning, filling, check-up…",
    "appt.submit": "Schedule Appointment",
    "appt.listTitle": "All Appointments",
    "appt.empty": "No appointments yet.",
    "appt.status.scheduled": "Scheduled",
    "appt.status.done": "Completed",
    "appt.markDone": "Mark Completed",
    "appt.delete": "Cancel",
    "appt.needPatient": "Please register a patient first.",

    // Dental chart
    "chart.title": "Dental Chart",
    "chart.selectPatient": "Select Patient",
    "chart.instruction": "Click a tooth to cycle through its status.",
    "chart.legend": "Legend",
    "chart.status.healthy": "Healthy",
    "chart.status.caries": "Caries",
    "chart.status.filled": "Filled",
    "chart.status.crown": "Crown",
    "chart.status.missing": "Missing",
    "chart.status.rootcanal": "Root Canal",
    "chart.upper": "Upper",
    "chart.lower": "Lower",
    "chart.save": "Save Chart",
    "chart.saved": "Dental chart saved.",
    "chart.needPatient": "Please select a patient to view their dental chart.",

    // AI Copilot
    "copilot.title": "AI Copilot — Clinical Scribe",
    "copilot.notice": "Demo mode: template-based note generation (not a live AI model).",
    "copilot.inputLabel": "Doctor's Notes (dictation)",
    "copilot.placeholder": "Type or paste the dictation here… e.g. \"Patient complains of pain on tooth 26, cavity found, filling done, prescribed ibuprofen.\"",
    "copilot.generate": "Generate SOAP Note",
    "copilot.outputTitle": "Generated SOAP Note",
    "copilot.s": "S — Subjective",
    "copilot.o": "O — Objective",
    "copilot.a": "A — Assessment",
    "copilot.p": "P — Plan",
    "copilot.empty": "Enter dictation above and click Generate to see the SOAP note.",
    "copilot.tmpl.subjective": "Patient/doctor dictation: “{text}”",
    "copilot.tmpl.toothFound": "Findings on tooth #{n}.",
    "copilot.tmpl.caries": "Dental caries observed.",
    "copilot.tmpl.filling": "Restoration (filling) completed.",
    "copilot.tmpl.extraction": "Tooth extraction performed.",
    "copilot.tmpl.cleaning": "Scaling and polishing performed.",
    "copilot.tmpl.painPresent": "Patient reports pain / sensitivity.",
    "copilot.tmpl.noFindings": "No specific clinical findings detected — please review manually.",
    "copilot.tmpl.assessCaries": "Dental caries requiring restorative treatment.",
    "copilot.tmpl.assessExtraction": "Non-restorable tooth requiring extraction.",
    "copilot.tmpl.assessRoutine": "Routine dental check-up / maintenance.",
    "copilot.tmpl.planFilling": "Proceed with restorative filling; review in 2 weeks.",
    "copilot.tmpl.planExtraction": "Post-extraction care instructions given; follow-up in 1 week.",
    "copilot.tmpl.planCleaning": "Recommend routine cleaning every 6 months.",
    "copilot.tmpl.planMedication": "Prescribed {drug}; advise patient on dosage and follow-up.",
    "copilot.tmpl.planGeneric": "Continue monitoring; schedule follow-up visit as needed.",

    // Billing
    "bill.title": "Billing & Invoicing",
    "bill.patient": "Patient",
    "bill.item": "Treatment / Item",
    "bill.item.placeholder": "e.g. Scaling & polishing",
    "bill.price": "Price ($)",
    "bill.addItem": "Add Item",
    "bill.items": "Invoice Items",
    "bill.noItems": "No items added yet.",
    "bill.total": "Total",
    "bill.generate": "Generate Invoice",
    "bill.listTitle": "Invoices",
    "bill.col.id": "Invoice #",
    "bill.col.patient": "Patient",
    "bill.col.date": "Date",
    "bill.col.total": "Total",
    "bill.col.status": "Status",
    "bill.col.actions": "Actions",
    "bill.markPaid": "Mark Paid",
    "bill.status.unpaid": "Unpaid",
    "bill.status.paid": "Paid",
    "bill.print": "Print",
    "bill.empty": "No invoices yet.",
    "bill.needPatient": "Please register a patient first.",
    "bill.needItems": "Add at least one item before generating an invoice.",
    "bill.remove": "Remove",

    "common.delete": "Delete",
    "common.cancel": "Cancel",
    "common.save": "Save",
    "common.close": "Close",
    "common.confirmDelete": "Are you sure you want to delete this?",
  },

  km: {
    "brand.name": "QlinicOS Dental",
    "brand.tagline": "ប្រព័ន្ធគ្លីនិកទន្តវិទ្យាឆ្លាតវៃ",

    // ---- Nav ----
    "nav.home": "ទំព័រដើម",
    "nav.features": "មុខងារ",
    "nav.services": "សេវាកម្ម",
    "nav.modules": "ម៉ូឌុល",
    "nav.pricing": "តម្លៃ",
    "nav.contact": "ទំនាក់ទំនង",
    "nav.openApp": "សាកល្បងកម្មវិធីផ្ទាល់",
    "nav.lang": "English",

    // ---- Hero ----
    "hero.title": "ប្រព័ន្ធគ្លីនិកទន្តវិទ្យាឆ្លាតវៃ បង្កើតឡើងសម្រាប់កម្ពុជា និងសម្រាប់ពិភពលោក។",
    "hero.subtitle": "ការគ្រប់គ្រងគ្លីនិកទន្តវិទ្យាដោយបច្ចេកវិទ្យា AI ដើម្បីលើកកម្ពស់គុណភាពនៃការព្យាបាល និងប្រសិទ្ធភាពការងារគ្លីនិក។",
    "hero.ctaDemo": "សាកល្បងកម្មវិធីផ្ទាល់",
    "hero.ctaPricing": "មើលតម្លៃ",
    "hero.mock.tab1": "អ្នកជំងឺក្រៅ (OPD)",
    "hero.mock.tab2": "អ្នកជំងឺក្នុង (IPD)",
    "hero.mock.tab3": "ការពិនិត្យធ្មេញ",
    "hero.mock.desc": "ការពិនិត្យធ្មេញ — ពិគ្រោះជម្ងឺភ្លាមៗ ជាមួយដ្យាក្រាមធ្មេញឌីជីថល និងវេជ្ជបញ្ជាតាមប្រព័ន្ធ",
    "hero.mock.modules": "ម៉ូឌុល",
    "hero.mock.intake": "ការទទួល",
    "hero.mock.clinical": "គ្លីនិក",
    "hero.mock.ancillary": "សេវាបន្ថែម",
    "hero.mock.registration": "ការចុះឈ្មោះ",
    "hero.mock.triage": "វាយតម្លៃអាទិភាព",
    "hero.mock.consult": "ការពិគ្រោះ",
    "hero.mock.copilot": "ជំនួយការ AI",
    "hero.mock.lab": "មន្ទីរពិសោធន៍",
    "hero.mock.imaging": "ថតកាំរស្មី",
    "hero.mock.pharmacy": "ឱសថស្ថាន",
    "hero.mock.triageCard": "វាយតម្លៃអាទិភាព — AI · សញ្ញាជីពចរ",
    "hero.mock.consultCard": "ការពិគ្រោះ — ដ្យាក្រាមធ្មេញ & កំណត់ត្រា SOAP",
    "hero.mock.copilotCard": "ជំនួយការ AI — ជួយវិភាគ · ពិនិត្យឡើងវិញ",

    // ---- Feature badges ----
    "feature.ai.title": "ដំណើរការដោយ AI",
    "feature.ai.desc": "ការវិភាគទិន្នន័យតាមរយៈ AI សម្រាប់ការសម្រេចចិត្តព្យាបាលឲ្យបានត្រឹមត្រូវ និងជឿជាក់បាន។",
    "feature.secure.title": "សុវត្ថិភាព និងអនុលោមភាព",
    "feature.secure.desc": "រចនាឡើងសម្រាប់អ្នកផ្តល់សេវាសុខភាព ដោយធានាឯកជនភាពទិន្នន័យពេញលេញ។",
    "feature.integration.title": "ការភ្ជាប់ប្រព័ន្ធយ៉ាងរលូន",
    "feature.integration.desc": "ត្រូវគ្នាជាមួយប្រព័ន្ធដៃគូដែលអ្នកកំពុងប្រើប្រាស់រួចហើយ។",

    // ---- Services ----
    "services.heading": "សេវាកម្មរបស់យើង",
    "services.sub": "អ្វីៗគ្រប់យ៉ាងដែលគ្លីនិកទន្តវិទ្យាទំនើបត្រូវការ នៅលើវេទិកាតែមួយ។",
    "services.triage.title": "ការវាយតម្លៃអាទិភាពអ្នកជំងឺឆ្លាតវៃ",
    "services.triage.desc": "AI ជួយវាយតម្លៃស្ថានភាពអ្នកជំងឺ ដើម្បីផ្តល់អាទិភាពការព្យាបាល និងកាត់បន្ថយពេលវេលារង់ចាំ។",
    "services.scribe.title": "ជំនួយការកត់ត្រាវេជ្ជសាស្ត្រ AI",
    "services.scribe.desc": "បំប្លែងការនិយាយរបស់ទន្តពេទ្យទៅជាកំណត់ត្រាព្យាបាលដោយស្វ័យប្រវត្តិ សន្សំសំចៃពេលវេលា។",
    "services.automate.title": "ស្វ័យប្រវត្តិកម្មដំណើរការគ្លីនិកទន្តវិទ្យា",
    "services.automate.desc": "សម្រួលដំណើរការណាត់ជួប ការព្យាបាល និងវិក្កយបត្រ ដើម្បីកាត់បន្ថយបន្ទុកការងារធ្វើបញ្ជី។",
    "services.transform.title": "ការផ្លាស់ប្តូរឌីជីថលនៃគ្លីនិក",
    "services.transform.desc": "ដំណោះស្រាយឌីជីថលពេញលេញ រចនាឡើងសម្រាប់គ្លីនិកទន្តវិទ្យាទំនើប។",
    "services.cdss.title": "ប្រព័ន្ធជំនួយការសម្រេចចិត្តព្យាបាល",
    "services.cdss.desc": "ការជូនដំណឹងផ្អែកលើភស្តុតាង ដើម្បីជួយការវិនិច្ឆ័យរបស់ទន្តពេទ្យ។",

    // ---- Modules ----
    "modules.heading": "ម៉ូឌុលគ្លីនិក",
    "modules.sub": "គ្រប់ដំណាក់កាលនៃដំណើររបស់អ្នកជំងឺ ត្រូវបានគ្របដណ្តប់។",
    "modules.intake": "ការទទួល",
    "modules.clinical": "គ្លីនិក",
    "modules.dental": "ទន្តវិទ្យា",
    "modules.frontdesk": "បញ្ជរខាងមុខ",
    "modules.registration": "ការចុះឈ្មោះ",
    "modules.triage": "វាយតម្លៃអាទិភាព",
    "modules.consult": "ការពិគ្រោះជំងឺ",
    "modules.copilot": "ជំនួយការ AI",
    "modules.dentalChart": "ដ្យាក្រាមធ្មេញ",
    "modules.treatmentPlan": "ផែនការព្យាបាល",
    "modules.imaging": "ថតកាំរស្មីអិច",
    "modules.pharmacy": "ឱសថស្ថាន",
    "modules.lab": "មន្ទីរពិសោធន៍",
    "modules.billing": "វិក្កយបត្រ",

    // ---- Pricing ----
    "pricing.heading": "តម្លៃសាមញ្ញ",
    "pricing.sub": "គម្រោងតែមួយ រួមបញ្ចូលអ្វីៗគ្រប់យ៉ាង។",
    "pricing.perMonth": "ក្នុងមួយខែ",
    "pricing.feature1": "កំណត់ត្រាអ្នកជំងឺគ្មានដែនកំណត់",
    "pricing.feature2": "ការកំណត់ណាត់ជួប",
    "pricing.feature3": "ជំនួយការកត់ត្រាព្យាបាលដោយ AI",
    "pricing.feature4": "ដ្យាក្រាមធ្មេញ និងផែនការព្យាបាល",
    "pricing.feature5": "ការចេញវិក្កយបត្រ",
    "pricing.feature6": "ជំនួយអតិថិជនអាទិភាព",
    "pricing.cta": "ចាប់ផ្តើមសាកល្បងឥតគិតថ្លៃ",

    // ---- Footer ----
    "footer.rights": "រក្សាសិទ្ធិគ្រប់យ៉ាង។",
    "footer.contact": "ទំនាក់ទំនង",
    "footer.address": "ភ្នំពេញ កម្ពុជា",

    // ---- App shell ----
    "app.sidebar.dashboard": "ផ្ទាំងគ្រប់គ្រង",
    "app.sidebar.registration": "ការចុះឈ្មោះ",
    "app.sidebar.appointments": "ការណាត់ជួប",
    "app.sidebar.dentalChart": "ដ្យាក្រាមធ្មេញ",
    "app.sidebar.copilot": "ជំនួយការ AI",
    "app.sidebar.billing": "វិក្កយបត្រ",
    "app.sidebar.backSite": "← ត្រឡប់ទៅគេហទំព័រ",
    "app.clinicName": "គ្លីនិកទន្តវិទ្យា ស្មាល",
    "app.demoBadge": "របៀបសាកល្បង",

    // Dashboard
    "dash.title": "ផ្ទាំងគ្រប់គ្រង",
    "dash.todayAppts": "ការណាត់ជួបថ្ងៃនេះ",
    "dash.waiting": "អ្នកជំងឺកំពុងរង់ចាំ",
    "dash.revenue": "ចំណូលថ្ងៃនេះ",
    "dash.pendingLab": "ការបញ្ជាទិញមន្ទីរពិសោធន៍ដែលមិនទាន់សម្រេច",
    "dash.upcoming": "ការណាត់ជួបនាពេលខាងមុខ",
    "dash.noAppts": "មិនទាន់មានការណាត់ជួបនៅឡើយទេ។",
    "dash.col.patient": "អ្នកជំងឺ",
    "dash.col.time": "ម៉ោង",
    "dash.col.dentist": "ទន្តពេទ្យ",
    "dash.col.reason": "មូលហេតុ",
    "dash.col.status": "ស្ថានភាព",

    // Registration
    "reg.title": "ការចុះឈ្មោះអ្នកជំងឺ",
    "reg.fullName": "ឈ្មោះពេញ",
    "reg.phone": "លេខទូរស័ព្ទ",
    "reg.dob": "ថ្ងៃខែឆ្នាំកំណើត",
    "reg.gender": "ភេទ",
    "reg.gender.male": "ប្រុស",
    "reg.gender.female": "ស្រី",
    "reg.gender.other": "ផ្សេងទៀត",
    "reg.address": "អាសយដ្ឋាន",
    "reg.submit": "ចុះឈ្មោះអ្នកជំងឺ",
    "reg.listTitle": "អ្នកជំងឺដែលបានចុះឈ្មោះ",
    "reg.col.name": "ឈ្មោះ",
    "reg.col.phone": "ទូរស័ព្ទ",
    "reg.col.dob": "ថ្ងៃខែឆ្នាំកំណើត",
    "reg.col.gender": "ភេទ",
    "reg.col.actions": "សកម្មភាព",
    "reg.empty": "មិនទាន់មានអ្នកជំងឺចុះឈ្មោះនៅឡើយទេ។",
    "reg.delete": "លុប",

    // Appointments
    "appt.title": "ការកំណត់ណាត់ជួប",
    "appt.patient": "អ្នកជំងឺ",
    "appt.selectPatient": "ជ្រើសរើសអ្នកជំងឺ…",
    "appt.date": "កាលបរិច្ឆេទ",
    "appt.time": "ម៉ោង",
    "appt.dentist": "ទន្តពេទ្យ",
    "appt.reason": "មូលហេតុ",
    "appt.reason.placeholder": "ឧ. សម្អាតធ្មេញ ជាប់សំណង ពិនិត្យទូទៅ…",
    "appt.submit": "កំណត់ណាត់ជួប",
    "appt.listTitle": "ការណាត់ជួបទាំងអស់",
    "appt.empty": "មិនទាន់មានការណាត់ជួបនៅឡើយទេ។",
    "appt.status.scheduled": "បានកំណត់",
    "appt.status.done": "បានបញ្ចប់",
    "appt.markDone": "សម្គាល់ថាបានបញ្ចប់",
    "appt.delete": "លុបចោល",
    "appt.needPatient": "សូមចុះឈ្មោះអ្នកជំងឺជាមុនសិន។",

    // Dental chart
    "chart.title": "ដ្យាក្រាមធ្មេញ",
    "chart.selectPatient": "ជ្រើសរើសអ្នកជំងឺ",
    "chart.instruction": "ចុចលើធ្មេញនីមួយៗដើម្បីផ្លាស់ប្តូរស្ថានភាព។",
    "chart.legend": "តំណាងពណ៌",
    "chart.status.healthy": "ធម្មតា",
    "chart.status.caries": "រុំពុក",
    "chart.status.filled": "ជាប់សំណង",
    "chart.status.crown": "គ្របធ្មេញ",
    "chart.status.missing": "បាត់",
    "chart.status.rootcanal": "ព្យាបាលឫសធ្មេញ",
    "chart.upper": "ខាងលើ",
    "chart.lower": "ខាងក្រោម",
    "chart.save": "រក្សាទុកដ្យាក្រាម",
    "chart.saved": "បានរក្សាទុកដ្យាក្រាមធ្មេញ។",
    "chart.needPatient": "សូមជ្រើសរើសអ្នកជំងឺដើម្បីមើលដ្យាក្រាមធ្មេញ។",

    // AI Copilot
    "copilot.title": "ជំនួយការ AI — កត់ត្រាព្យាបាល",
    "copilot.notice": "របៀបសាកល្បង៖ បង្កើតកំណត់ត្រាដោយផ្អែកលើគំរូ (មិនមែនម៉ូដែល AI ផ្ទាល់ទេ)។",
    "copilot.inputLabel": "កំណត់ត្រារបស់ទន្តពេទ្យ (សំដី)",
    "copilot.placeholder": "សូមវាយ ឬបិទភ្ជាប់ការនិយាយនៅទីនេះ… ឧ. \"អ្នកជំងឺឈឺធ្មេញលេខ ២៦ រកឃើញរុំពុក បានបំពេញសំណង និងបានចេញវេជ្ជបញ្ជា ibuprofen។\"",
    "copilot.generate": "បង្កើតកំណត់ត្រា SOAP",
    "copilot.outputTitle": "កំណត់ត្រា SOAP ដែលបានបង្កើត",
    "copilot.s": "S — អ្វីដែលអ្នកជំងឺនិយាយ",
    "copilot.o": "O — ការសង្កេត",
    "copilot.a": "A — ការវាយតម្លៃ",
    "copilot.p": "P — ផែនការ",
    "copilot.empty": "សូមបញ្ចូលការនិយាយខាងលើ រួចចុច «បង្កើត» ដើម្បីមើលកំណត់ត្រា SOAP។",
    "copilot.tmpl.subjective": "ការនិយាយរបស់ទន្តពេទ្យ/អ្នកជំងឺ៖ «{text}»",
    "copilot.tmpl.toothFound": "រកឃើញលើធ្មេញលេខ {n}។",
    "copilot.tmpl.caries": "រកឃើញរុំពុកធ្មេញ។",
    "copilot.tmpl.filling": "បានបំពេញការសាងសង់សំណងធ្មេញ។",
    "copilot.tmpl.extraction": "បានធ្វើការដកធ្មេញ។",
    "copilot.tmpl.cleaning": "បានធ្វើការសម្អាត និងខាត់ធ្មេញ។",
    "copilot.tmpl.painPresent": "អ្នកជំងឺរាយការណ៍ថាមានការឈឺចាប់ ឬប្រតិកម្មរសើប។",
    "copilot.tmpl.noFindings": "មិនរកឃើញលទ្ធផលព្យាបាលជាក់លាក់ទេ — សូមពិនិត្យឡើងវិញដោយដៃ។",
    "copilot.tmpl.assessCaries": "រុំពុកធ្មេញ ដែលត្រូវការការព្យាបាលសាងសង់សំណង។",
    "copilot.tmpl.assessExtraction": "ធ្មេញមិនអាចសង្គ្រោះបាន ត្រូវការដក។",
    "copilot.tmpl.assessRoutine": "ការពិនិត្យ/ថែទាំធ្មេញធម្មតា។",
    "copilot.tmpl.planFilling": "បន្តការសាងសង់សំណងធ្មេញ ហើយពិនិត្យឡើងវិញក្នុងរយៈពេល ២ សប្តាហ៍។",
    "copilot.tmpl.planExtraction": "បានផ្តល់ការណែនាំថែទាំក្រោយពេលដកធ្មេញ ហើយតាមដានក្នុងរយៈពេល ១ សប្តាហ៍។",
    "copilot.tmpl.planCleaning": "ណែនាំឲ្យសម្អាតធ្មេញជាទៀងទាត់រៀងរាល់ ៦ខែម្តង។",
    "copilot.tmpl.planMedication": "បានចេញវេជ្ជបញ្ជា {drug} សូមណែនាំអ្នកជំងឺអំពីកម្រិតប្រើប្រាស់ និងការតាមដាន។",
    "copilot.tmpl.planGeneric": "បន្តតាមដានស្ថានភាព និងកំណត់ណាត់ជួបតាមតម្រូវការ។",

    // Billing
    "bill.title": "វិក្កយបត្រ",
    "bill.patient": "អ្នកជំងឺ",
    "bill.item": "ការព្យាបាល / មុខទំនិញ",
    "bill.item.placeholder": "ឧ. សម្អាត និងខាត់ធ្មេញ",
    "bill.price": "តម្លៃ ($)",
    "bill.addItem": "បន្ថែមធាតុ",
    "bill.items": "ធាតុវិក្កយបត្រ",
    "bill.noItems": "មិនទាន់មានធាតុបន្ថែមនៅឡើយទេ។",
    "bill.total": "សរុប",
    "bill.generate": "បង្កើតវិក្កយបត្រ",
    "bill.listTitle": "វិក្កយបត្រទាំងអស់",
    "bill.col.id": "លេខវិក្កយបត្រ",
    "bill.col.patient": "អ្នកជំងឺ",
    "bill.col.date": "កាលបរិច្ឆេទ",
    "bill.col.total": "សរុប",
    "bill.col.status": "ស្ថានភាព",
    "bill.col.actions": "សកម្មភាព",
    "bill.markPaid": "សម្គាល់ថាបានបង់",
    "bill.status.unpaid": "មិនទាន់បង់",
    "bill.status.paid": "បានបង់",
    "bill.print": "បោះពុម្ព",
    "bill.empty": "មិនទាន់មានវិក្កយបត្រនៅឡើយទេ។",
    "bill.needPatient": "សូមចុះឈ្មោះអ្នកជំងឺជាមុនសិន។",
    "bill.needItems": "សូមបន្ថែមធាតុយ៉ាងតិចមួយ មុននឹងបង្កើតវិក្កយបត្រ។",
    "bill.remove": "ដករចេញ",

    "common.delete": "លុប",
    "common.cancel": "បោះបង់",
    "common.save": "រក្សាទុក",
    "common.close": "បិទ",
    "common.confirmDelete": "តើអ្នកប្រាកដជាចង់លុបមែនទេ?",
  },
};

const I18N_STORAGE_KEY = "qlinicos_lang";

function getLang() {
  return localStorage.getItem(I18N_STORAGE_KEY) || "en";
}

function t(key) {
  const lang = getLang();
  return (translations[lang] && translations[lang][key]) || translations.en[key] || key;
}

function applyTranslations(root = document) {
  const lang = getLang();
  document.documentElement.lang = lang === "km" ? "km" : "en";
  document.documentElement.classList.toggle("lang-km", lang === "km");

  root.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    el.textContent = t(key);
  });
  root.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    el.setAttribute("placeholder", t(key));
  });
  root.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    el.innerHTML = t(key);
  });

  // Update every language-toggle button's label to the *other* language
  document.querySelectorAll(".lang-toggle").forEach((btn) => {
    btn.textContent = lang === "km" ? "English" : "ខ្មែរ";
  });
}

function setLang(lang) {
  localStorage.setItem(I18N_STORAGE_KEY, lang);
  applyTranslations(document);
  document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
}

function toggleLang() {
  setLang(getLang() === "km" ? "en" : "km");
}

document.addEventListener("DOMContentLoaded", () => {
  applyTranslations(document);
  document.querySelectorAll(".lang-toggle").forEach((btn) => {
    btn.addEventListener("click", toggleLang);
  });
});
