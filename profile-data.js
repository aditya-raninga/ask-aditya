const topics = [
  {
    "id": "intro",
    "label": "Give me the quick introduction",
    "keys": [
      "introduction",
      "intro",
      "yourself",
      "about",
      "summary",
      "overview",
      "who",
      "hello",
      "hi"
    ],
    "answer": "Hi, I’m Aditya (Adi). I’m a PgMP and PMP-certified project and program management professional with 7+ years of experience across enterprise technology transformation, AI implementation, platform delivery, and governance.\n\nI bring together technology understanding, delivery leadership, and business judgment. My experience spans RBC, Salesforce and Adobe implementations, eCommerce, and consulting engagements. I work closely with engineers, architects, product teams, and business stakeholders to connect delivery decisions with real business priorities.\n\nWhat would you like to explore: my AI work, my leadership approach, or a specific project?"
  },
  {
    "id": "ai",
    "label": "Tell me about your AI experience",
    "keys": [
      "ai",
      "artificial",
      "automation",
      "automate",
      "prompt",
      "claude",
      "agent",
      "developer",
      "productivity"
    ],
    "answer": "I combine AI implementation with practical delivery leadership. At RBC, I direct a $200M enterprise AI and technology transformation portfolio spanning 15+ concurrent AI and platform initiatives, coordinating across nine lines of business.\n\nI’ve introduced AI-enabled project management workflows, internal tooling, and Power BI and Jira dashboards to improve visibility into delivery, financial reporting, risks, and resource utilization. That work increased reporting visibility by 40%.\n\nI’ve also completed Anthropic coursework covering the Claude API, Claude Code, agent skills, and Model Context Protocol. I like understanding the technology well enough to connect it with practical delivery and adoption decisions."
  },
  {
    "id": "leadership",
    "label": "How do you lead teams?",
    "keys": [
      "lead",
      "leadership",
      "team",
      "stakeholder",
      "people",
      "conflict",
      "communication",
      "manage",
      "collaboration"
    ],
    "answer": "I bring teams together around clear outcomes, shared priorities, and accountable delivery. I focus on making dependencies, decisions, and responsibilities visible so people can move forward together.\n\nAt RBC, I’ve coordinated engineering, product, technology, and business stakeholders across nine lines of business. An earlier engagement involved three Agile squads and 18+ engineers, architects, QA specialists, and product stakeholders.\n\nAt SaaScend, I led delivery teams of 30+ across architecture, Salesforce and AEM development, QA, and integrations. I use governance, resource planning, escalation processes, and reporting to create clarity and support the people doing the work."
  },
  {
    "id": "transformation",
    "label": "Show me a transformation you led",
    "keys": [
      "transformation",
      "salesforce",
      "adobe",
      "aem",
      "cactus",
      "implementation",
      "crm",
      "cloud"
    ],
    "answer": "At Cactus Creative, I led a $12M Salesforce multi-cloud and Adobe Experience Manager implementation for 2,500+ users. My scope ran from discovery and requirements through vendor management, production rollout, and stakeholder adoption.\n\nI established governance, change control, quality checkpoints, RAID logs, and steering committee reporting across the workstreams.\n\nThe results included 28% better release predictability, 20% fewer defects, and a 30% improvement in decision-making speed. It’s a good example of how I connect technical delivery with adoption, visibility, and business outcomes."
  },
  {
    "id": "rbc",
    "label": "Tell me about your work at RBC",
    "keys": [
      "rbc",
      "bank",
      "banking",
      "financial",
      "mainframe",
      "security",
      "ibm",
      "octopus"
    ],
    "answer": "I’ve held two engagements in RBC’s Engineering, Architecture & Innovation group.\n\nFrom October 2025 to February 2026, I directed delivery across three Agile squads on mainframe modernization and application security projects, coordinating 18+ specialists and strategic vendors including IBM and Octopus Deploy.\n\nI returned in June 2026 on contract and transitioned to full-time employment in October 2026. My current role covers a $200M enterprise AI and technology transformation portfolio, 15+ concurrent initiatives, and coordination across nine lines of business. I bring together planning, dependencies, risk management, financial and delivery reporting, and AI-enabled workflows."
  },
  {
    "id": "governance",
    "label": "How do you approach governance?",
    "keys": [
      "pmo",
      "governance",
      "risk",
      "raid",
      "budget",
      "finance",
      "financial",
      "portfolio",
      "reporting",
      "executive",
      "dependency"
    ],
    "answer": "I use governance to make delivery clearer and decisions more actionable. My approach combines portfolio oversight with practical controls: charters, plans, WBS, budgets, resource forecasts, RAID logs, change control, quality checkpoints, and executive reporting.\n\nI’ve applied that experience across a $200M portfolio at RBC, a $12M Salesforce and AEM implementation at Cactus Creative, and a $6M North American IT portfolio at Ashri IT.\n\nAt Cactus Creative, I built Power BI and Jira reporting across KPIs, user stories, defects, dependencies, risks, milestones, and release readiness, increasing stakeholder visibility by 40%."
  },
  {
    "id": "delivery",
    "label": "What results have you delivered?",
    "keys": [
      "result",
      "results",
      "achievement",
      "achievements",
      "impact",
      "metric",
      "outcome",
      "success",
      "northern",
      "commerce",
      "agile",
      "scrum",
      "kanban",
      "waterfall",
      "delivery"
    ],
    "answer": "At Northern Commerce, I managed enterprise eCommerce, AEM, and CMS delivery for a major Canadian pharmaceutical company. Results included 98% on-time and on-budget delivery, a 22% improvement in sprint velocity, and an 18% reduction in delivery cycle time.\n\nAt Cactus Creative, I led a $12M implementation for 2,500+ users, improving release predictability by 28% and reducing defects by 20%.\n\nAt Ashri IT, I coordinated a $6M technology portfolio across three continents, reducing project delays by 22%. Across these engagements, I’ve focused on connecting delivery discipline with measurable outcomes."
  },
  {
    "id": "startup",
    "label": "How could you help a growing business?",
    "keys": [
      "startup",
      "founder",
      "fractional",
      "consulting",
      "saascend",
      "amuree",
      "growth",
      "retail",
      "entrepreneur",
      "ecommerce",
      "e-commerce",
      "business"
    ],
    "answer": "I bring delivery discipline alongside experience in commercial execution. At SaaScend, I managed six concurrent Salesforce, HubSpot, and AI-enabled GTM implementations with approximately $500K in combined scope and delivery teams of 30+.\n\nAt Amuree, I led a $500K technology and operations program for an eCommerce platform and B2B retail partnerships, achieving $145K+ in monthly recurring revenue within six months. I also directed a $2M capital program for the company’s first wellness studio in India, delivered within ten months.\n\nI can bring structure to vendor coordination, delivery visibility, dependencies, and technology implementation. Let’s connect to discuss your business priorities, the right scope, and my availability."
  },
  {
    "id": "education",
    "label": "What are your qualifications?",
    "keys": [
      "education",
      "qualification",
      "qualified",
      "certification",
      "credential",
      "pmp",
      "pgmp",
      "degree",
      "university",
      "study",
      "neuroscience"
    ],
    "answer": "I hold both the Program Management Professional (PgMP) and Project Management Professional (PMP) certifications.\n\nMy education includes a postgraduate program in project management at the University of Massachusetts and an Honours BSc, Co-op, specializing in Neuroscience with a minor in Psychology at the University of Toronto.\n\nI’ve also studied Agile, risk management, continuous improvement, Lean Six Sigma, and digital transformation, alongside Anthropic courses covering the Claude API, Claude Code, agent skills, and Model Context Protocol."
  },
  {
    "id": "tools",
    "label": "Which technologies do you work with?",
    "keys": [
      "tool",
      "tools",
      "technology",
      "technologies",
      "technical",
      "jira",
      "confluence",
      "power",
      "workfront",
      "project",
      "sharepoint",
      "hubspot"
    ],
    "answer": "My delivery experience includes Jira, Confluence, Power BI, MS Project, SharePoint, Adobe Workfront, Salesforce Sales Cloud and Service Cloud, HubSpot, Adobe Experience Manager, and CMS platforms.\n\nI work on AI-enabled workflows, prompt engineering, reporting dashboards, enterprise integration delivery, and technology adoption. I collaborate closely with engineers, architects, QA specialists, consultants, and product teams.\n\nTell me which platform or delivery challenge matters to your team, and we can discuss the most relevant parts of my experience."
  },
  {
    "id": "contact",
    "label": "How can we connect?",
    "keys": [
      "contact",
      "email",
      "connect",
      "hire",
      "availability",
      "available",
      "salary",
      "compensation",
      "visa",
      "relocate",
      "location"
    ],
    "answer": "You can reach me at raningaaditya@gmail.com or through LinkedIn at linkedin.com/in/aditya-raninga.\n\nFor current availability, compensation, work authorization, engagement terms, or interview scheduling, let’s connect directly. I’d be happy to discuss your needs and the details of an opportunity. You can also download my resume using the link below."
  }
];
const timeline=[['RBC · Project Manager, EAI','Jun 2026 to present · Contract, then FTE from Oct 2026'],['SaaScend · Service Delivery Manager','Mar to Sep 2026 · Fractional contract'],['RBC · Project Manager, EAI','Oct 2025 to Feb 2026 · Contract'],['Northern Commerce · IT Project Manager','Apr to Oct 2025'],['Cactus Creative · Senior IT Program Management Consultant','Jan 2023 to Oct 2024'],['Amuree Inc. · Program Management Consultant','Jan to Dec 2022'],['Ashri IT · Program Management Consultant','Jan to Dec 2021'],['J.J. Kundalia Arts and Commerce College · Project Manager','Jan 2019 to Dec 2020']];
