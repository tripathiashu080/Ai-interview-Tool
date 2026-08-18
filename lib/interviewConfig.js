export const INTERVIEW_DEPARTMENTS = {
  Engineering: {
    label: "Engineering",
    icon: "💻",
    description:
      "Software development, programming, architecture and engineering interviews.",

    roles: [
      "Frontend Developer",
      "Backend Developer",
      "Full Stack Developer",
      "Software Engineer",
      "Mobile Developer",
      "DevOps Engineer",
      "Cloud Engineer",
    ],

    topics: [
      "JavaScript",
      "React",
      "Next.js",
      "TypeScript",
      "HTML & CSS",
      "APIs",
      "Databases",
      "System Design",
      "Performance",
      "Testing",
      "Git",
    ],
  },

  "QA & Testing": {
    label: "QA & Testing",
    icon: "🧪",
    description:
      "Software quality assurance, testing and automation interviews.",

    roles: [
      "QA Engineer",
      "QA Analyst",
      "Automation Tester",
      "Manual Tester",
      "Test Engineer",
      "QA Lead",
    ],

    topics: [
      "Manual Testing",
      "Automation Testing",
      "Selenium",
      "Cypress",
      "Playwright",
      "API Testing",
      "Test Cases",
      "Bug Tracking",
      "CI/CD",
      "Performance Testing",
    ],
  },

  "Teaching & Education": {
    label: "Teaching & Education",
    icon: "📚",
    description: "Teaching, education, academic and instructional interviews.",

    roles: [
      "Teacher",
      "Professor",
      "Tutor",
      "Lecturer",
      "Academic Coordinator",
      "Subject Matter Expert",
    ],

    topics: [
      "Teaching Methodology",
      "Lesson Planning",
      "Classroom Management",
      "Communication",
      "Student Assessment",
      "Curriculum Development",
      "Educational Technology",
      "Subject Knowledge",
      "Leadership",
      "Problem Solving",
    ],
  },

  Design: {
    label: "Design",
    icon: "🎨",
    description:
      "UI/UX, product design, visual design and creative interviews.",

    roles: [
      "UI/UX Designer",
      "Product Designer",
      "Graphic Designer",
      "Web Designer",
      "Visual Designer",
    ],

    topics: [
      "Figma",
      "UX Research",
      "User Flows",
      "Wireframing",
      "Prototyping",
      "Design Systems",
      "Usability",
      "Visual Design",
      "Accessibility",
      "Responsive Design",
    ],
  },

  "Product Management": {
    label: "Product Management",
    icon: "📦",
    description:
      "Product strategy, discovery, analytics and product management interviews.",

    roles: [
      "Product Manager",
      "Associate Product Manager",
      "Product Analyst",
      "Business Analyst",
    ],

    topics: [
      "Product Strategy",
      "Product Discovery",
      "User Research",
      "Product Analytics",
      "Roadmapping",
      "Prioritization",
      "A/B Testing",
      "Metrics",
      "Market Research",
      "Product Sense",
    ],
  },

  HR: {
    label: "HR",
    icon: "👥",
    description:
      "Human resources, recruitment and talent management interviews.",

    roles: [
      "HR Executive",
      "HR Manager",
      "HR Business Partner",
      "Recruiter",
      "Talent Acquisition Specialist",
    ],

    topics: [
      "Recruitment",
      "Talent Acquisition",
      "Employee Relations",
      "Performance Management",
      "HR Policies",
      "Conflict Resolution",
      "Payroll",
      "Employee Engagement",
      "Labor Laws",
      "HR Analytics",
    ],
  },

  Sales: {
    label: "Sales",
    icon: "💼",
    description: "Sales, business development and customer-facing interviews.",

    roles: [
      "Sales Executive",
      "Sales Manager",
      "Business Development Executive",
      "Business Development Manager",
    ],

    topics: [
      "Sales Strategy",
      "Lead Generation",
      "Negotiation",
      "Customer Relationship",
      "Sales Pitch",
      "CRM",
      "Business Development",
      "Objection Handling",
      "Sales Analytics",
      "Closing Techniques",
    ],
  },

  Marketing: {
    label: "Marketing",
    icon: "📢",
    description:
      "Digital marketing, SEO, content and marketing strategy interviews.",

    roles: [
      "Marketing Executive",
      "Marketing Manager",
      "Digital Marketing Specialist",
      "SEO Specialist",
      "Content Marketing Specialist",
    ],

    topics: [
      "Digital Marketing",
      "SEO",
      "SEM",
      "Content Marketing",
      "Social Media",
      "Google Analytics",
      "Email Marketing",
      "Brand Strategy",
      "Marketing Analytics",
      "Performance Marketing",
    ],
  },

  Finance: {
    label: "Finance",
    icon: "💰",
    description:
      "Finance, accounting, analysis and financial management interviews.",

    roles: [
      "Financial Analyst",
      "Accountant",
      "Finance Executive",
      "Finance Manager",
    ],

    topics: [
      "Financial Analysis",
      "Accounting",
      "Financial Statements",
      "Budgeting",
      "Forecasting",
      "Taxation",
      "Auditing",
      "Investment",
      "Risk Management",
      "Excel",
    ],
  },

  Other: {
    label: "Other",
    icon: "🔹",
    description:
      "General professional interviews across different career paths.",

    roles: ["Other"],

    topics: [
      "Communication",
      "Problem Solving",
      "Leadership",
      "Teamwork",
      "Time Management",
      "Decision Making",
    ],
  },
};

export const DEPARTMENT_KEYS = Object.keys(INTERVIEW_DEPARTMENTS);

export function getDepartmentConfig(department) {
  if (department && INTERVIEW_DEPARTMENTS[department]) {
    return INTERVIEW_DEPARTMENTS[department];
  }

  return INTERVIEW_DEPARTMENTS.Engineering;
}

export function isValidDepartment(department) {
  return Boolean(department && INTERVIEW_DEPARTMENTS[department]);
}
