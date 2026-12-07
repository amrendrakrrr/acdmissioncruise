export type Source = { label: string; url: string };
export type Course = {
  slug: string; name: string; title: string; category: string; level: string;
  duration: string; description: string; eligibility: string; careers: string[];
};
export type Programme = { course: string; name?: string; source?: Source; tuition?: string };
export type University = {
  slug: string; name: string; short: string; city: string; region: string;
  country: string; type: string; summary: string; eligibility: string; apply: string;
  programmes: Programme[]; website?: string; directory?: Source; admissions: Source;
  fees?: Source; feeGuide?: Source; recognition?: Source; funding?: Source; outcomes?: Source;
  image?: { src: string; alt: string; credit: string; source: string; license: Source };
};

export const reviewedOn = "6 December 2026";
const school = (label: string, url: string): Source => ({ label, url });
const shareAlike = school("CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/");
const ignouBca = school("IGNOU BCA programme and tuition", "https://www.ignou.ac.in/schools/programme/BCA_NEW");
const ignouMca = school("IGNOU MCA programme and tuition", "https://www.ignou.ac.in/schools/programme/MCA_NEW");
const ignouMba = school("IGNOU MBA programme and tuition", "https://www.ignou.ac.in/schools/programme/MBA");

export const courses: Course[] = [
  { slug: "mba", name: "MBA", title: "Master of Business Administration", category: "Management", level: "Postgraduate", duration: "Often 2 years in India", description: "Study strategy, finance, marketing and operations through cases, projects and team decisions.", eligibility: "A recognised undergraduate degree is generally required. Check each school’s tests, marks and work-experience requirements.", careers: ["Business analysis", "Marketing", "Operations", "Consulting"] },
  { slug: "btech", name: "B.Tech", title: "Bachelor of Technology", category: "Engineering", level: "Undergraduate", duration: "Typically 4 years", description: "Build engineering foundations and specialise in fields such as computing, mechanical systems or electronics.", eligibility: "Check Class 12 subject requirements and your institution’s entrance route. IIT admission typically involves JEE Advanced and JoSAA.", careers: ["Software engineering", "Product design", "Manufacturing", "Research"] },
  { slug: "bba", name: "BBA", title: "Bachelor of Business Administration", category: "Management", level: "Undergraduate", duration: "Typically 3–4 years", description: "Explore how organisations operate through courses in accounting, marketing and people management.", eligibility: "Usually Class 12 or equivalent. Minimum marks and admission tests vary by institution.", careers: ["Sales", "Business operations", "Human resources", "Entrepreneurship"] },
  { slug: "bca", name: "BCA", title: "Bachelor of Computer Applications", category: "Computing", level: "Undergraduate", duration: "Often 3 years", description: "Learn programming, databases and application development, and build a portfolio through practical coursework.", eligibility: "Usually Class 12 or equivalent. Some universities specify mathematics or computing subjects.", careers: ["Application development", "Quality assurance", "IT support", "Postgraduate computing study"] },
  { slug: "llb", name: "LLB", title: "Bachelor of Laws", category: "Law", level: "Undergraduate", duration: "3 years after graduation", description: "Study legal reasoning, case analysis and Indian law. Integrated law programmes after Class 12 are typically five years.", eligibility: "For a three-year LLB, check bachelor’s degree and entrance requirements. Verify professional recognition for the specific programme.", careers: ["Legal research", "Compliance", "Advocacy subject to registration", "Public policy"] },
  { slug: "mbbs", name: "MBBS", title: "Bachelor of Medicine and Bachelor of Surgery", category: "Medicine", level: "Undergraduate", duration: "Typically 5½ years including internship in India", description: "Study medical sciences and develop clinical skills through supervised practice and internship.", eligibility: "Check current NEET-UG eligibility, qualifying subjects and counselling rules for medical admission in India.", careers: ["Clinical practice subject to registration", "Medical research", "Public health", "Postgraduate specialisation"] },
  { slug: "msc", name: "M.Sc.", title: "Master of Science", category: "Science", level: "Postgraduate", duration: "Often 2 years in India", description: "Deepen subject knowledge and learn research methods in a science or quantitative discipline.", eligibility: "A relevant undergraduate degree is usually required. Confirm prerequisite subjects and entrance criteria.", careers: ["Laboratory work", "Research", "Data analysis", "Doctoral study"] },
  { slug: "ma", name: "MA", title: "Master of Arts", category: "Humanities", level: "Postgraduate", duration: "Often 2 years in India", description: "Develop advanced writing, research and analysis in fields such as literature, history or social sciences.", eligibility: "Check degree prerequisites and any entrance test for the subject you want to study.", careers: ["Policy research", "Publishing", "Communications", "Further study"] },
  { slug: "bsc", name: "B.Sc.", title: "Bachelor of Science", category: "Science", level: "Undergraduate", duration: "Typically 3–4 years", description: "Study scientific principles with practical projects, laboratory work or quantitative analysis depending on your subject.", eligibility: "Class 12 or equivalent with the subjects stipulated by the programme.", careers: ["Laboratory and field work", "Data analysis", "Research support", "Postgraduate science"] },
  { slug: "ba", name: "BA", title: "Bachelor of Arts", category: "Humanities", level: "Undergraduate", duration: "Typically 3–4 years", description: "Explore people, cultures and societies while developing analytical and communication skills.", eligibility: "Class 12 or equivalent. Check any institution-specific subject combinations and entrance requirements.", careers: ["Communications", "Research support", "Public services", "Postgraduate arts"] },
  { slug: "bcom", name: "B.Com", title: "Bachelor of Commerce", category: "Management", level: "Undergraduate", duration: "Typically 3–4 years", description: "Understand accounting, economics and business practices through a broad commerce curriculum.", eligibility: "Class 12 or equivalent. Some programmes specify mathematics, accountancy or entrance-test combinations.", careers: ["Accounting support", "Financial services", "Business operations", "Professional qualifications"] },
  { slug: "mca", name: "MCA", title: "Master of Computer Applications", category: "Computing", level: "Postgraduate", duration: "Often 2 years in India", description: "Develop advanced application development skills and study software systems and data management.", eligibility: "Check bachelor’s degree, mathematics and bridge-course requirements at each university.", careers: ["Software development", "Systems analysis", "Data engineering", "IT consulting"] },
];

