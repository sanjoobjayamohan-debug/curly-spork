// Initial mock data for Janamithram Digital Service Center

export const initialServices = [
  {
    id: "srv-001",
    name: "Passport Application (Fresh/Reissue)",
    level: "Central Government",
    category: "Identity & Travel",
    officialFee: 1500,
    serviceCharge: 250,
    link: "https://passportindia.gov.in",
    checklist: ["Proof of Address (Aadhaar, Utility Bill)", "Proof of Date of Birth (Birth Certificate, Matriculation)", "Two Passport Size Photos"],
    description: "Application for a new passport or renewal of an expired passport."
  },
  {
    id: "srv-002",
    name: "Aadhaar Card Details Update",
    level: "Central Government",
    category: "Identity & Travel",
    officialFee: 50,
    serviceCharge: 100,
    link: "https://uidai.gov.in",
    checklist: ["Proof of Identity (PAN Card, Voter ID)", "Proof of Address (Utility Bill, Bank Statement)", "Biometrics verification details"],
    description: "Update mobile number, address, name, or photo in Aadhaar database."
  },
  {
    id: "srv-003",
    name: "New PAN Card (Form 49A)",
    level: "Central Government",
    category: "Taxes & Finance",
    officialFee: 107,
    serviceCharge: 100,
    link: "https://onlineservices.nsdl.com",
    checklist: ["Proof of Identity", "Proof of Address", "Proof of Date of Birth", "Two Color Photographs"],
    description: "Application for permanent account number card for tax filing."
  },
  {
    id: "srv-004",
    name: "Income Certificate (e-District)",
    level: "State Government",
    category: "Certificates",
    officialFee: 20,
    serviceCharge: 80,
    link: "https://edistrict.kerala.gov.in",
    checklist: ["Salary Certificate or Income Affidavit", "Ration Card copy", "Land Tax Receipt", "Aadhaar Card"],
    description: "Official certificate verifying annual family income from all sources."
  },
  {
    id: "srv-005",
    name: "Driving License Renewal",
    level: "State Government",
    category: "Transport",
    officialFee: 450,
    serviceCharge: 150,
    link: "https://sarathi.parivahan.gov.in",
    checklist: ["Expired Driving License", "Form 1A Medical Certificate (for age > 40)", "Aadhaar Card", "Passport Size Photos"],
    description: "Renewal of light motor vehicle or two-wheeler driving license."
  },
  {
    id: "srv-006",
    name: "Degree Certificate Verification",
    level: "University",
    category: "Education",
    officialFee: 600,
    serviceCharge: 200,
    link: "https://uoc.ac.in/verification",
    checklist: ["Degree Certificate Copy", "Final Year Consolidated Mark List", "Aadhaar Card", "Application Form"],
    description: "Official verification of educational degree from the state university registry."
  },
  {
    id: "srv-007",
    name: "Voter ID Registration (Form 6)",
    level: "Central Government",
    category: "Identity & Travel",
    officialFee: 0,
    serviceCharge: 120,
    link: "https://voters.eci.gov.in",
    checklist: ["Proof of Age (SSLC Book, Birth Cert)", "Proof of Ordinary Residence (Aadhaar, Passport)", "Passport Size Photo"],
    description: "Registration of new voter card for upcoming general and state assembly elections."
  },
  {
    id: "srv-008",
    name: "Land Tax Payment",
    level: "State Government",
    category: "Taxes & Finance",
    officialFee: 180,
    serviceCharge: 70,
    link: "https://revenue.kerala.gov.in",
    checklist: ["Previous Year Land Tax Receipt", "Title Deed copy (Thandaper/Patta number)", "Aadhaar Card"],
    description: "Annual land revenue tax payment to local village office."
  }
];

export const initialEmployees = [
  { id: "emp-001", name: "Anish Kumar", role: "Center Administrator", email: "anish@janamithram.org", status: "Active", dateAdded: "2026-01-15" },
  { id: "emp-002", name: "Sandra Joseph", role: "Senior Operator", email: "sandra@janamithram.org", status: "Active", dateAdded: "2026-03-10" },
  { id: "emp-003", name: "Meera Nair", role: "Junior Clerk", email: "meera@janamithram.org", status: "Active", dateAdded: "2026-05-22" }
];

