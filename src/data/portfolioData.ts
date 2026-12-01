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
  client?: string;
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
  id: "proj-primeops",
  title: "PrimeOps — Enterprise Business Process Modernization",
  slug: "primeops-enterprise-business-process-modernization",
  link: "https://github.com/gokulgangadharank",
  category: "Professional Work",

  description:
    "SPFx · React · TypeScript · SharePoint Online · Power Automate · Azure SQL",

  summary:
    "Enterprise business process modernization for Triveni Turbines, involving custom SPFx applications, automated approval workflows, Azure SQL integration, stored procedures, SharePoint document management, and business intelligence dashboards.",

  image:
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",

  overview: {
    tagline:
      "Enterprise Business Process Modernization on the Microsoft Ecosystem",

    role: "SharePoint Developer",
    company: "Aufait Technologies",
    client: "Triveni Turbines Limited",
    location: "Calicut, Kerala, India",
    duration: "4 Months",
    status: "Enterprise Application Development",

    about:
      "PrimeOps was an enterprise business process modernization initiative for Triveni Turbines Limited, focused on migrating and redeveloping business processes from Oracle Primavera Unifier into the Microsoft 365 ecosystem. The documented project scope covered 36 business processes, including 24 workflow-based and 12 non-workflow-based processes. The solution brought together SharePoint Online, SPFx, React, Power Automate, Azure SQL Database, and Power BI to support structured business operations, automated approvals, centralized document management, and process visibility.",

    challenge:
      "The modernization initiative involved transforming multiple existing enterprise business processes into maintainable digital applications. Each process had its own functional requirements, form structures, validations, business rules, approval stages, role-based access requirements, and document management needs. The solution also required reliable integration between SharePoint applications, workflow automation, and structured transactional data stored in Azure SQL Database.",

    solution:
      "Contributed to the development of PrimeOps by building custom SharePoint Framework applications using React and TypeScript, implementing reusable business process components, integrating SharePoint Online through PnPjs, and developing process-specific validations and workflow logic. Integrated frontend applications with Azure SQL operations through HTTP-triggered Power Automate flows that execute SQL stored procedures. Also contributed to SharePoint document handling, role-based access control, workflow implementation, and Power BI dashboards.",

    metrics: [
      {
        metric: "36",
        label: "Business Processes",
        detail:
          "Documented project scope covering 24 workflow-based and 12 non-workflow-based business processes."
      },
      {
        metric: "20+",
        label: "Modules Worked On",
        detail:
          "Business process module contributions across frontend development and enterprise application functionality."
      },
      {
        metric: "24",
        label: "Workflow-Based Processes",
        detail:
          "Processes involving workflow-driven business operations and approval requirements."
      },
      {
        metric: "12",
        label: "Non-Workflow Processes",
        detail:
          "Processes documented without workflow-based approval requirements."
      }
    ],

    keyModules: [
      {
        title: "OT Risk",
        description:
          "Developed business functionality for Order Transmittal Risk, including frontend implementation, business data mapping, and integration with the process application.",
        highlight: "SPFx · React · Azure SQL"
      },
      {
        title: "Initial Cash Flow Plan",
        description:
          "Developed the Initial Cash Flow Plan module and its business functionality, including integration with the order approval lifecycle.",
        highlight: "React · TypeScript · Business Logic"
      },
      {
        title: "Billing Breakup",
        description:
          "Implemented the Billing Breakup business process interface and associated application functionality.",
        highlight: "SPFx · React · SQL Integration"
      },
      {
        title: "Minutes of Meeting (MOM)",
        description:
          "Developed the MOM module with structured form functionality, participant selection, date and time handling, and database integration.",
        highlight: "React · SharePoint · SQL Stored Procedures"
      },
      {
        title: "SQDCM",
        description:
          "Worked on the SQDCM process module, including form development, workflow stages, status handling, and business-specific validation.",
        highlight: "SPFx · React · Workflow Logic"
      },
      {
        title: "Deviation Request",
        description:
          "Developed Deviation Request functionality involving process-specific status handling, approver configuration, and business form implementation.",
        highlight: "React · SharePoint · Role-Based Access"
      },
      {
        title: "Additional Business Process Modules",
        description:
          "Contributed to other business process modules within the PrimeOps platform, implementing reusable frontend patterns, process-specific business rules, integrations, and workflow functionality.",
        highlight: "SPFx · React · Microsoft 365"
      }
    ],

    techStack: [
      {
        category: "Frontend Development",
        skills: [
          "React",
          "TypeScript",
          "SharePoint Framework (SPFx)",
          "JavaScript",
          "HTML5",
          "CSS3",
          "Reusable React Components"
        ]
      },
      {
        category: "Microsoft 365 & SharePoint",
        skills: [
          "SharePoint Online",
          "PnPjs",
          "SharePoint Lists",
          "SharePoint Document Libraries",
          "SharePoint Permissions",
          "Microsoft Entra ID"
        ]
      },
      {
        category: "Workflow & Backend Integration",
        skills: [
          "Power Automate",
          "HTTP-Triggered Flows",
          "SQL Stored Procedures",
          "CRUD Operations",
          "Azure SQL Database",
          "Frontend-to-Database Integration"
        ]
      },
      {
        category: "Business Intelligence",
        skills: [
          "Power BI",
          "Business Process Dashboards",
          "Data Visualization",
          "Process Reporting"
        ]
      },
      {
        category: "Engineering Practices",
        skills: [
          "Business Requirements Analysis",
          "Form Validation",
          "Workflow State Management",
          "Role-Based Access Control",
          "Reusable Architecture",
          "Integration Debugging",
          "Functional Testing"
        ]
      }
    ],

    architectureHighlights: [
      "Frontend Application Layer: Developed custom business process applications using SPFx, React, and TypeScript.",
      "SharePoint Integration: Used SharePoint Online and PnPjs for list operations, reference data, permissions, and document library functionality.",
      "Workflow Automation Layer: Used Power Automate to implement business process automation and approval-related operations.",
      "Database Integration: Connected frontend applications to Azure SQL operations through HTTP-triggered Power Automate flows.",
      "Stored Procedure Execution: Implemented database CRUD integration using SQL stored procedures executed by Power Automate.",
      "Document Management: Integrated SharePoint document libraries for business process attachments and document handling.",
      "Business Intelligence: Contributed to Power BI dashboards for business process reporting and visibility.",
      "Reusable Application Architecture: Developed reusable React components and consistent implementation patterns across multiple business process modules."
    ],

    responsibilities: [
      "Contributed to the development of more than 20 business process modules within the PrimeOps enterprise solution.",
      "Developed custom SPFx applications and reusable React components using TypeScript.",
      "Personally worked on modules including OT Risk, Initial Cash Flow Plan, Billing Breakup, MOM, SQDCM, and Deviation Request.",
      "Translated functional requirements into frontend functionality, business validations, and process-specific logic.",
      "Integrated SharePoint Online lists and document libraries using PnPjs.",
      "Integrated frontend applications with Azure SQL operations through HTTP-triggered Power Automate flows.",
      "Implemented CRUD operations using SQL stored procedures executed through Power Automate.",
      "Worked on Power Automate workflows and business process approval transitions.",
      "Implemented role-based access control and status-dependent application behaviour.",
      "Developed reusable components and maintained consistent application patterns across modules.",
      "Contributed to Power BI dashboards and business process reporting.",
      "Performed functional testing, integration debugging, issue resolution, and application enhancements."
    ],

    confidentialityNotice:
      "PrimeOps was developed as part of a client engagement with Triveni Turbines Limited. Client-confidential information, proprietary business data, internal URLs, database credentials, and sensitive implementation details are excluded. This case study presents a generalized description of the project and the developer's contributions."
  }
},




