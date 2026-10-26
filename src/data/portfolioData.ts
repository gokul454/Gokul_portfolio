export interface ProjectMetric {
  metric: string;
  label: string;
  detail: string;
}

export interface ProjectModule {
  title: string;
  description: string;
  highlight?: string;
}

export interface ProjectTechGroup {
  category: string;
  skills: string[];
}

export interface ProjectOverview {
  tagline?: string;
  role?: string;
  company?: string;
  location?: string;
  duration?: string;
  status?: string;
  about?: string;
  challenge?: string;
  solution?: string;
  metrics?: ProjectMetric[];
  keyModules?: ProjectModule[];
  techStack?: ProjectTechGroup[];
  architectureHighlights?: string[];
  responsibilities?: string[];
  confidentialityNotice?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  link: string;
  description: string; 
  summary?: string;     
  category?: string;
  image: string;
  overview?: ProjectOverview;
}

export interface ExperienceItem {
  id: string;
  role: string;
  companyName: string;
  location?: string;
  slug: string;
  link: string;
  description: string;
  responsibilities?: string[];
  date: string;
}

export interface ToolItem {
  id: string;
  title: string;
  slug: string;
  description: string;
  image: string;
  link: string;
}

export interface BlogItem {
  id: string;
  title: string;
  slug: string;
  date: string;
  image: string;
  readTime: string;
  summary: string;
  content: string;
}

export const projectsData: ProjectItem[] = [
 
{
  id: "proj-enterprise-sp",
  title: "Enterprise Business Process Solutions",
  slug: "enterprise-business-process-solutions",
  link: "https://github.com/gokulgangadharank",
  category: "Professional Work",
  description:
    "SPFx · React · TypeScript · SharePoint Online · Power Automate",
  summary:
    "Enterprise business process applications featuring custom SPFx forms, workflow automation, SharePoint integrations, document handling, and approval state management.",
  image:
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",

  overview: {
    tagline:
      "Enterprise Business Process Development & Digital Workflow Modernization",
    role: "SharePoint Developer",
    company: "Aufait Technologies",
    location: "Calicut, Kerala, India",
    duration: "2024 – Present",
    status: "Enterprise Application Development",

    about:
      "Contributed to an enterprise business process modernization initiative for Triveni Turbines, developing more than 20 business process modules individually as part of a larger solution documented to cover 36 business processes. The solution uses the Microsoft 365 ecosystem to support custom business forms, approval workflows, centralized document handling, and structured process management.",

    challenge:
      "The project involved translating complex business requirements into consistent digital workflows across multiple departments. Each process required its own form fields, validations, business rules, approval states, and document handling behaviour while maintaining a consistent user experience.",

    solution:
      "Developed custom SharePoint Framework applications using React and TypeScript, integrated SharePoint Online through PnPjs, implemented business-specific validation and workflow state logic, and worked on Power Automate approval workflows. Contributed to functional testing, debugging, issue resolution, and production support.",

    metrics: [
      {
        metric: "20+",
        label: "Business Processes",
        detail:
          "Individually worked on more than 20 business process modules within the enterprise solution."
      },
      {
        metric: "36",
        label: "Documented Project Scope",
        detail:
          "The Functional Requirements Document describes the redevelopment of 36 business processes."
      },
      {
        metric: "5+",
        label: "Core Technology Areas",
        detail:
          "Hands-on contribution across SPFx, React, TypeScript, SharePoint integration, and workflow automation."
      },
      {
        metric: "End-to-End",
        label: "Development Lifecycle",
        detail:
          "Contributions spanning requirements analysis, implementation, testing, debugging, and production support."
      }
    ],

    keyModules: [
      {
        title: "Business Process Forms",
        description:
          "Developed custom SPFx and React interfaces with field validation, conditional rendering, process-specific business rules, and reusable UI patterns.",
        highlight: "SPFx · React · TypeScript"
      },
      {
        title: "Approval Workflow Automation",
        description:
          "Worked on Power Automate workflows and business process transitions supporting submission, approval, rejection, clarification, and resubmission scenarios.",
        highlight: "Power Automate"
      },
      {
        title: "SharePoint Data Integration",
        description:
          "Integrated frontend applications with SharePoint lists and libraries using PnPjs for record operations, reference data, and document-related functionality.",
        highlight: "SharePoint Online · PnPjs"
      },
      {
        title: "Document & Attachment Management",
        description:
          "Implemented document-related functionality, including file uploads and integration with SharePoint document libraries.",
        highlight: "SharePoint Document Libraries"
      },
      {
        title: "Business Logic & State Management",
        description:
          "Implemented process-specific validation, approval states, status-dependent actions, and business rules to support consistent workflow behaviour.",
        highlight: "React · TypeScript · Workflow Logic"
      },
      {
        title: "Testing & Production Support",
        description:
          "Investigated application and workflow issues, tested functional scenarios, debugged integration problems, and supported production applications.",
        highlight: "Debugging · Functional Testing"
      }
    ],

    techStack: [
      {
        category: "Frontend Development",
        skills: [
          "React",
          "TypeScript",
          "SharePoint Framework (SPFx)",
          "HTML5",
          "CSS3"
        ]
      },
      {
        category: "Microsoft 365 Development",
        skills: [
          "SharePoint Online",
          "PnPjs",
          "SharePoint Lists",
          "SharePoint Document Libraries",
          "Power Automate"
        ]
      },
      {
        category: "Engineering Practices",
        skills: [
          "Business Requirements Analysis",
          "Form Validation",
          "Workflow State Management",
          "Integration Debugging",
          "Functional Testing",
          "Production Support"
        ]
      }
    ],

    architectureHighlights: [
      "Component-Based UI Development: Built business process interfaces using React and SPFx.",
      "SharePoint Integration: Connected frontend components with SharePoint lists and document libraries using PnPjs.",
      "Workflow-Oriented Business Logic: Implemented process-specific validations, status transitions, and approval-related behaviour.",
      "Document Handling: Integrated file upload and document library functionality into business process applications.",
      "Maintainability: Followed consistent UI patterns and process-specific implementation structures across multiple modules."
    ],

    responsibilities: [
      "Individually developed and enhanced more than 20 enterprise business process modules.",
      "Built custom SPFx forms and React components using TypeScript.",
      "Translated functional requirements into form behaviour, validations, and business logic.",
      "Implemented SharePoint list and document library integration using PnPjs.",
      "Worked on Power Automate approval workflows and business process state transitions.",
      "Implemented file upload and document handling functionality.",
      "Performed functional testing, debugging, issue resolution, and production support.",
      "Collaborated on requirements analysis and technical implementation of enterprise business applications."
    ],

    confidentialityNotice:
      "Client-confidential information, internal URLs, proprietary business data, and sensitive implementation details are excluded. This case study presents a generalized description of the project and the developer's stated contributions."
  }
},

  {
    id: "proj-olx-clone",
    title: "OLX Marketplace Clone",
    slug: "olx-marketplace-clone",
    link: "https://github.com/gokulgangadharank",
    description: "React · Vite · Firebase",
    summary: "A marketplace interface for browsing, searching, and listing products with Firebase real-time backend.",
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "proj-netflix-clone",
    title: "Netflix UI Clone",
    slug: "netflix-ui-clone",
    link: "https://github.com/gokulgangadharank",
    description: "React · JavaScript · CSS",
    summary: "A streaming-style interface featuring cinematic artwork, responsive carousels, and content browsing.",
    image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "proj-furniture-ecom",
    title: "Furniture E-commerce App",
    slug: "furniture-ecommerce-app",
    link: "https://github.com/gokulgangadharank",
    description: "React · Vite · CSS",
    summary: "A product-focused shopping interface for browsing, filtering, and discovering modern furniture.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "proj-moneymap",
    title: "MoneyMap Expense Tracker",
    slug: "moneymap-expense-tracker",
    link: "https://github.com/gokulgangadharank",
    description: "React · TypeScript · Data visualization",
    summary: "An intuitive expense-tracking concept for managing transactions, budgeting, and monitoring spending trends.",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "proj-todo-app",
    title: "ToDo App",
    slug: "todo-app",
    link: "https://github.com/gokulgangadharank",
    description: "React · JavaScript · CSS",
    summary: "A clean, efficient task-management application for organizing and scheduling everyday activities.",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=600&q=80"
  }
];

