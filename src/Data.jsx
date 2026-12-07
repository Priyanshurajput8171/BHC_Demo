// Contact details come from the review document. Confirm them before publishing.
export const CONTACT = {
  company: "Bhavi Craft Private Limited",
  phone: "9167351616",
  phoneDisplay: "+91 91673 51616",
  email: "bhavicraft.skill@gmail.com",
  site: "bhavicraft.in",
  address: "Panvel, Raigad, Maharashtra – 410206",
};

// Order is fixed and used everywhere: Campus to Corporate, Corporate, TTT.
export const programmes = [
  {
    slug: "campus-to-corporate", path: "/programmes/campus-to-corporate", enquirePath: "/enquire/campus-to-corporate",
    title: "Campus to Corporate Programme", audience: "For Colleges • Universities • Higher Education Institutions",
    line: "Bridging the gap between academic knowledge and professional expectations.",
    outcome: "Career-ready, professionally confident graduates.",
    explore: "Explore Campus to Corporate", enquire: "Enquire About Campus to Corporate",
    image: "/images/hero-campus.webp", alt: "Young adults in conversation outside a college campus building",
    h1: "Campus to Corporate Programme", eyebrow: "Personal Growth to Professional Success",
    subtitle: "A Holistic Personality Development Programme",
    lead: "Bridging the gap between academic knowledge and professional expectations through practical, experience-led development.",
    blocks: [
      ["The gap we address", "Many capable individuals hesitate to speak up, present ideas, ask questions or attempt unfamiliar challenges. We create a safe environment to discover capabilities, practise them and develop professional confidence."],
      ["Who it is for", "Colleges, universities and higher education institutions. Interventions can be aligned with early-stage, pre-final-year and final-year requirements."],
      ["Development focus", "Communication, personality development, professional confidence, interview readiness and workplace readiness."],
      ["Our approach", "Interactive facilitation, brainstorming, mind mapping, role-plays, presentations and real-life challenges. Development is observed through practical application and constructive feedback."],
      ["Intended outcomes", "Career readiness, professional confidence and the ability to apply capabilities independently."],
    ],
    note: "Detailed topics, duration and commercial terms are shared in customised proposals.",
  },
  {
    slug: "corporate-training", path: "/programmes/corporate-training", enquirePath: "/enquire/corporate-training",
    title: "Corporate Trainings & Team Development Programme", audience: "For Organisations • Leadership Teams • Working Professionals",
    line: "Enhancing human capital, leadership capabilities and organisational effectiveness.",
    extra: "Programmes shaped by Training Needs Identification (TNI) and Training Needs Analysis (TNA).",
    outcome: "High-performing teams and effective professionals.",
    explore: "Explore Corporate Training", enquire: "Enquire About Corporate Training",
    image: "/images/hero-corporate.png", alt: "Colleagues gathered around a table for a team workshop",
    h1: "Building capable professionals and accountable teams", eyebrow: "Corporate Trainings & Team Development Programme",
    blocks: [
      ["The need we address", "Effective communication is more than speaking well. It includes listening, giving clear instructions, understanding others and taking responsibility. Teams also need to manage time and stress, collaborate, make timely decisions and address challenges constructively."],
      ["Who it is for", "Organisations, leadership teams, management and working professionals."],
      ["Development focus", "Behavioural and professional effectiveness, leadership, teamwork, communication, decision-making, strategic and critical thinking, conflict resolution, empathy and accountability."],
      ["Customised interventions", "Training Needs Identification (TNI) and Training Needs Analysis (TNA) guide the design of interventions aligned with organisational objectives, audience requirements and workplace challenges."],
      ["Our approach", "Experience-led activities, workplace scenarios, simulations, reflection and practical application, with constructive feedback."],
      ["Intended outcomes", "More effective professionals, stronger collaboration, responsible leadership and improved workplace effectiveness."],
    ],
    note: "Detailed modules and fees are shared in customised proposals.",
  },
  {
    slug: "ttt", path: "/programmes/ttt", enquirePath: "/enquire/ttt",
    title: "Train-the-Trainer / Teacher Programme (TTT)", audience: "For Faculty • Trainers • Educators • Facilitators",
    line: "Elevating facilitation competencies, instructional effectiveness and training excellence.",
    outcome: "Confident, competent and high-impact facilitators.",
    explore: "Explore Train-the-Trainer", enquire: "Enquire About TTT",
    image: "/images/hero-faculty.webp", alt: "Faculty members at a lamp-lighting ceremony opening an institutional session",
    h1: "Train-the-Trainer / Teacher Programme (TTT)", eyebrow: "For Faculty • Trainers • Educators • Facilitators",
    blocks: [
      ["Purpose", "Elevating facilitation competencies, instructional effectiveness and training excellence through an experience-led approach."],
      ["Beyond content delivery", "Effective facilitation begins with understanding the audience. It creates opportunities for discovery, engagement, reflection and practical application rather than relying solely on information delivery."],
      ["Development focus", "Audience psychology, facilitation techniques, session design, experiential activities, communication and constructive feedback."],
      ["Our approach", "Pedagogical and andragogical principles, practical facilitation exercises, peer reflection and contextualised activities."],
      ["Intended outcomes", "Confident, competent and high-impact facilitators who can design relevant and engaging development experiences."],
    ],
    note: "",
  },
];
export const bySlug = (s) => programmes.find((p) => p.slug === s);

// Dedicated enquiry forms (proposed fields, pending review). Required: name, organisation, email, requirements.
const common = (orgLabel) => [
  { name: "name", label: "Name", req: true, autoComplete: "name" },
  { name: "designation", label: "Designation" },
  { name: "organisation", label: orgLabel, req: true, autoComplete: "organization" },
  { name: "email", label: "Email", type: "email", req: true, autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
];
export const forms = {
  "campus-to-corporate": { title: "Campus to Corporate Programme Enquiry", fields: [...common("Institution"), { name: "city", label: "City" }, { name: "stage", label: "Department or academic stage" }, { name: "groupSize", label: "Approximate group size", type: "number" }, { name: "dates", label: "Preferred dates" }, { name: "requirements", label: "Developmental requirements", type: "textarea", req: true, full: true }] },
  "corporate-training": { title: "Corporate Training Enquiry", fields: [...common("Organisation"), { name: "location", label: "Location" }, { name: "team", label: "Team / function" }, { name: "groupSize", label: "Approximate group size", type: "number" }, { name: "dates", label: "Preferred dates" }, { name: "requirements", label: "Business objectives and development requirements", type: "textarea", req: true, full: true }] },
  ttt: { title: "Train-the-Trainer / Teacher Programme (TTT) Enquiry", fields: [...common("Institution / organisation"), { name: "location", label: "Location" }, { name: "profile", label: "Facilitator group profile" }, { name: "groupSize", label: "Approximate group size", type: "number" }, { name: "dates", label: "Preferred dates" }, { name: "requirements", label: "Facilitation development requirements", type: "textarea", req: true, full: true }] },
};
export const generalForm = {
  title: "General Enquiry",
  fields: [
    { name: "name", label: "Name", req: true, autoComplete: "name" },
    { name: "organisation", label: "Organisation / institution", req: true, autoComplete: "organization" },
    { name: "designation", label: "Designation" },
    { name: "email", label: "Email", type: "email", req: true, autoComplete: "email" },
    { name: "phone", label: "Phone (optional)", type: "tel", autoComplete: "tel" },
    { name: "message", label: "Message", type: "textarea", req: true, full: true },
  ],
};