export const initialTransactions = [
  {
    id: "tx-1001",
    serviceName: "Passport Application (Fresh/Reissue)",
    customerName: "Rahul Sharma",
    date: "2026-07-01 10:45 AM",
    amount: 1750, // 1500 + 250
    type: "Debit",
    status: "Completed",
    employeeName: "Sandra Joseph"
  },
  {
    id: "tx-1002",
    serviceName: "Income Certificate (e-District)",
    customerName: "Fathima Beevi",
    date: "2026-07-02 02:15 PM",
    amount: 100, // 20 + 80
    type: "Debit",
    status: "Completed",
    employeeName: "Meera Nair"
  },
  {
    id: "tx-1003",
    serviceName: "New PAN Card (Form 49A)",
    customerName: "George Varghese",
    date: "2026-07-03 11:30 AM",
    amount: 207, // 107 + 100
    type: "Debit",
    status: "In Progress",
    employeeName: "Sandra Joseph"
  },
  {
    id: "tx-1004",
    serviceName: "Wallet Recharge",
    customerName: "Counter Cash Deposit",
    date: "2026-07-04 09:00 AM",
    amount: 5000,
    type: "Credit",
    status: "Completed",
    employeeName: "Anish Kumar"
  },
  {
    id: "tx-1005",
    serviceName: "Driving License Renewal",
    customerName: "Adithya Sen",
    date: "2026-07-04 11:10 AM",
    amount: 600, // 450 + 150
    type: "Debit",
    status: "In Progress",
    employeeName: "Sandra Joseph"
  }
];

export const initialTracker = [
  {
    id: "track-2001",
    serviceId: "srv-001",
    serviceName: "Passport Application (Fresh/Reissue)",
    customerName: "Rahul Sharma",
    customerPhone: "+91 9876543210",
    dateSubmitted: "2026-07-01",
    status: "Completed",
    remarks: "Sent to Passport Office, Appointment scheduled for 2026-07-06."
  },
  {
    id: "track-2002",
    serviceId: "srv-004",
    serviceName: "Income Certificate (e-District)",
    customerName: "Fathima Beevi",
    customerPhone: "+91 9445566778",
    dateSubmitted: "2026-07-02",
    status: "Completed",
    remarks: "Approved by Village Officer, downloaded certificate copy."
  },
  {
    id: "track-2003",
    serviceId: "srv-003",
    serviceName: "New PAN Card (Form 49A)",
    customerName: "George Varghese",
    customerPhone: "+91 8899001122",
    dateSubmitted: "2026-07-03",
    status: "Submitted",
    remarks: "Documents verified, submitted to NSDL portal."
  },
  {
    id: "track-2004",
    serviceId: "srv-005",
    serviceName: "Driving License Renewal",
    customerName: "Adithya Sen",
    customerPhone: "+91 9123456789",
    dateSubmitted: "2026-07-04",
    status: "In Progress",
    remarks: "Medical certificate uploaded. Awaiting slot booking verification."
  }
];

export const initialAnnouncements = [
  {
    id: "ann-001",
    govt: "Kerala Government",
    dept: "Labour Department",
    minister: "V. Sivankutty",
    title: "Labour Department Halts Layoffs",
    text: "Labour Minister V. Sivankutty's department intervened to put a hold on the mass layoff of 900 medical coding professionals by a US-based firm in Kochi.",
    date: "2026-07-04"
  },
  {
    id: "ann-002",
    govt: "Central Government",
    dept: "Ministry of Finance",
    minister: "Nirmala Sitharaman",
    title: "8th Pay Commission Deadline Extended",
    text: "Finance Minister Nirmala Sitharaman announced that the deadline for data submission to the 8th Central Pay Commission portal is extended until July 31, 2026.",
    date: "2026-07-03"
  },
  {
    id: "ann-003",
    govt: "Kerala Government",
    dept: "Department of Health",
    minister: "K. Muraleedharan",
    title: "No Hospital Privatization",
    text: "Health Minister K. Muraleedharan officially declared that the Kerala state government will not privatize any public hospitals.",
    date: "2026-07-04"
  },
  {
    id: "ann-004",
    govt: "Central Government",
    dept: "NITI Aayog",
    minister: "Narendra Modi (Chair)",
    title: "Roadmap for Global Ayurveda Launched",
    text: "NITI Aayog, chaired by PM Narendra Modi, launched a strategic roadmap to establish India as a global leader in Ayurveda and traditional medicine.",
    date: "2026-07-02"
  },
  {
    id: "ann-005",
    govt: "Kerala Government",
    dept: "Civil Supplies Department",
    minister: "G. R. Anil",
    title: "Ration Card Eligibility Criteria Under Review",
    text: "Food & Civil Supplies Minister G. R. Anil stated that the government is planning to increase the Priority Ration Card house size limit from 1000 to 1200 sq ft.",
    date: "2026-07-04"
  },
  {
    id: "ann-006",
    govt: "Central Government",
    dept: "Ministry of External Affairs",
    minister: "S. Jaishankar",
    title: "Revised Passport Service Fees",
    text: "External Affairs Minister S. Jaishankar's ministry notified a revision in service charges for fresh and reissued passports effective from July 1, 2026.",
    date: "2026-07-01"
  },
  {
    id: "ann-007",
    govt: "Kerala Government",
    dept: "Excise Department",
    minister: "M. Liju",
    title: "Low-Alcohol Beverage Policy Awaited",
    text: "Excise Minister M. Liju announced that a decision on low-alcohol beverage distribution will be released alongside the new state liquor policy notification.",
    date: "2026-07-04"
  }
];