{
  id: "proj-zay-salesman-tracking",
  title: "Zay — Salesman Tracking Application",
  slug: "zay-salesman-tracking-application",
  link: "https://github.com/gokulgangadharank",
  category: "Professional Work",

  description:
    "React · TypeScript · Admin Panel · Sales Force Automation",

  summary:
    "Web-based administration panel for a sales force automation platform, featuring dashboards, user and role management, salesman administration, route and customer management, master data maintenance, merchandiser management, and reporting interfaces.",

  image:
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",

  overview: {
    tagline:
      "Sales Force Automation & Field Operations Management",

    role: "Admin Panel Frontend Developer",
    company: "Aufait Technologies",
    client: "Zaharat Al Yasmeen (Zay)",
    location: "Calicut, Kerala, India",
    duration: "Not specified",
    status: "Enterprise Application Development",

    about:
      "Zay Salesman Tracking Application is a sales force automation initiative designed to digitize and improve field sales operations. The overall solution supports salesman activities, customer visits, route management, geo-fenced attendance, sales orders, payment collection, merchandiser performance tracking, and business reporting. My contribution focused on developing the web-based administration panel using React and TypeScript, providing administrative interfaces for managing users, roles, salesmen, routes, customers, master data, and merchandiser operations, along with dashboards and reporting functionality.",

    challenge:
      "The application required a centralized administration interface to support the operational requirements of a field sales management system. Administrative users needed visibility into sales activities and access to management functionality for users, roles, salesmen, routes, customers, master data, and merchandiser operations. The admin panel also needed to present business information through dashboards and reports in a structured and accessible interface.",

    solution:
      "Developed the admin panel frontend using React and TypeScript, implementing administrative dashboards and management interfaces across multiple functional areas. Worked on user and role management, salesman administration, route and customer management, master data maintenance, merchandiser management, and reporting interfaces. Focused on building structured, reusable frontend functionality aligned with the application's business requirements.",

    metrics: [
      {
        metric: "9",
        label: "Admin Functional Areas",
        detail:
          "Frontend contribution across dashboard, user management, role management, salesman management, route and customer management, master data, merchandiser management, reports, and additional administration functionality."
      },
      {
        metric: "React",
        label: "Frontend Framework",
        detail:
          "Used React to develop the web-based administration interface."
      },
      {
        metric: "TypeScript",
        label: "Development Language",
        detail:
          "Used TypeScript for frontend application development."
      }
    ],

    keyModules: [
      {
        title: "Admin Dashboard",
        description:
          "Developed the administrative dashboard interface to provide centralized visibility into the application's business operations and management information.",
        highlight: "React · TypeScript · Dashboard UI"
      },
      {
        title: "User Management",
        description:
          "Developed administrative interfaces for managing application users and supporting user administration requirements.",
        highlight: "React · TypeScript · User Administration"
      },
      {
        title: "Role & Permission Management",
        description:
          "Worked on frontend functionality for managing user roles and permission-related administration requirements.",
        highlight: "Role-Based Administration"
      },
      {
        title: "Salesman Management",
        description:
          "Developed administrative interfaces for managing salesmen within the field sales application.",
        highlight: "React · TypeScript · Sales Administration"
      },
      {
        title: "Route & Customer Management",
        description:
          "Implemented frontend interfaces supporting route administration, customer management, and field sales operational requirements.",
        highlight: "Route Management · Customer Administration"
      },
      {
        title: "Master Data Management",
        description:
          "Developed master data administration interfaces supporting centralized maintenance of application reference information.",
        highlight: "React · TypeScript · Master Data"
      },
      {
        title: "Merchandiser Management",
        description:
          "Worked on administrative frontend functionality related to merchandiser management and the application's merchandising operations.",
        highlight: "Merchandiser Administration"
      },
      {
        title: "Reports & Analytics",
        description:
          "Developed reporting and analytics interfaces to present business and operational information for administrative users.",
        highlight: "Dashboard UI · Reporting"
      },
      {
        title: "Additional Administration Features",
        description:
          "Contributed to additional admin panel functionality based on the application's requirements.",
        highlight: "React · TypeScript"
      }
    ],

    techStack: [
      {
        category: "Frontend Development",
        skills: [
          "React",
          "TypeScript"
        ]
      },
      {
        category: "Application Development",
        skills: [
          "Admin Panel Development",
          "Dashboard Development",
          "User Management Interfaces",
          "Role Management Interfaces",
          "Master Data Management Interfaces",
          "Reporting Interfaces"
        ]
      },
      {
        category: "Business Domain",
        skills: [
          "Sales Force Automation",
          "Salesman Management",
          "Route & Customer Management",
          "Merchandiser Management",
          "Business Reporting"
        ]
      }
    ],

    architectureHighlights: [
      "Admin Application Layer: Developed the web-based administration frontend using React and TypeScript.",
      "Dashboard Interface: Built administrative dashboard functionality for centralized business visibility.",
      "User Administration: Developed interfaces supporting user and role management.",
      "Sales Operations Management: Implemented frontend functionality for salesman, route, and customer administration.",
      "Master Data Administration: Developed interfaces for maintaining application master data.",
      "Merchandiser Administration: Contributed to the administrative functionality supporting merchandiser operations.",
      "Reporting Interface: Developed reporting and analytics frontend functionality for business users."
    ],

    responsibilities: [
      "Developed the web-based admin panel frontend using React and TypeScript.",
      "Built administrative dashboard interfaces.",
      "Implemented user management functionality.",
      "Developed role and permission management interfaces.",
      "Worked on salesman management functionality.",
      "Developed route and customer management interfaces.",
      "Implemented master data management interfaces.",
      "Worked on merchandiser management functionality.",
      "Developed reports and analytics interfaces.",
      "Contributed to additional administration features based on project requirements.",
      "Translated administrative business requirements into frontend functionality."
    ],

    confidentialityNotice:
      "This case study presents a generalized description of the Zay Salesman Tracking Application and my admin panel frontend contribution. Client-confidential information, proprietary business data, internal URLs, and sensitive implementation details are excluded."
  }
},