export const experienceData: ExperienceItem[] = [
  {
    id: "exp-aufait",
    role: "SharePoint Developer",
    companyName: "Aufait Technologies",
    location: "Calicut, Kerala",
    slug: "aufait-technologies",
    link: "https://aufait.com/",
    description: "Develop enterprise SharePoint solutions using SharePoint Framework (SPFx), React, and TypeScript. Build custom business modules, reusable UI components, and data-driven dashboards. Integrate SharePoint lists, document libraries, and Microsoft 365 services. Implement business workflows and approval processes using Power Automate, and work with SQL stored procedures and backend service integrations.",
    responsibilities: [
      "Develop enterprise SharePoint solutions using SharePoint Framework (SPFx), React, and TypeScript.",
      "Build custom business modules, reusable UI components, and data-driven dashboards.",
      "Integrate SharePoint lists, document libraries, and Microsoft 365 services.",
      "Implement business workflows and approval processes using Power Automate.",
      "Work with SQL stored procedures and backend service integrations for enterprise applications.",
      "Troubleshoot application issues and improve component reliability and maintainability."
    ],
    date: "2024 – Present"
  }
];

export const toolsData: ToolItem[] = [
  // 6 Primary Specialization Tools
  {
    id: "tool-sharepoint",
    title: "SharePoint Online",
    slug: "sharepoint-online",
    description: "Enterprise content and business solutions",
    image: "https://images.unsplash.com/photo-1542744094-24638eff58bb?auto=format&fit=crop&w=200&q=80",
    link: "https://www.microsoft.com/en-us/microsoft-365/sharepoint/collaboration"
  },
  {
    id: "tool-react",
    title: "React",
    slug: "react",
    description: "Component-based frontend development",
    image: "https://raw.githubusercontent.com/github/explore/main/topics/react/react.png",
    link: "https://react.dev"
  },
  {
    id: "tool-typescript",
    title: "TypeScript",
    slug: "typescript",
    description: "Typed, maintainable application code",
    image: "https://raw.githubusercontent.com/github/explore/main/topics/typescript/typescript.png",
    link: "https://www.typescriptlang.org"
  },
  {
    id: "tool-spfx",
    title: "SPFx",
    slug: "spfx",
    description: "Custom SharePoint web parts and extensions",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=200&q=80",
    link: "https://learn.microsoft.com/en-us/sharepoint/dev/spfx/sharepoint-framework-overview"
  },
  {
    id: "tool-power-automate",
    title: "Power Automate",
    slug: "power-automate",
    description: "Workflow and process automation",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=200&q=80",
    link: "https://powerautomate.microsoft.com/"
  },
  {
    id: "tool-m365",
    title: "Microsoft 365",
    slug: "microsoft-365",
    description: "Integrated enterprise productivity solutions",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=200&q=80",
    link: "https://www.microsoft.com/microsoft-365"
  },
  // Secondary Proficiencies
  {
    id: "tool-nodejs",
    title: "Node.js",
    slug: "nodejs",
    description: "Server-side JavaScript runtime & backend APIs",
    image: "https://raw.githubusercontent.com/github/explore/main/topics/nodejs/nodejs.png",
    link: "https://nodejs.org"
  },
  {
    id: "tool-express",
    title: "Express",
    slug: "express",
    description: "Fast, minimal Node.js web and API framework",
    image: "https://raw.githubusercontent.com/github/explore/main/topics/express/express.png",
    link: "https://expressjs.com"
  },
  {
    id: "tool-mongodb",
    title: "MongoDB",
    slug: "mongodb",
    description: "Document-oriented NoSQL database system",
    image: "https://raw.githubusercontent.com/github/explore/main/topics/mongodb/mongodb.png",
    link: "https://www.mongodb.com"
  },
  {
    id: "tool-firebase",
    title: "Firebase",
    slug: "firebase",
    description: "Cloud Firestore, authentication & hosting",
    image: "https://raw.githubusercontent.com/github/explore/main/topics/firebase/firebase.png",
    link: "https://firebase.google.com"
  },
  {
    id: "tool-git",
    title: "Git",
    slug: "git",
    description: "Distributed version control & team collaboration",
    image: "https://raw.githubusercontent.com/github/explore/main/topics/git/git.png",
    link: "https://git-scm.com"
  },
  {
    id: "tool-tailwind",
    title: "Tailwind CSS",
    slug: "tailwind-css",
    description: "Utility-first modern CSS framework",
    image: "https://raw.githubusercontent.com/github/explore/main/topics/tailwind/tailwind.png",
    link: "https://tailwindcss.com"
  }
];