export const universities: University[] = [
  {
    slug: "iit-bombay", name: "Indian Institute of Technology Bombay", short: "IIT Bombay", city: "Mumbai", region: "Maharashtra", country: "India", type: "Institute of National Importance",
    summary: "IIT Bombay offers undergraduate technology, science and design programmes from its campus in Powai.",
    eligibility: "For B.Tech., check the current JEE Advanced eligibility rules and JoSAA seat allocation requirements.",
    apply: "Qualify through the published entrance route, participate in JoSAA and complete IIT Bombay’s reporting steps if allocated a seat.",
    programmes: [{ course: "btech", source: school("IIT Bombay B.Tech admissions", "https://acad.iitb.ac.in/admissions/bachelors") }],
    website: "https://acad.iitb.ac.in/",
    admissions: school("IIT Bombay undergraduate admissions", "https://acad.iitb.ac.in/admissions/bachelors"),
    fees: school("IIT Bombay fee circulars", "https://acad.iitb.ac.in/details-fees-payable"),
    recognition: school("IIT Bombay institutional status", "https://www.ir.iitb.ac.in/welcome-iit-bombay"),
    image: { src: "/campuses/iit-bombay.webp", alt: "Main building at IIT Bombay", credit: "Shishirdasika", license: shareAlike, source: "https://commons.wikimedia.org/wiki/File:Main_building_in_IIT_Bombay.jpg" },
  },
  {
    slug: "university-of-delhi", name: "University of Delhi", short: "Delhi University", city: "New Delhi", region: "Delhi", country: "India", type: "Central university",
    summary: "The University of Delhi offers degrees across its departments and affiliated colleges. Applicants should check requirements for the specific college and programme.",
    eligibility: "Read the current admission bulletin for the required Class 12 subjects and CUET papers. The three-year LLB has a separate postgraduate-entry route.",
    apply: "Check the current bulletin, complete the required entrance registration and follow DU’s seat allocation or faculty application process.",
    programmes: [{ course: "ba" }, { course: "bsc" }, { course: "bcom" }, { course: "llb", source: school("University of Delhi postgraduate admission bulletin", "https://admission.uod.ac.in/?Two-Year-PG-Admissions") }],
    website: "https://du-payload.du.ac.in/",
    admissions: school("University of Delhi admissions", "https://admission.uod.ac.in/"),
    recognition: school("University of Delhi overview", "https://du-payload.du.ac.in/about"),
    image: { src: "/campuses/delhi.webp", alt: "Arts Faculty building at the University of Delhi", credit: "Seek1", source: "https://commons.wikimedia.org/wiki/File:Delhiuni.jpg", license: school("Public domain", "https://commons.wikimedia.org/wiki/File:Delhiuni.jpg#Licensing") },
  },
  {
    slug: "banaras-hindu-university", name: "Banaras Hindu University", short: "BHU", city: "Varanasi", region: "Uttar Pradesh", country: "India", type: "Central university",
    summary: "Banaras Hindu University is based in Varanasi, with undergraduate and postgraduate options across the humanities, sciences and management.",
    eligibility: "Read the programme’s current bulletin for academic prerequisites and the applicable entrance route.",
    apply: "Select the appropriate UG, PG or MBA route on the BHU admissions portal and follow its current registration and counselling notices.",
    programmes: [{ course: "ba" }, { course: "bsc" }, { course: "msc" }, { course: "ma" }, { course: "mba" }],
    website: "https://www.bhu.ac.in/",
    admissions: school("BHU admission notices and prospectuses", "https://admission.bhu.ac.in/en"),
    recognition: school("BHU institutional information", "https://admission.bhu.ac.in/en/faq"),
    image: { src: "/campuses/bhu.webp", alt: "Main gate of Banaras Hindu University", credit: "Kuber Patel, Rosehub and User4edits", license: shareAlike, source: "https://commons.wikimedia.org/wiki/File:BHU_Main_Gate,_Banaras_Hindu_University_enhanced.jpg" },
  },
  {
    slug: "ignou", name: "Indira Gandhi National Open University", short: "IGNOU", city: "New Delhi", region: "Delhi", country: "India", type: "Open university",
    summary: "IGNOU provides open and distance learning programmes in subjects including computing and management.",
    eligibility: "The distance BCA lists Class 12 or equivalent. Check the linked MBA and MCA pages for their separate degree and subject requirements.",
    apply: "Choose a programme and study mode, then use the application link on the official programme page.",
    programmes: [{ course: "bca", name: "BCA · Open and distance learning", source: ignouBca, tuition: "₹8,300 per semester for domestic students, excluding exam fees" }, { course: "mca", name: "MCA · Open and distance learning", source: ignouMca, tuition: "₹13,000 per semester for domestic students, excluding applicable bridge courses" }, { course: "mba", name: "MBA · Open and distance learning", source: ignouMba, tuition: "₹66,000 for the full programme for domestic students, excluding exam fees" }],
    website: "https://www.ignou.ac.in/",
    admissions: school("IGNOU distance admissions", "https://ignouadmission.samarth.edu.in/"),
    recognition: school("IGNOU MBA recognition details", ignouMba.url),
  },
  {
    slug: "jawaharlal-nehru-university", name: "Jawaharlal Nehru University", short: "JNU", city: "New Delhi", region: "Delhi", country: "India", type: "Central university",
    summary: "JNU offers programmes in languages, social sciences, sciences, computing and other disciplines.",
    eligibility: "Check the latest prospectus for programme-specific qualifications. Different routes can use different entrance tests.",
    apply: "Use the JNU admissions notices for the current intake and complete JNU registration when required after the entrance exam.",
    programmes: [{ course: "ba" }, { course: "ma" }, { course: "msc" }, { course: "mca" }, { course: "mba" }],
    website: "https://www.jnu.ac.in/",
    admissions: school("JNU admission block", "https://www.jnu.ac.in/admissions"),
  },
  {
    slug: "ggsipu", name: "Guru Gobind Singh Indraprastha University", short: "GGSIPU", city: "New Delhi", region: "Delhi", country: "India", type: "State university",
    summary: "GGSIPU’s admissions portal lists programmes delivered through university schools and affiliated institutions.",
    eligibility: "Check the brochure for your programme code, academic criteria and accepted examination or merit route.",
    apply: "Read the brochure and seat matrix, then register according to the applicable admission and counselling notices.",
    programmes: [{ course: "bba" }, { course: "bca" }, { course: "btech" }, { course: "mba" }, { course: "mca" }],
    website: "https://www.ipu.ac.in/",
    admissions: school("GGSIPU admission brochures", "https://www.ipu.ac.in/adm2026/adm2026brochures.php"),
  },
  {
    slug: "aiims-new-delhi", name: "All India Institute of Medical Sciences, New Delhi", short: "AIIMS New Delhi", city: "New Delhi", region: "Delhi", country: "India", type: "Institute of National Importance",
    summary: "AIIMS New Delhi provides undergraduate medical education and clinical training. See the official academic rules for its MBBS programme.",
    eligibility: "Check the applicable NEET-UG bulletin and Medical Counselling Committee requirements.",
    apply: "Complete NEET-UG and follow the Medical Counselling Committee process and institute reporting instructions if a seat is allotted.",
    programmes: [{ course: "mbbs", source: school("AIIMS New Delhi MBBS reporting instructions", "https://www.aiimsexams.ac.in/notification/6a798281f753e1515340be42") }],
    website: "https://www.aiimsexams.ac.in/",
    admissions: school("Medical Counselling Committee UG counselling", "https://mcc.nic.in/ug-medical-counselling/"),
  },
  {
    slug: "university-of-oxford", name: "University of Oxford", short: "Oxford", city: "Oxford", region: "England", country: "United Kingdom", type: "Public university",
    summary: "Oxford publishes course-specific academic requirements and separate guidance for international applicants.",
    eligibility: "Check your course, accepted international qualifications, English requirements and any admissions tests.",
    apply: "Check the course requirements and Oxford’s current deadline, submit via UCAS for undergraduate study and complete any course-specific steps.",
    programmes: [{ course: "ba", name: "Undergraduate arts and humanities" }, { course: "msc", name: "Graduate taught science programmes", source: school("Oxford graduate courses", "https://www.ox.ac.uk/admissions/graduate/courses/courses-a-z-listing") }],
    website: "https://www.ox.ac.uk/",
    admissions: school("Oxford international admissions", "https://www.ox.ac.uk/admissions/undergraduate/applying/for-international-students"),
    fees: school("Oxford fees and funding", "https://www.ox.ac.uk/admissions/undergraduate/fees-and-funding"),
  },
  {
    slug: "university-of-toronto", name: "University of Toronto", short: "U of T", city: "Toronto", region: "Ontario", country: "Canada", type: "Public university",
    summary: "The University of Toronto offers undergraduate study across its St. George, Mississauga and Scarborough campuses.",
    eligibility: "Check your secondary qualification, English requirements and the specific subject prerequisites for your campus and programme.",
    apply: "Use the international student admissions page to confirm deadlines, supporting documents and the application route.",
    programmes: [{ course: "ba", name: "Undergraduate arts programmes" }, { course: "bsc", name: "Undergraduate science programmes" }],
    directory: school("University of Toronto on Ontario Universities’ Info", "https://ouinfo.ca/universities/toronto-st-george/"),
    admissions: school("University of Toronto application guide", "https://www.ouac.on.ca/guide/undergrad-toronto/"),
    feeGuide: school("Ontario Universities’ Info cost planning and fee links", "https://ouinfo.ca/finance/tuition-and-fees/"),
    funding: school("University of Toronto scholarships and financial aid on OUAC", "https://www.ouac.on.ca/guide/undergrad-toronto/#scholarships-bursaries-and-financial-aid"),
  },
  {
    slug: "university-of-melbourne", name: "University of Melbourne", short: "Melbourne", city: "Melbourne", region: "Victoria", country: "Australia", type: "Public university",
    summary: "The University of Melbourne offers broad undergraduate degrees and separate graduate pathways.",
    eligibility: "Confirm academic and English-language entry requirements for your course and qualification country.",
    apply: "Follow the university’s international application instructions and check the intake, documents and any course-specific steps.",
    programmes: [{ course: "ba" }, { course: "bsc" }, { course: "bcom" }],
    website: "https://www.unimelb.edu.au/",
    admissions: school("Melbourne international applications", "https://study.unimelb.edu.au/how-to-apply/undergraduate-study/international-applications"),
    fees: school("Melbourne international undergraduate fees", "https://study.unimelb.edu.au/how-to-apply/undergraduate-study/international-applications/fees-and-payments"),
    funding: school("University of Melbourne scholarships", "https://scholarships.unimelb.edu.au/"),
  },
  {
    slug: "technical-university-of-munich", name: "Technical University of Munich", short: "TUM", city: "Munich", region: "Bavaria", country: "Germany", type: "Public university",
    summary: "TUM offers undergraduate and postgraduate study in engineering, natural sciences, computing and other subjects.",
    eligibility: "Check the recognised entrance qualification, language of instruction and whether a preliminary review or aptitude assessment applies.",
    apply: "Find your degree programme and follow TUM’s instructions for your country, qualification and intended intake.",
    programmes: [{ course: "bsc", name: "Bachelor of Science programmes" }, { course: "msc", name: "Master of Science programmes" }],
    website: "https://www.tum.de/en/",
    admissions: school("TUM application and admission", "https://www.tum.de/en/studies/application"),
    fees: school("TUM fees and study costs", "https://www.tum.de/en/studies/fees"),
  },
  {
    slug: "mit", name: "Massachusetts Institute of Technology", short: "MIT", city: "Cambridge", region: "Massachusetts", country: "United States", type: "Private university",
    summary: "MIT offers undergraduate study across the sciences, engineering and other fields. Undergraduate admissions and financial aid have separate processes.",
    eligibility: "Review current international application and testing requirements on MIT Admissions.",
    apply: "Complete MIT’s own admissions application and follow its requirements for academic records, tests and supporting materials.",
    programmes: [{ course: "bsc", name: "Undergraduate Bachelor of Science programmes", source: school("MIT undergraduate degree charts", "https://catalog.mit.edu/degree-charts/") }],
    website: "https://www.mit.edu/",
    admissions: school("MIT international applicants", "https://mitadmissions.org/apply/firstyear/international/"),
    fees: school("MIT undergraduate cost of attendance", "https://sfs.mit.edu/undergraduate-students/the-cost-of-attendance/annual-student-budget/"),
    funding: school("MIT international student financial aid", "https://sfs.mit.edu/undergraduate-students/apply-for-aid/international/"),
  },
];

export const courseBySlug = (slug: string) => courses.find((course) => course.slug === slug);
export const universityBySlug = (slug: string) => universities.find((university) => university.slug === slug);
export const programmeName = (programme: Programme) => programme.name ?? courseBySlug(programme.course)?.name ?? programme.course;
export const hasPublishedFees = (university: University) => Boolean(university.fees || university.programmes.some((programme) => programme.tuition));
