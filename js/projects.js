/**
 * SINGLE EDITABLE JAVASCRIPT FILE FOR ALL PORTFOLIO PROJECTS
 * Update project names, links, descriptions, screenshots, and details easily here.
 */
const projectsData = [
  {
    id: "smart-finserv",
    name: "Smart Finserv",
    logoText: "SF",
    logoPath: "assets/logos/smart-finserv.png",
    screenshotPath: "assets/screenshots/smart-finserv.png",
    shortDescription: "Loan and financial management application built to manage customer onboarding, KYC verification, loan applications, credit scoring, and EMI calculation schedules.",
    testingRole: "Software Tester (Manual & Functional QA)",
    testingType: "Manual Testing, Functional Testing, Regression Testing & Financial Rule Validation",
    platform: "Android App",
    environment: "Staging & Production",
    appUrl: "https://play.google.com/store/apps/details?id=com.smartglobalsolutions.smartfinserv",
    overview: "Smart Finserv is a business-critical loan management system deployed on mobile platforms. It streamlines customer credit evaluations, document verification workflows, and interest calculations.",
    modulesTested: ["Loan Application Flow", "EMI Calculator", "KYC Document Upload", "Customer Credit Profile", "Repayment Ledger"],
    responsibilities: [
      "Designed and documented 85+ comprehensive test cases in JIRA based on financial requirement specifications.",
      "Validated interest calculation algorithms across variable tenure and interest rate scenarios.",
      "Tested document upload size and format boundaries during applicant KYC verification.",
      "Logged and tracked 32 defects through the complete bug life-cycle in JIRA.",
      "Executed SQL queries to cross-check calculated EMI values against database backend records."
    ],
    screenshots: [
      "assets/screenshots/smart-finserv-1.png",
      "assets/screenshots/smart-finserv-2.png"
    ]
  },
  {
    id: "true-broker",
    name: "True Broker",
    logoText: "TB",
    logoPath: "assets/logos/true-broker.png",
    screenshotPath: "assets/screenshots/true-broker.png",
    shortDescription: "Real estate and broker marketplace platform providing property discovery, search filters, broker registration, lead tracking, and photo management.",
    testingRole: "Software Tester",
    testingType: "Manual Testing, Functional Testing, Cross-Platform & UI/UX Testing",
    platform: "Android App & Web Platform",
    environment: "Staging & Production",
    appUrl: "https://play.google.com/store/apps/details?id=com.smartglobalsolutions.truebroker",
    overview: "True Broker is a dual-platform real estate solution connecting buyers, sellers, and brokers with property listings across mobile and web interfaces.",
    modulesTested: ["Property Search & Filters", "Broker Portal", "Lead Management", "Media Uploads", "Map Search"],
    responsibilities: [
      "Created 70+ test cases for broker verification and property listing submission flows.",
      "Tested multi-criteria search filtering (Location, Price Range, Property Type, BHK).",
      "Verified image optimization and high-resolution photo upload pipelines.",
      "Reported 24 UI responsiveness bugs and search filter mismatches in JIRA.",
      "Cross-tested responsive layouts across Android devices and web browsers."
    ],
    screenshots: [
      "assets/screenshots/true-broker-1.png",
      "assets/screenshots/true-broker-2.png"
    ]
  },
  {
    id: "kisan-grow",
    name: "Kisan Grow",
    logoText: "KG",
    logoPath: "assets/logos/kisan-grow.png",
    screenshotPath: "assets/screenshots/kisan-grow.png",
    shortDescription: "Direct-from-farm agricultural e-commerce application allowing farmers to buy seeds, fertilizers, equipment, and track orders with regional language support.",
    testingRole: "Software Tester",
    testingType: "E-Commerce Functional Testing, Payment Gateway & Localization",
    platform: "Android App",
    environment: "Staging & Production",
    appUrl: "https://play.google.com/store/apps/details?id=com.smartglobalsolutions.kisangrow",
    overview: "Kisan Grow connects farmers directly with agricultural products, machinery rentals, and crop supply sellers via an easy-to-use e-commerce mobile app.",
    modulesTested: ["Product Catalog", "Cart & Checkout", "Payment Gateway Callback", "Order Tracking", "Regional Language Switcher"],
    responsibilities: [
      "Formulated 90+ test cases covering shopping cart management, promo codes, and checkout logic.",
      "Verified payment gateway callback handling for Credit Card, UPI, and Cash on Delivery.",
      "Tested multi-language localization to ensure regional farmer accessibility.",
      "Logged 38 defects including payment status assertion failures and cart price synchronization bugs.",
      "Executed SQL database checks to verify inventory deductions post-order placement."
    ],
    screenshots: [
      "assets/screenshots/kisan-grow-1.png",
      "assets/screenshots/kisan-grow-2.png"
    ]
  },
  {
    id: "chitsoft",
    name: "ChitSoft",
    logoText: "CS",
    logoPath: "assets/logos/chitsoft.png",
    screenshotPath: "assets/screenshots/chitsoft.png",
    shortDescription: "Chit fund management software handling subscriber groups, monthly auction bidding, dividend calculations, payment receipts, and standby tracking.",
    testingRole: "Software Tester",
    testingType: "Manual Testing, Financial Logic Validation & Role Access Testing",
    platform: "Android App & Web Platform",
    environment: "Staging & Production",
    appUrl: "https://play.google.com/store/apps/details?id=com.smartglobalsolutions.chitsoft",
    overview: "ChitSoft is an enterprise chit fund administration app designed for chit fund offices to manage member groups, auctions, and monthly financial statements.",
    modulesTested: ["Subscriber Groups", "Auction Bidding", "Dividend Calculation", "Receipt Generation", "Standby Tracking"],
    responsibilities: [
      "Authored 110+ test cases validating chit auction discount calculations and dividend distribution.",
      "Verified monthly payment receipt generation and ledger entry matching.",
      "Tested role-based permissions for Field Agent vs Manager vs Subscriber views.",
      "Logged 42 critical defects in JIRA covering balance discrepancies and calculation rounding.",
      "Executed complex SQL JOIN queries to verify subscriber group balance balances."
    ],
    screenshots: [
      "assets/screenshots/chitsoft-1.png",
      "assets/screenshots/chitsoft-2.png"
    ]
  },
  {
    id: "micro-fin-soft",
    name: "Micro Fin Soft",
    logoText: "MS",
    logoPath: "assets/logos/micro-fin-soft.png",
    screenshotPath: "assets/screenshots/micro-fin-soft.png",
    shortDescription: "Microfinance management system created for field agents servicing Self-Help Groups (SHGs), tracking micro-loan disbursements and daily cash collections.",
    testingRole: "Software Tester",
    testingType: "Manual Testing, Offline Data Sync & Loan Schedule Validation",
    platform: "Android App",
    environment: "Staging & Production",
    appUrl: "https://play.google.com/store/apps/details?id=com.smartglobalsolutions.microfinsoft",
    overview: "Micro Fin Soft enables microfinance institutions and field collection agents to disburse small business loans and record daily group collections.",
    modulesTested: ["Field Collection Entry", "Offline Storage & Sync", "Group Loan Disbursement", "Overdue Penalty Calculation"],
    responsibilities: [
      "Created 75+ test scenarios for offline-to-online data synchronization workflows.",
      "Validated overdue payment penalty calculation rules and grace period validations.",
      "Tested end-of-day cash collection reconciliation for field collection agents.",
      "Logged 26 defects in JIRA regarding sync race conditions and offline storage corruptions.",
      "Validated database sync queues using SQL assertions."
    ],
    screenshots: [
      "assets/screenshots/micro-fin-soft-1.png",
      "assets/screenshots/micro-fin-soft-2.png"
    ]
  },
  {
    id: "mathuram-app",
    name: "Mathuram App",
    logoText: "MA",
    logoPath: "assets/logos/mathuram-app.png",
    screenshotPath: "assets/screenshots/mathuram-app.png",
    shortDescription: "Consumer service and booking application providing instant appointment booking, provider availability calendars, and push notifications.",
    testingRole: "Software Tester",
    testingType: "Manual Testing, Usability Testing & Post-Release Regression QA",
    platform: "Android App",
    environment: "Staging & Production",
    appUrl: "https://play.google.com/store/apps/details?id=com.smartglobalsolutions.mathuram",
    overview: "Mathuram App connects consumers with localized service providers through real-time booking schedules and automated notification updates.",
    modulesTested: ["User Registration & OTP", "Service Booking", "Calendar Scheduling", "Push Notifications", "Rating & Reviews"],
    responsibilities: [
      "Designed 60+ test cases covering user registration, OTP authentication, and booking flows.",
      "Tested OTP delivery expiration windows and invalid login attempt limits.",
      "Performed post-release regression smoke testing following Play Store app updates.",
      "Reported 18 defects in JIRA related to OTP timeouts and notification payload errors.",
      "Cross-tested app compatibility across Android OS versions 8 to 14."
    ],
    screenshots: [
      "assets/screenshots/mathuram-app-1.png",
      "assets/screenshots/mathuram-app-2.png"
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = projectsData;
}
