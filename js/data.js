const portfolioData = {
  personalInfo: {
    name: "CHANDRU K",
    role: "Software Tester | QA Engineer",
    experience: "1+ Year Manual Testing Experience",
    location: "Tirupur, Tamil Nadu",
    phone: "+91 7604948137",
    email: "chandrusaravanagokil@gmail.com",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    resumeUrl: "#",
    summary: "Detail-oriented Software Tester with 1+ year of hands-on experience in manual and functional testing of live production applications in Finance, Microfinance, Real Estate, Agri-Commerce, and ERP systems. Proven track record of executing end-to-end test cases, catching critical edge-case defects, logging issues in JIRA, verifying database integrity via SQL queries, and validating API responses."
  },

  achievements: [
    { label: "Applications Tested", count: 6, suffix: "+" },
    { label: "Projects Tested", count: 8, suffix: "+" },
    { label: "Production Releases", count: 12, suffix: "+" },
    { label: "Bugs Reported (JIRA)", count: 180, suffix: "+" },
    { label: "Test Cases Executed", count: 500, suffix: "+" }
  ],

  skills: {
    testingSkills: [
      { name: "Manual Testing", level: 95, icon: "fa-vial" },
      { name: "Functional Testing", level: 90, icon: "fa-list-check" },
      { name: "Regression Testing", level: 92, icon: "fa-rotate" },
      { name: "Smoke Testing", level: 88, icon: "fa-fire" },
      { name: "Sanity Testing", level: 85, icon: "fa-shield" },
      { name: "Integration Testing", level: 88, icon: "fa-diagram-project" },
      { name: "System Testing", level: 90, icon: "fa-server" },
      { name: "UAT (User Acceptance)", level: 85, icon: "fa-user-check" },
      { name: "API Testing", level: 80, icon: "fa-network-wired" },
      { name: "SQL Data Validation", level: 82, icon: "fa-database" },
      { name: "JIRA Defect Tracking", level: 92, icon: "fa-bug" },
      { name: "Selenium Basics", level: 65, icon: "fa-robot" },
      { name: "ERP Domain Testing", level: 88, icon: "fa-sitemap" },
      { name: "Finance Domain Testing", level: 90, icon: "fa-coins" }
    ]
  },

  experience: [
    {
      company: "Smart Global Solution",
      location: "Coimbatore, Tamil Nadu",
      role: "Software Tester",
      period: "June 2025 - Present (1+ Year)",
      type: "Full-Time Production QA",
      responsibilities: [
        "Analyzed business requirement specifications (BRS) & user stories to prepare comprehensive test cases in JIRA.",
        "Executed manual, functional, regression, integration, and system testing on live web and mobile platforms.",
        "Identified, logged, and tracked defects through the complete bug life-cycle using JIRA.",
        "Conducted thorough database validation using SQL queries to verify ledger balances, order statuses, and transaction logs.",
        "Executed API testing to assert HTTP status codes, JSON payload integrity, and error handlings.",
        "Supported live production deployments and executed post-release sanity and smoke testing for zero-downtime releases.",
        "Cross-tested applications on multiple Android mobile devices and web browser configurations."
      ]
    }
  ],

  workflowSteps: [
    { id: 1, name: "Requirement Analysis", icon: "fa-magnifying-glass", desc: "Analyzing BRS documents, user stories, and acceptance criteria to identify testing scope." },
    { id: 2, name: "Test Planning", icon: "fa-clipboard-list", desc: "Defining test strategy, environment setups, test schedules, and resource allocation." },
    { id: 3, name: "Test Case Design", icon: "fa-file-signature", desc: "Designing detailed test scenarios, positive/negative test cases, and test data in JIRA." },
    { id: 4, name: "Test Execution", icon: "fa-play", desc: "Running test cases on staging & production builds across mobile apps and web platforms." },
    { id: 5, name: "Bug Reporting", icon: "fa-bug", desc: "Logging reproducible defects in JIRA with steps, screenshots, logs, severity, and priority." },
    { id: 6, name: "Retesting", icon: "fa-arrows-rotate", desc: "Verifying developer bug fixes in updated builds and updating defect statuses." },
    { id: 7, name: "Regression Testing", icon: "fa-shield-halved", desc: "Executing full regression suites to confirm existing features remain unaffected by new fixes." },
    { id: 8, name: "Production Deployment Validation", icon: "fa-circle-check", desc: "Performing live post-release sanity testing to guarantee production stability." }
  ],

  liveProjects: [
    {
      id: "smart-finserv",
      name: "Smart Finserv",
      tagline: "Loan & Finance Management Platform",
      category: "Finance Domain",
      platform: "Android App",
      environment: "Staging & Production",
      testingType: "Manual, Functional, Regression, Financial Rule Testing",
      productionStatus: "Live on Google Play Store",
      icon: "fa-building-columns",
      mockupType: "mobile",
      images: [
        { label: "Loan Application Screen", url: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=600&q=80" },
        { label: "EMI Calculator Dashboard", url: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80" },
        { label: "KYC Verification Flow", url: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80" }
      ],
      description: "Business-critical loan management system handling customer onboarding, loan application eligibility, credit score evaluation, and automated EMI schedule generation.",
      modulesTested: ["Loan Application", "EMI Calculator", "KYC Upload", "Customer Credit Profile", "Repayment Ledger"],
      testingScope: [
        "Validation of interest calculation algorithms across variable tenure and principal ranges",
        "Document upload mime-type & size boundary testing during KYC verification",
        "Loan application approval/rejection state transition validation"
      ],
      responsibilities: [
        "Designed 85+ test cases covering loan disbursement logic and repayment schedules",
        "Logged 32 defects in JIRA related to interest rounding errors and document upload timeouts",
        "Executed SQL queries to cross-check calculated EMI values against database ledger records"
      ],
      testScenariosCount: 85,
      bugsFoundCount: 32
    },
    {
      id: "true-broker",
      name: "True Broker",
      tagline: "Real Estate & Broker Marketplace Platform",
      category: "Real Estate Domain",
      platform: "Android App & Web",
      environment: "Staging & Production",
      testingType: "Cross-Platform, Functional, UI/UX, Regression",
      productionStatus: "Live on Play Store & Web",
      icon: "fa-house-chimney",
      mockupType: "laptop",
      images: [
        { label: "Property Search & Filter", url: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80" },
        { label: "Broker Dashboard", url: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=600&q=80" },
        { label: "Listing Management", url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80" }
      ],
      description: "Comprehensive property discovery portal connecting real estate brokers with prospective buyers and tenants with property listings.",
      modulesTested: ["Property Search & Filters", "Broker Portal", "Lead Management", "Media Uploads", "Map Search"],
      testingScope: [
        "Multi-criteria filtering testing (Location, Price Range, Property Type, BHK)",
        "Image optimization and high-resolution photo gallery upload testing",
        "Responsive web layout verification across Chrome, Edge, and Firefox"
      ],
      responsibilities: [
        "Created 70+ test cases for broker verification & property listing submission flows",
        "Reported 24 UI responsiveness bugs and search filter mismatches in JIRA",
        "Validated map search coordinates and location geo-coding accuracy"
      ],
      testScenariosCount: 70,
      bugsFoundCount: 24
    },
    {
      id: "kisan-grow",
      name: "Kisan Grow",
      tagline: "Agri E-Commerce & Marketplace App",
      category: "Agri-Commerce Domain",
      platform: "Android App",
      environment: "Staging & Production",
      testingType: "E-Commerce Functional, Payment Gateway, Localization",
      productionStatus: "Live on Google Play Store",
      icon: "fa-wheat-awn",
      mockupType: "mobile",
      images: [
        { label: "Product Catalog", url: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=600&q=80" },
        { label: "Checkout & Cart", url: "https://images.unsplash.com/photo-1588964895597-cfccd6e2dbf9?auto=format&fit=crop&w=600&q=80" },
        { label: "Order Tracking", url: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80" }
      ],
      description: "Direct-from-farm agricultural e-commerce app enabling farmers to purchase seeds, fertilizers, and machinery rentals with online payments.",
      modulesTested: ["Product Catalog", "Cart & Checkout", "Payment Gateway Callback", "Order Tracking", "Regional Language Switching"],
      testingScope: [
        "Cart price calculation, tax addition, and promo discount coupon logic",
        "Payment gateway callback verification for Credit Card, UPI, and Cash on Delivery",
        "Multi-language localization verification for regional farmer accessibility"
      ],
      responsibilities: [
        "Formulated 90+ test cases for full e-commerce shopping cart workflow",
        "Logged 38 defects including payment status assertion failures and cart price synchronization bugs",
        "Executed SQL database checks to verify stock inventory deductions after order placement"
      ],
      testScenariosCount: 90,
      bugsFoundCount: 38
    },
    {
      id: "chitsoft",
      name: "ChitSoft",
      tagline: "Chit Fund Management System",
      category: "Finance / Fund Management",
      platform: "Android App & Web",
      environment: "Staging & Production",
      testingType: "Financial Logic, Auction Rules, Role-Based Access",
      productionStatus: "Live on Play Store & Web",
      icon: "fa-chart-pie",
      mockupType: "laptop",
      images: [
        { label: "Group Management", url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80" },
        { label: "Auction Bidding Screen", url: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80" },
        { label: "Dividend Distribution Ledger", url: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80" }
      ],
      description: "Enterprise chit fund administration system managing subscriber chit groups, monthly auctions, dividend distributions, and installment collections.",
      modulesTested: ["Subscriber Groups", "Auction Bidding", "Dividend Calculation", "Receipt Generation", "Standby Tracking"],
      testingScope: [
        "Auction discount calculation and equal dividend distribution assertion among group members",
        "Installment payment receipt generation and ledger entry matching",
        "Role-based privilege testing (Agent vs Manager vs Subscriber views)"
      ],
      responsibilities: [
        "Authored 110+ comprehensive test cases for monthly chit auction calculations",
        "Logged 42 critical defects in JIRA covering balance discrepancies and calculation rounding",
        "Executed complex SQL JOIN queries to verify subscriber group balance balances"
      ],
      testScenariosCount: 110,
      bugsFoundCount: 42
    },
    {
      id: "micro-fin-soft",
      name: "Micro Fin Soft",
      tagline: "Microfinance & Group Lending App",
      category: "Microfinance Domain",
      platform: "Android App",
      environment: "Staging & Production",
      testingType: "Field Data Collection, Offline Sync, Loan Schedules",
      productionStatus: "Live on Google Play Store",
      icon: "fa-hand-holding-dollar",
      mockupType: "mobile",
      images: [
        { label: "Field Agent Collection", url: "https://images.unsplash.com/photo-1554224154-22dec7ec8818?auto=format&fit=crop&w=600&q=80" },
        { label: "Group Loan Disbursement", url: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&w=600&q=80" }
      ],
      description: "Microfinance software created for field agents servicing Self-Help Groups (SHGs) and managing small business micro-loans.",
      modulesTested: ["Field Collection Entry", "Offline Storage & Sync", "Group Loan Disbursement", "Overdue Penalty Calculation"],
      testingScope: [
        "Offline collection entry storage on local SQLite and subsequent server synchronization",
        "Overdue payment penalty calculation rules and grace period validations",
        "End-of-day cash collection reconciliation for field agents"
      ],
      responsibilities: [
        "Created 75+ test scenarios for offline-to-online sync and agent collection workflows",
        "Logged 26 defects in JIRA regarding sync race conditions and offline storage corruptions",
        "Validated database sync queues using SQL assertions"
      ],
      testScenariosCount: 75,
      bugsFoundCount: 26
    },
    {
      id: "mathuram-app",
      name: "Mathuram App",
      tagline: "Consumer Services & On-Demand Booking App",
      category: "Consumer Services",
      platform: "Android App",
      environment: "Staging & Production",
      testingType: "Functional, Usability, Push Notifications, Regression",
      productionStatus: "Live on Google Play Store",
      icon: "fa-shapes",
      mockupType: "mobile",
      images: [
        { label: "Service Booking Screen", url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80" },
        { label: "User Account & Preferences", url: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80" }
      ],
      description: "Consumer service booking application providing instant booking, provider availability calendars, and customer service reviews.",
      modulesTested: ["User Onboarding & OTP", "Service Booking", "Calendar Scheduling", "Push Notifications", "Rating & Reviews"],
      testingScope: [
        "OTP delivery rate, expiration window, and invalid OTP attempt limits",
        "Service booking slot reservation concurrency tests",
        "Post-release regression smoke testing for Google Play Store updates"
      ],
      responsibilities: [
        "Designed 60+ test cases covering consumer registration and service booking flows",
        "Reported 18 defects in JIRA related to OTP timeouts and notification payload errors",
        "Verified push notification delivery states"
      ],
      testScenariosCount: 60,
      bugsFoundCount: 18
    }
  ],

  bugReports: [
    {
      id: "BUG-FIN-092",
      title: "Loan EMI Calculation Mismatch for 36-Month Tenure with Floating Interest",
      severity: "Blocker",
      priority: "P1 - Critical",
      environment: "Staging Android App v2.4.1 (OS 13)",
      module: "Smart Finserv - EMI Calculator",
      expectedResult: "Monthly EMI for ₹500,000 at 11.5% interest over 36 months should calculate as ₹16,472.",
      actualResult: "Calculator rendered ₹16,110 (₹362 discrepancy due to truncated floating point division).",
      status: "VERIFIED_FIX",
      resolution: "Fixed SQL stored procedure rounding logic & verified zero discrepancy in build v2.4.2.",
      jiraLink: "JIRA-FIN-092"
    },
    {
      id: "BUG-CHIT-104",
      title: "Subscriber Dividend Ledger Discrepancy After Auction Winner Record",
      severity: "Critical",
      priority: "P1 - High",
      environment: "Production Web Portal v3.1.0",
      module: "ChitSoft - Dividend Ledger",
      expectedResult: "Auction discount of ₹18,000 on ₹100,000 ticket should distribute ₹900 per member across 20 members.",
      actualResult: "Ledger distributed ₹800 per member, producing an unallocated ₹2,000 discrepancy in group balance.",
      status: "VERIFIED_FIX",
      resolution: "Updated backend distribution formula. Retested & confirmed exact ₹900 member ledger entry.",
      jiraLink: "JIRA-CS-104"
    },
    {
      id: "BUG-AGRI-045",
      title: "Payment Gateway Callback Timeout Retaining Cart Items as 'Pending Payment'",
      severity: "Major",
      priority: "P2 - High",
      environment: "Staging Android App v1.8.0",
      module: "Kisan Grow - Checkout",
      expectedResult: "When payment gateway times out, cart should retain items with option to Retry Payment without duplicating order.",
      actualResult: "App created duplicate order entries in database while cart remained cleared.",
      status: "VERIFIED_FIX",
      resolution: "Added transaction rollback on gateway timeout. Verified single order state.",
      jiraLink: "JIRA-KG-045"
    },
    {
      id: "BUG-RE-088",
      title: "Property Listing Photo Upload Failure on 3G Network Throttling",
      severity: "Major",
      priority: "P2 - Medium",
      environment: "Staging Web & Android App",
      module: "True Broker - Media Upload",
      expectedResult: "Uploading 5 photos (4MB each) should compress images client-side before sending to server.",
      actualResult: "Page threw uncaught 504 Gateway Timeout error and reset filled property form.",
      status: "VERIFIED_FIX",
      resolution: "Implemented client-side image compression & upload progress bar.",
      jiraLink: "JIRA-TB-088"
    }
  ],

  testCases: [
    {
      id: "TC-FIN-01",
      module: "Smart Finserv",
      scenario: "Verify Loan Application Form Submission with Valid Details",
      steps: "1. Open app -> 2. Select Personal Loan -> 3. Fill Applicant Details -> 4. Upload Aadhaar/PAN -> 5. Click Submit.",
      expectedResult: "Application ID generated & status set to 'UNDER_REVIEW'. Confirmation SMS dispatched.",
      status: "PASS"
    },
    {
      id: "TC-FIN-02",
      module: "Smart Finserv",
      scenario: "Validate Invalid PAN Format Error Handling",
      steps: "1. Open Loan Application -> 2. Enter invalid PAN 'ABCDE1234' -> 3. Blur input field.",
      expectedResult: "Inline validation message 'Enter valid 10-digit PAN (e.g. ABCDE1234F)' displays in red.",
      status: "PASS"
    },
    {
      id: "TC-CHIT-05",
      module: "ChitSoft",
      scenario: "Verify Equal Dividend Allocation Post Auction Claim",
      steps: "1. Log in as Manager -> 2. Select Group G-102 -> 3. Enter winning bid ₹75,000 -> 4. Save Auction.",
      expectedResult: "Dividend discount ₹25,000 divided equally by 25 members (₹1,000/member) in ledger.",
      status: "PASS"
    },
    {
      id: "TC-AGRI-12",
      module: "Kisan Grow",
      scenario: "Verify Promo Code Discount Calculation at Checkout",
      steps: "1. Add items totaling ₹2,000 to cart -> 2. Apply coupon 'FARMER500' -> 3. Inspect order summary.",
      expectedResult: "Discount of ₹500 applied. Payable total updates accurately to ₹1,500 + GST.",
      status: "PASS"
    },
    {
      id: "TC-RE-08",
      module: "True Broker",
      scenario: "Verify Property Filter by BHK & Price Range",
      steps: "1. Open Property Search -> 2. Select Filter '3 BHK', Price Range '₹50L - ₹80L' -> 3. Click Apply.",
      expectedResult: "Search result renders only properties matching 3 BHK within specified price bracket.",
      status: "PASS"
    }
  ],

  sqlValidationQueries: [
    {
      id: "sql-1",
      title: "Chit Fund Group Balance Ledger Reconciliation",
      description: "Used to verify whether total member monthly payments match calculated group balances in database.",
      query: `SELECT 
    g.group_code,
    g.total_subscribers,
    SUM(p.amount_paid) AS total_collected,
    (g.ticket_value * g.total_subscribers) AS expected_fund_value,
    CASE 
        WHEN SUM(p.amount_paid) = (g.ticket_value * g.total_subscribers) THEN 'BALANCED'
        ELSE 'DISCREPANCY_DETECTED'
    END AS ledger_status
FROM chit_groups g
JOIN subscriber_payments p ON g.group_id = p.group_id
WHERE g.group_code = 'G-104'
GROUP BY g.group_code, g.total_subscribers, g.ticket_value;`
    },
    {
      id: "sql-2",
      title: "Loan EMI Interest & Principal Component Assertion",
      description: "Verifies whether backend database amortization schedules equal mathematical formula results.",
      query: `SELECT 
    loan_id,
    installment_no,
    principal_component,
    interest_component,
    (principal_component + interest_component) AS total_emi,
    remaining_balance
FROM loan_amortization_schedule
WHERE loan_id = 'LN-88402'
ORDER BY installment_no ASC
LIMIT 12;`
    },
    {
      id: "sql-3",
      title: "E-Commerce Inventory Deductions Assertion Post Checkout",
      description: "Ensures product stock quantities decrement correctly after successful order placement.",
      query: `SELECT 
    p.product_id,
    p.product_name,
    p.stock_quantity AS current_stock,
    oi.quantity AS ordered_qty,
    (p.stock_quantity + oi.quantity) AS stock_before_order
FROM order_items oi
JOIN products p ON oi.product_id = p.product_id
WHERE oi.order_id = 'ORD-2026-9941';`
    }
  ],

  apiTestingCases: [
    {
      id: "api-1",
      title: "Loan Eligibility Verification Endpoint",
      endpoint: "POST /api/v1/loans/calculate-eligibility",
      statusCode: 200,
      statusLabel: "200 OK",
      headers: { "Content-Type": "application/json", "Authorization": "Bearer eyJhbGciOi..." },
      requestPayload: {
        applicant_id: "APP-9021",
        monthly_income: 65000,
        existing_emis: 12000,
        requested_amount: 400000,
        tenure_months: 36
      },
      responsePayload: {
        status: "SUCCESS",
        eligible: true,
        max_eligible_amount: 550000,
        approved_emi: 13420,
        risk_grade: "LOW_RISK"
      },
      validations: [
        "Assert HTTP response status code == 200 OK",
        "Assert JSON response field 'eligible' is boolean true",
        "Assert 'approved_emi' matches formula calculation based on income ratio",
        "Assert response time < 450ms"
      ]
    },
    {
      id: "api-2",
      title: "Chit Fund Auction Winner Submission Endpoint",
      endpoint: "PUT /api/v1/chit-groups/G-104/auction-winner",
      statusCode: 200,
      statusLabel: "200 OK",
      headers: { "Content-Type": "application/json", "Authorization": "Bearer eyJhbGciOi..." },
      requestPayload: {
        auction_month: 5,
        winning_bid_amount: 82000,
        winner_subscriber_id: "SUB-8812"
      },
      responsePayload: {
        status: "SUCCESS",
        group_id: "G-104",
        dividend_per_member: 900,
        payable_amount_to_winner: 82000,
        next_auction_date: "2026-08-15"
      },
      validations: [
        "Assert HTTP response status code == 200 OK",
        "Assert 'dividend_per_member' == (Ticket Value - Winning Bid) / Total Members",
        "Assert subscriber ledger status updates to 'WINNER_CLAIMED'"
      ]
    }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = portfolioData;
}