{
  id: "proj-sasiq-corporate-dms",
  title: "SASIQ — Corporate Document Management System",
  slug: "sasiq-corporate-document-management-system",
  link: "https://github.com/gokulgangadharank",
  category: "Professional Work",

  description:
    "SPFx · React · TypeScript · SharePoint Online · Document Management",

  summary:
    "Enterprise document management application developed entirely on SharePoint Online using SPFx, React, and TypeScript, featuring centralized corporate records, project document management, metadata handling, approval workflows, role-based permissions, document version history, and administrative reporting.",

  image:
    "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=600&q=80",

  overview: {
    tagline:
      "Enterprise Document Management & Governance on SharePoint Online",

    role: "SharePoint Developer",
    company: "Aufait Technologies",
    client: "Shams Al Sabah General Contracting Co. Ltd.",
    location: "Calicut, Kerala, India",
    duration: "Not specified",
    status: "Enterprise Application Development",

    about:
      "SASIQ Corporate Document Management System is an enterprise document management application developed entirely on SharePoint Online using SharePoint Framework (SPFx), React, and TypeScript. The application provides a centralized environment for managing corporate records and project documents through structured document repositories, department-based folder hierarchies, metadata management, approval workflows, document version history, and role-based access controls. The solution also includes administrative configuration and reporting capabilities to support document governance and operational visibility across the organization.",

    challenge:
      "The organization required a centralized document management solution to organize corporate records and project-related documents across multiple departments and projects. The application needed standardized folder structures, structured metadata capture, controlled document uploads, department-level approval workflows, and granular access permissions. It also required document tracking, version history, approval visibility, global search, and management reports while maintaining a consistent and responsive user experience within the SharePoint Online environment.",

    solution:
      "Developed the SASIQ Corporate DMS application using SharePoint Framework (SPFx), React, and TypeScript, leveraging SharePoint Online as the application platform. Implemented all nine major functional areas, including dashboard, Company Records, Project Documents, document upload, document details and preview, approval management, global search, reporting, and administration. Developed document management interfaces, structured folder navigation, metadata handling, approval-related functionality, and administrative experiences aligned with the application's functional requirements. Worked within the SharePoint Online environment to support centralized document organization, permission-oriented access, and document governance.",

    metrics: [
      {
        metric: "9",
        label: "Functional Areas Developed",
        detail:
          "Worked across all major application areas, covering dashboard, document management, uploads, approvals, search, reporting, and administration."
      },
      {
        metric: "2",
        label: "Document Management Areas",
        detail:
          "Implemented Company Records and Project Documents experiences for organizing corporate and project-related files."
      },
      {
        metric: "SPFx",
        label: "Application Framework",
        detail:
          "Developed the application using SharePoint Framework within SharePoint Online."
      },
      {
        metric: "SharePoint Online",
        label: "Application Platform",
        detail:
          "Built the document management solution entirely within the Microsoft SharePoint Online environment."
      }
    ],

    keyModules: [
      {
        title: "Dashboard",
        description:
          "Developed the main dashboard with document activity summaries, KPI cards, recent documents, pending approvals, quick navigation, and document upload access.",
        highlight: "SPFx · React · Dashboard UI"
      },
      {
        title: "Company Records",
        description:
          "Implemented centralized corporate document management with department-based folder navigation, expandable folder hierarchies, breadcrumbs, document listings, filtering, and document details access.",
        highlight: "SharePoint Online · Document Libraries"
      },
      {
        title: "Project Documents",
        description:
          "Developed project-based document management interfaces with structured project folder hierarchies, department organization, folder navigation, and access-oriented document visibility.",
        highlight: "SPFx · React · Project Document Management"
      },
      {
        title: "Document Upload & Metadata Management",
        description:
          "Implemented document upload functionality with document area selection, folder path selection, file attachment, metadata capture, and approval-related configuration.",
        highlight: "React · TypeScript · Metadata Management"
      },
      {
        title: "Document Details, Preview & Sharing",
        description:
          "Developed document detail interfaces covering descriptive, technical, and administrative metadata, approval information, activity history, document preview, sharing, download, and version history experiences.",
        highlight: "Document Lifecycle · Version History"
      },
      {
        title: "My Approvals",
        description:
          "Implemented approval management interfaces for reviewing pending documents, previewing document information, and performing approval or rejection actions with corresponding comments.",
        highlight: "SPFx · React · Approval Management"
      },
      {
        title: "Global Document Search",
        description:
          "Developed global search functionality and search results interfaces with filtering options for document status, type, and project, supporting document discovery across the application.",
        highlight: "React · Search Interface · Document Discovery"
      },
      {
        title: "Reports & Analytics",
        description:
          "Developed management reporting interfaces for monitoring document uploads, approved documents, documents under review, pending approvals, and department-level document activity.",
        highlight: "React · Reporting · Business Visibility"
      },
      {
        title: "Settings & Administration",
        description:
          "Implemented administrative interfaces for managing roles and access, project configuration, department settings, workflow configuration, folder structures, and administrative access.",
        highlight: "SPFx · React · Administration"
      }
    ],

    techStack: [
      {
        category: "Frontend Development",
        skills: [
          "React",
          "TypeScript",
          "SharePoint Framework (SPFx)",
          "JavaScript",
          "HTML5",
          "CSS3",
          "Reusable React Components"
        ]
      },
      {
        category: "Microsoft 365 & SharePoint",
        skills: [
          "SharePoint Online",
          "SharePoint Lists",
          "SharePoint Document Libraries",
          "SharePoint Folder Structures",
          "SharePoint Permissions",
          "SharePoint-Based Application Development"
        ]
      },
      {
        category: "Document Management",
        skills: [
          "Enterprise Document Management",
          "Document Upload",
          "Metadata Management",
          "Document Version History",
          "Document Preview",
          "Document Sharing",
          "Document Classification"
        ]
      },
      {
        category: "Workflow & Access Management",
        skills: [
          "Document Approval Workflows",
          "Multi-Level Approval Processes",
          "Approval and Rejection Handling",
          "Department-Level Access",
          "Folder-Level Permissions",
          "Role-Based Access Control"
        ]
      },
      {
        category: "Application Functionality",
        skills: [
          "Dashboard Development",
          "Global Search",
          "Reports and Analytics",
          "Administrative Configuration",
          "Responsive UI Development",
          "Reusable Component Architecture"
        ]
      }
    ],

    architectureHighlights: [
      "Application Platform: Developed the complete application within Microsoft SharePoint Online using the SharePoint Framework (SPFx).",
      "Frontend Architecture: Used React and TypeScript to build component-based application interfaces and reusable frontend functionality.",
      "Document Management: Organized corporate records and project documents through structured SharePoint document management experiences.",
      "Data Organization: Designed application interfaces around department-based and project-based document structures and metadata requirements.",
      "Metadata Management: Implemented document metadata capture and presentation across descriptive, technical, and administrative information.",
      "Approval Management: Developed interfaces supporting department-level approval workflows, multiple approval levels, and approval/rejection actions.",
      "Access Management: Implemented permission-oriented application functionality aligned with department-level and folder-level access requirements.",
      "Document Lifecycle: Developed document details, preview, sharing, download, activity history, and version history experiences.",
      "Reporting: Implemented reporting interfaces for document status monitoring, pending approvals, and management visibility.",
      "Administration: Developed configuration interfaces for users, departments, workflows, projects, folder structures, and administrative access."
    ],

    responsibilities: [
      "Developed all nine major functional areas of the SASIQ Corporate DMS application.",
      "Built the complete SharePoint Online application using SharePoint Framework (SPFx), React, and TypeScript.",
      "Developed dashboard interfaces with document activity summaries, KPI cards, recent documents, and pending approvals.",
      "Implemented Company Records and Project Documents management interfaces.",
      "Developed structured folder navigation, document listings, breadcrumbs, and document browsing functionality.",
      "Implemented document upload interfaces and metadata management functionality.",
      "Developed document details, preview, sharing, download, and version history experiences.",
      "Built My Approvals interfaces supporting document review, approval, and rejection functionality.",
      "Developed global document search and search result filtering interfaces.",
      "Implemented reporting interfaces for document status and approval monitoring.",
      "Developed administrative interfaces for role and access management, project configuration, workflow management, department management, and folder structure configuration.",
      "Worked on permission-oriented application functionality supporting department-level and folder-level access requirements.",
      "Developed reusable React components and maintained consistent frontend implementation patterns across application modules.",
      "Translated functional requirements into structured, responsive application interfaces and business functionality."
    ],

    confidentialityNotice:
      "SASIQ Corporate Document Management System was developed as part of a client engagement with Shams Al Sabah General Contracting Co. Ltd. Client-confidential information, proprietary business documents, internal SharePoint URLs, user information, and sensitive implementation details are excluded. This case study presents a generalized description of the application and the developer's contributions."
  }
},