export const blogData: BlogItem[] = [
  {
    id: "U88oOTVPR",
    title: "Building Modern SPFx Web Parts with React & TypeScript",
    slug: "building-modern-spfx-web-parts",
    date: "2024-03-15T00:00:00.000Z",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80",
    readTime: "5min read",
    summary: "A practical guide to architecting modular, enterprise-ready SharePoint Framework extensions and custom business interfaces with React and TypeScript.",
    content: "<p>The SharePoint Framework (SPFx) provides full support for client-side SharePoint development, easy integration with Microsoft Graph, and responsive multi-device experiences. When combined with modern React patterns and strict TypeScript typing, SPFx enables teams to build resilient enterprise solutions that scale seamlessly across organizations.</p><h2>Key Architectural Principles</h2><p>1. Decoupled Business Logic: Keep services isolated from presentation components.<br>2. Reusable Component Design: Leverage Fluent UI design tokens for native Microsoft 365 look and feel.<br>3. Efficient State Management: Minimize re-renders and cache SharePoint list queries using PnPjs.</p>"
  },
  {
    id: "BuzSXz8aN",
    title: "Automating Business Workflows with Power Automate & SharePoint",
    slug: "automating-business-workflows",
    date: "2024-02-10T00:00:00.000Z",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
    readTime: "4min read",
    summary: "How to streamline multi-stage approval processes, document lifecycles, and notification chains across Microsoft 365 ecosystems.",
    content: "<p>Power Automate empowers developers to connect SharePoint document libraries and lists directly into enterprise notification engines, approval hierarchies, and external APIs without brittle custom server code.</p><h2>Best Practices</h2><p>Always implement proper error handling using Scope blocks, use OData filter queries to avoid large list throttling, and maintain environment variables for deployment across dev, staging, and production tenants.</p>"
  },
  {
    id: "lY7SACtrm",
    title: "Frontend Engineering: From Component Design to Scalable Systems",
    slug: "frontend-engineering-scalable-systems",
    date: "2024-01-22T00:00:00.000Z",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80",
    readTime: "6min read",
    summary: "Techniques for crafting clean, accessible, and high-performance user interfaces in modern web applications.",
    content: "<p>Building enduring digital experiences requires a thoughtful balance between aesthetic refinement and engineering rigor. From token-driven styling to fluid responsive layouts, modern web development centers on delivering speed, clarity, and accessibility to end users.</p>"
  }
];
