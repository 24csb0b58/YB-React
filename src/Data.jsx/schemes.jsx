// ================= WOMEN SCHEMES =================

export const womenSchemes = [
  {
    id: 1,
    name: "Sukanya Samriddhi Yojana",
    category: "Women",

    eligibilityQuestions: [
      {
        id: "age",
        question: "Enter the girl's age",
        type: "number",
        operator: "<=",
        requiredValue: 10,
      },
      {
        id: "citizen",
        question: "Are you an Indian citizen?",
        type: "boolean",
        requiredValue: true,
      },
    ],

    documents: [
      "Aadhaar Card",
      "Birth Certificate",
      "Passport Size Photo",
    ],
  },

  {
    id: 2,
    name: "Mahila Shakti Scheme",
    category: "Women",

    eligibilityQuestions: [
      {
        id: "woman",
        question: "Are you a woman?",
        type: "boolean",
        requiredValue: true,
      },
      {
        id: "age",
        question: "Enter your age",
        type: "number",
        operator: ">=",
        requiredValue: 18,
      },
    ],

    documents: [
      "Aadhaar Card",
      "Income Certificate",
      "Residence Certificate",
    ],
  },
];

// ================= FARMER SCHEMES =================

export const farmerSchemes = [
  {
    id: 3,
    name: "PM Kisan Samman Nidhi",
    category: "Farmer",

    eligibilityQuestions: [
      {
        id: "farmer",
        question: "Are you a farmer?",
        type: "boolean",
        requiredValue: true,
      },
      {
        id: "land",
        question: "Land owned (in acres)",
        type: "number",
        operator: ">=",
        requiredValue: 1,
      },
    ],

    documents: [
      "Aadhaar Card",
      "Land Records",
      "Bank Passbook",
    ],
  },

  {
    id: 4,
    name: "Kisan Credit Card",
    category: "Farmer",

    eligibilityQuestions: [
      {
        id: "farmer2",
        question: "Are you engaged in farming?",
        type: "boolean",
        requiredValue: true,
      },
    ],

    documents: [
      "Aadhaar Card",
      "PAN Card",
      "Land Certificate",
    ],
  },
];

// ================= STUDENT SCHEMES =================

export const studentSchemes = [
  {
    id: 5,
    name: "National Scholarship Scheme",
    category: "Student",

    eligibilityQuestions: [
      {
        id: "student",
        question: "Are you currently a student?",
        type: "boolean",
        requiredValue: true,
      },
      {
        id: "marks",
        question: "Enter your percentage",
        type: "number",
        operator: ">=",
        requiredValue: 60,
      },
    ],

    documents: [
      "Aadhaar Card",
      "Marksheet",
      "College ID Card",
    ],
  },

  {
    id: 6,
    name: "Post Matric Scholarship",
    category: "Student",

    eligibilityQuestions: [
      {
        id: "student2",
        question: "Are you studying after Class 10?",
        type: "boolean",
        requiredValue: true,
      },
    ],

    documents: [
      "Aadhaar Card",
      "Income Certificate",
      "Previous Marksheet",
    ],
  },
];

// ================= ALL SCHEMES =================

export const allSchemes = [
  ...womenSchemes,
  ...farmerSchemes,
  ...studentSchemes,
];