{
  id: "proj-mrs-bectors-ptms",
  title: "PTMS — Plant Tour Management System",
  slug: "mrs-bectors-plant-tour-management-system",
  link: "https://github.com/gokulgangadharank",
  category: "Professional Work",

  description:
    "SharePoint Classic · JavaScript · SharePoint Lists · Dataverse · PWA · IndexedDB",

  summary:
    "Enterprise Plant Tour Management System enhancement for M.R. Bectors, involving legacy SharePoint Classic application development, cross-platform offline PWA enhancements, SharePoint Lists, Microsoft Dataverse, IndexedDB-based offline functionality, and operational workflow improvements across plant operations.",

  image:
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80",

  overview: {
    tagline:
      "Enterprise Plant Operations, Quality Monitoring & Offline Mobile Management",

    role: "SharePoint & PWA Developer",
    company: "Aufait Technologies",
    client: "M.R. Bectors Food Specialities Ltd.",
    location: "Calicut, Kerala, India",
    duration: "Not specified",
    status: "Legacy Application Enhancement",

    about:
      "The Plant Tour Management System (PTMS) is an enterprise application developed for M.R. Bectors Food Specialities Ltd. to streamline plant inspections, record operational observations, monitor abnormalities, and track issues through resolution. The project involved enhancing an existing legacy SharePoint Classic application and its cross-platform offline-capable Progressive Web Application (PWA) to accommodate new business requirements. My contribution covered both platforms, working with a custom SharePoint source-code deployment approach, SharePoint Lists for master data, Microsoft Dataverse for application data, and IndexedDB for local offline data handling in the PWA.",

    challenge:
      "The existing PTMS application required enhancements across multiple operational areas, including ALC, Food Safety, Packaging Operations, Mixing & Baking, CCP, OPRP, and Sieve & Magnets. The new requirements involved changes to evaluation forms, mandatory field validations, defect calculations, progress tracking, dashboard filters, cycle management, escalation conditions, and notification behaviour. These enhancements needed to be implemented across both the legacy SharePoint Classic application and the cross-platform mobile PWA while maintaining consistency in their data handling approach and supporting offline mobile usage.",

    solution:
      "Contributed to the enhancement of both the SharePoint Classic application and its cross-platform PWA. In SharePoint, developed and maintained application source files within the BECTORSSOURCODE document library and rendered the functionality through SharePoint Site Pages such as ALC.aspx. Used SharePoint Lists for master data and Microsoft Dataverse as the application database. Implemented corresponding business requirement enhancements in the PWA using the same SharePoint Lists and Dataverse data approach, with IndexedDB supporting local offline data handling. Worked on operational forms, business validations, defect calculations, evaluation progress, cycle behaviour, dashboard filtering, and escalation-related requirements across the application.",

    metrics: [
      {
        metric: "2",
        label: "Application Platforms",
        detail:
          "Worked on both the legacy SharePoint Classic application and its cross-platform offline-capable PWA."
      },
      {
        metric: "2",
        label: "Operational Data Sources",
        detail:
          "Worked with SharePoint Lists for master data and Microsoft Dataverse for application data."
      },
      {
        metric: "IndexedDB",
        label: "Offline Data Storage",
        detail:
          "Used IndexedDB for local data handling and offline functionality in the PWA."
      },
      {
        metric: "7",
        label: "Requirement Areas",
        detail:
          "Enhancements covered ALC, Food Safety, Packaging Operations, Mixing & Baking, CCP, OPRP, and Sieve & Magnets."
      }
    ],

    keyModules: [
      {
        title: "ALC",
        description:
          "Implemented requirement enhancements involving multiple supporting attachments, critical observation updates, progress bar behaviour, template selection, multi-selection, dashboard date and line filters, delayed-status escalation, and shift executive management.",
        highlight: "SharePoint Classic · PWA · Business Logic"
      },
      {
        title: "Food Safety",
        description:
          "Worked on food safety evaluation enhancements involving dropdown options, PCI-related requirements, PPE possible-defect calculations, sample size handling, and additional defect classification requirements.",
        highlight: "Validation · Calculations · Evaluation Logic"
      },
      {
        title: "Packaging Operations",
        description:
          "Implemented enhancements involving submission notification behaviour, SKU and product-name consistency, PAPA and PQI defect summaries, category-wise defect percentages, evaluation completion handling, and defect categorization.",
        highlight: "Operational Forms · Defect Tracking"
      },
      {
        title: "Mixing & Baking",
        description:
          "Worked on mandatory parameter completion, baking-time standards, product-specific specifications, cycle transition behaviour, and deviation-related escalation requirements for operational parameters.",
        highlight: "Business Rules · Cycle Management · Escalation"
      },
      {
        title: "CCP & OPRP",
        description:
          "Implemented cycle management requirement changes to prevent automatic initiation of Cycle 2 after Cycle 1 completion for CCP and OPRP evaluations.",
        highlight: "Evaluation Workflow · Cycle Management"
      },
      {
        title: "Sieve & Magnets",
        description:
          "Worked on line-wise configuration requirements for Sieve and Magnets, supporting operational evaluation across the specified production lines.",
        highlight: "Line-Based Configuration · Operational Forms"
      },
      {
        title: "Offline PWA Functionality",
        description:
          "Worked on the cross-platform PWA enhancements using the same SharePoint Lists and Dataverse data approach as the SharePoint application, with IndexedDB supporting local offline data handling.",
        highlight: "PWA · Dataverse · SharePoint Lists · IndexedDB"
      }
    ],

    techStack: [
      {
        category: "SharePoint Development",
        skills: [
          "SharePoint Classic",
          "SharePoint Online",
          "SharePoint Site Pages",
          "SharePoint Document Libraries",
          "SharePoint Lists",
          "Custom JavaScript Development",
          "Source Code Library Integration"
        ]
      },
      {
        category: "Progressive Web Application",
        skills: [
          "Progressive Web Applications (PWA)",
          "Cross-Platform Mobile Development",
          "Offline Application Functionality",
          "IndexedDB",
          "Local Browser Data Storage"
        ]
      },
      {
        category: "Data Management",
        skills: [
          "Microsoft Dataverse",
          "SharePoint Lists",
          "Master Data Management",
          "Application Data Management",
          "Offline Data Handling"
        ]
      },
      {
        category: "Plant Operations & Business Logic",
        skills: [
          "Plant Tour Management",
          "Food Safety Evaluation",
          "Defect Tracking",
          "Quality Inspection",
          "Operational Checklists",
          "Form Validation",
          "Business Rule Implementation",
          "Cycle Management",
          "Escalation Handling"
        ]
      },
      {
        category: "Application Enhancement",
        skills: [
          "Legacy Application Modernization",
          "Functional Requirement Analysis",
          "Cross-Platform Feature Enhancement",
          "Dashboard Enhancements",
          "Offline Application Development",
          "Integration Debugging",
          "Functional Testing"
        ]
      }
    ],

    architectureHighlights: [
      "Legacy SharePoint Application: Enhanced the existing SharePoint Classic application rather than rebuilding the original system.",
      "Source Code Management: Maintained application source files in the BECTORSSOURCODE SharePoint document library.",
      "Page Rendering: Rendered application functionality through SharePoint Site Pages such as ALC.aspx.",
      "Master Data Management: Used SharePoint Lists to maintain application master data.",
      "Application Data Layer: Used Microsoft Dataverse as the application's database.",
      "Cross-Platform PWA: Enhanced the existing Progressive Web Application to support mobile plant operations.",
      "Shared Data Approach: Used the same SharePoint Lists and Dataverse data approach across the SharePoint application and PWA.",
      "Offline Data Storage: Used IndexedDB for local data handling and offline functionality within the PWA.",
      "Business Logic: Implemented operational validations, calculations, evaluation requirements, cycle behaviour, and escalation-related enhancements across application areas."
    ],

    responsibilities: [
      "Worked on new functional requirements and enhancements for the existing M.R. Bectors Plant Tour Management System.",
      "Developed and maintained functionality in the legacy SharePoint Classic application.",
      "Worked with the BECTORSSOURCODE SharePoint document library for application source files.",
      "Implemented application functionality rendered through SharePoint Site Pages such as ALC.aspx.",
      "Worked with SharePoint Lists for master data management.",
      "Integrated application functionality with Microsoft Dataverse for application data operations.",
      "Developed corresponding enhancements for the cross-platform offline-capable PWA.",
      "Worked with IndexedDB for local data handling and offline functionality in the PWA.",
      "Implemented operational form enhancements and business-specific validation requirements.",
      "Worked on food safety and defect calculation requirements, including PCI and PPE-related functionality.",
      "Implemented packaging evaluation, defect categorization, and progress tracking enhancements.",
      "Worked on Mixing & Baking operational rules, mandatory parameter completion, and cycle management.",
      "Implemented CCP and OPRP cycle behaviour changes and line-wise Sieve and Magnets requirements.",
      "Worked on dashboard filters, status handling, notification requirements, and escalation-related enhancements.",
      "Maintained consistency between SharePoint and PWA functionality while implementing the new requirements.",
      "Performed functional testing, debugging, and enhancements across both application platforms."
    ],

    confidentialityNotice:
      "The Plant Tour Management System was developed and enhanced as part of a client engagement with M.R. Bectors Food Specialities Ltd. Client-confidential information, internal SharePoint URLs, proprietary operational data, source code, database details, and sensitive implementation information are excluded. This case study presents a generalized description of the legacy application enhancements and the developer's contributions."
  }
},



  // {
  //   id: "proj-olx-clone",
  //   title: "OLX Marketplace Clone",
  //   slug: "olx-marketplace-clone",
  //   link: "https://github.com/gokulgangadharank",
  //   description: "React · Vite · Firebase",
  //   summary: "A marketplace interface for browsing, searching, and listing products with Firebase real-time backend.",
  //   image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=600&q=80"
  // },
  // {
  //   id: "proj-netflix-clone",
  //   title: "Netflix UI Clone",
  //   slug: "netflix-ui-clone",
  //   link: "https://github.com/gokulgangadharank",
  //   description: "React · JavaScript · CSS",
  //   summary: "A streaming-style interface featuring cinematic artwork, responsive carousels, and content browsing.",
  //   image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?auto=format&fit=crop&w=600&q=80"
  // },
  // {
  //   id: "proj-furniture-ecom",
  //   title: "Furniture E-commerce App",
  //   slug: "furniture-ecommerce-app",
  //   link: "https://github.com/gokulgangadharank",
  //   description: "React · Vite · CSS",
  //   summary: "A product-focused shopping interface for browsing, filtering, and discovering modern furniture.",
  //   image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80"
  // },
  // {
  //   id: "proj-moneymap",
  //   title: "MoneyMap Expense Tracker",
  //   slug: "moneymap-expense-tracker",
  //   link: "https://github.com/gokulgangadharank",
  //   description: "React · TypeScript · Data visualization",
  //   summary: "An intuitive expense-tracking concept for managing transactions, budgeting, and monitoring spending trends.",
  //   image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80"
  // },
  // {
  //   id: "proj-todo-app",
  //   title: "ToDo App",
  //   slug: "todo-app",
  //   link: "https://github.com/gokulgangadharank",
  //   description: "React · JavaScript · CSS",
  //   summary: "A clean, efficient task-management application for organizing and scheduling everyday activities.",
  //   image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=600&q=80"
  // }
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
