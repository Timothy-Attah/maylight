export type TeamMember = {
  id: string;
  name: string;
  role: string;
  department: string;
  bio: string[];
};

export const teamMembers: TeamMember[] = [
  {
    id: "ceo",
    name: "Tunde Adeoti",
    role: "Chief Executive Officer",
    department: "Founder",
    bio: [
      "Tunde Adeoti is the Managing Director of Maylight, carving its niche as an infrastructure solutions provider in solar, electrical and piping engineering services through global best practice and specialized design, installation and maintenance of building services projects of all sizes.",
      "Tunde has garnered varying experiences in the construction industry, implementing and supervising high-profile projects for top multinational companies across Sub-Saharan Africa. Guided by passion, entrepreneurship and excellence, he started his sojourn in the industry before birthing Maylight with a vision to empower clients with cost-saving and safe building services — and to empower young engineers with a platform for knowledge and professionalism.",
      "Today, Maylight executes high-profile projects across power infrastructure, mixed-use buildings, manufacturing, oil & gas, real estate, hospitality, educational, government and financial institutions.",
      "Tunde graduated with a B.Eng Mechanical Engineering from the University of Ilorin and has gained varying professional and leadership development training programmes to date.",
    ],
  },
  {
    id: "joseph",
    name: "Joseph Odunlolu",
    role: "Associate Director",
    department: "Project Management",
    bio: [
      "Engineer Joseph Akorede Odunolu is a certified Project Manager by the Project Management Institute (PMI) with sterling leadership qualities and vast experience in the SEP industry. He currently serves as Associate Director and Head of PMO at Maylight.",
      "Joseph is an articulate goal-getter and a decisive, result-driven leader. His in-depth understanding of effective project management methodologies has helped deliver sustainable services across major projects.",
      "His expertise includes project management, design using the latest technical tools, AutoCAD SEP and Revit, Microsoft Project, BIM, BMS/BAS and green building practices.",
      "Joseph holds a B.Eng in Electrical and Electronics Engineering from FUNAAB, and is a registered practitioner with COREN & MNSE. He also holds PMP and Six Sigma Yellow Belt certifications.",
    ],
  },
  {
    id: "olatunji",
    name: "Olatunji Olawale",
    role: "Associate Director",
    department: "Mechanical",
    bio: [
      "Olatunji Olawale James is an Associate Director at Maylight — a key player in solar, electrical and piping engineering services in Nigeria.",
      "He brings over 8 years’ experience spanning small to large-scale projects, skilled in selection, design, layout and drafting of engineering systems using AutoCAD, AutoCAD SEP, Revit SEP and cooling-load analysis tools.",
      "He is a specialist in plumbing, sprinkler and HVAC design and supervision for residential, commercial, offices and hotels.",
      "Olatunji graduated with a B.Eng Mechanical Engineering from the University of Ilorin and a Master in Project Management from the University of Lagos. He is a member of NSE, PMI and holds COREN registration and PMP certification.",
    ],
  },
  {
    id: "oladimeji",
    name: "Oladimeji Idowu",
    role: "Manager",
    department: "Commercial & Contract",
    bio: [
      "Oladimeji Idowu is an accomplished professional with deep experience in commercial and contract management. As Manager of the Commercial and Contract Department at Maylight, he drives negotiations, project commercial strategy and contract administration.",
      "His expertise covers contract negotiation and administration, commercial strategy, stakeholder relationship management, risk mitigation and compliance, project management, and business development.",
      "He holds a Bachelor’s degree in Business Administration and pursues continuous professional development to stay at the forefront of industry practice.",
    ],
  },
  {
    id: "tunji",
    name: "Tunji Amole",
    role: "Auditor",
    department: "Accounts",
    bio: [
      "Tunji Amole is an internal audit practitioner with 13 years’ experience across EPCM, facilities maintenance, manufacturing, FMCG, oil and gas, aviation, logistics and SEP.",
      "His expertise includes internal audit, internal control, risk management, systems audit, business process governance, investigation, inventory control, quality management systems, finance, due diligence and operations.",
      "He holds a degree in accounting, is a member of the Chartered Institute of Loans and Risk Management, and holds a Lean Six Sigma White Belt.",
    ],
  },
];

export const aboutStats = [
  { value: 15, suffix: "", label: "Years in Business" },
  { value: 700, suffix: "", label: "Hours" },
  { value: 0, suffix: "", label: "Loss time to Injury" },
  { value: 160, suffix: "", label: "Completed projects till date" },
  { value: 25, suffix: "", label: "Female management staff" },
  { value: 350, suffix: "", label: "Staff strength across the board" },
];
