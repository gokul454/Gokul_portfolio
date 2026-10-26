# Portfolio Replacement Checklist: Current Data vs. Your Details

This checklist outlines **every single detail** currently displayed on your portfolio website, where it lives in the codebase, and what specific information of yours is needed to replace it.

---

## 1. Profile & Sidebar Card ([`src/components/StickyProfile.tsx`](file:///c:/Users/Gokul%20k/Desktop/Gokul_portfolio/src/components/StickyProfile.tsx))

| Field | Current Placeholder / Value | Your Detail Needed |
| :--- | :--- | :--- |
| **Name** | `Gokul K` | *(Already updated by you!)* |
| **Avatar Photo** | Supabase image URL | *(Already updated by you!)* |
| **Bio / Tagline** | `"A Software Engineer who has developed countless innovative solutions."` | Your custom 1–2 sentence bio describing what you do and your core expertise. |
| **Email Address** | `contact@gokul.dev` | Your real contact email address (e.g., `gokul@gmail.com`). |
| **Social Link 1** | `https://dribbble.com` | Your **GitHub** profile URL (or Dribbble). |
| **Social Link 2** | `https://twitter.com` | Your **Twitter / X** profile URL. |
| **Social Link 3** | `https://instagram.com` | Your **LinkedIn** profile URL (or Instagram). |

---

## 2. Hero Section ([`src/components/HeroSection.tsx`](file:///c:/Users/Gokul%20k/Desktop/Gokul_portfolio/src/components/HeroSection.tsx))

| Field | Current Placeholder / Value | Your Detail Needed |
| :--- | :--- | :--- |
| **Main Headline** | `SOFTWARE ENGINEER` | Your preferred main headline (e.g., `FULL-STACK DEVELOPER` or `SOFTWARE ENGINEER`). |
| **Intro Description** | `"Passionate about creating intuitive and engaging user experiences. Specialize in transforming ideas into beautifully crafted products."` | Your personal summary about what you build, your engineering philosophy, or tech passions. |
| **Stat 1** | `+1` / `YEARS OF EXPERIENCE` | *(Already updated by you!)* |
| **Stat 2** | `+6` / `PROJECTS COMPLETED` | *(Already updated by you!)* |
| **Stat 3** | `∞` / `CONTINUOUS LEARNING` | *(Already updated by you!)* |
| **Orange Highlight Card** | `"DYNAMIC ANIMATION, MOTION DESIGN"` | Your first primary specialty or domain (e.g., `FULL-STACK WEB DEVELOPMENT`, `API & BACKEND ARCHITECTURE`). |
| **Green Highlight Card** | `"FRAMER, FIGMA, WORDPRESS, REACTJS"` | Your core programming languages/frameworks list (e.g., `REACT, TYPESCRIPT, NODE.JS, PYTHON`). |

---

## 3. Projects Showcase ([`src/data/portfolioData.ts`](file:///c:/Users/Gokul%20k/Desktop/Gokul_portfolio/src/data/portfolioData.ts) $\rightarrow$ `projectsData`)

Currently, these 7 template projects are shown. **Replace them with 3 to 6 of your real projects:**

| Project # | What's Currently There | Details of Yours Needed |
| :---: | :--- | :--- |
| **1** | `NajmAI` (SaaS Framer Template) | **Project Name**<br>• Short Description / Category<br>• GitHub or Live Demo URL<br>• Screenshot / Cover image URL |
| **2** | `Damas` (Free Framer Template) | **Project Name**<br>• Short Description / Category<br>• GitHub or Live Demo URL<br>• Screenshot / Cover image URL |
| **3** | `Majd` (Free Portfolio Template) | **Project Name**<br>• Short Description / Category<br>• GitHub or Live Demo URL<br>• Screenshot / Cover image URL |
| **4** | `Faseelh` (Free Framer Template) | *(Optional)* Project 4 details |
| **5** | `ABJAD` (Portfolio Framer Template) | *(Optional)* Project 5 details |
| **6** | `Bayt` (Real Estate Framer Template) | *(Optional)* Project 6 details |
| **7** | `Stabraq` (Portfolio Framer Template) | *(Optional)* Project 7 details |

---

## 4. Work Experience ([`src/data/portfolioData.ts`](file:///c:/Users/Gokul%20k/Desktop/Gokul_portfolio/src/data/portfolioData.ts) $\rightarrow$ `experienceData`)

Currently, these 4 fictitious companies are shown. **Replace them with your actual work experience, internships, or freelance roles:**

| Job # | What's Currently There | Details of Yours Needed |
| :---: | :--- | :--- |
| **1** | `PixelForge Studios` (`Jan 2020 - Present`)<br>Led design team in creating mobile & web apps. | • **Company / Organization Name**<br>• **Job Title / Role**<br>• **Dates / Timeframe** (e.g., `2024 - Present`)<br>• **1–2 sentences** on what you built / contributed<br>• Company URL (optional) |
| **2** | `BlueWave Innovators` (`Jun 2017 - Dec 2019`)<br>Design strategies for new product lines. | • **Company Name**<br>• **Role**<br>• **Dates**<br>• **Responsibilities / Achievements** |
| **3** | `TrendCraft Solutions` (`Mar 2015 - May 2017`)<br>Designed e-commerce interfaces. | • **Company Name**<br>• **Role**<br>• **Dates**<br>• **Responsibilities / Achievements** |
| **4** | `Visionary Labs` (`Sep 2013 - Feb 2015`)<br>Wireframing, prototypes, user research. | • *(Optional)* Role 4 details |

---

## 5. Tools & Tech Stack ([`src/data/portfolioData.ts`](file:///c:/Users/Gokul%20k/Desktop/Gokul_portfolio/src/data/portfolioData.ts) $\rightarrow$ `toolsData`)

Currently, these 6 tools are listed:
1. `Framer` (Website Builder)
2. `Figma` (Design Tool)
3. `Lemon Squeezy` (Payments Provider)
4. `ChatGPT` (AI Assistant)
5. `Notion` (Productivity Tool)
6. `Nextjs` (React framework)

**Details of Yours Needed:**  
Your 6 preferred languages, frameworks, and developer tools:
* e.g., `React`, `TypeScript`, `Node.js`, `Python`, `Tailwind CSS`, `Git`, `PostgreSQL`, `Docker`.

---

## 6. Blog / Thoughts Section ([`src/data/portfolioData.ts`](file:///c:/Users/Gokul%20k/Desktop/Gokul_portfolio/src/data/portfolioData.ts) $\rightarrow$ `blogData`)

Currently, there are 5 template articles:
1. *Starting and Growing a Career in Web Design*
2. *Create a Landing Page That Performs Great*
3. *How Can Designers Prepare for the Future?*
4. *Building a Navigation Component with Variables*
5. *How to Create an Effective Design Portfolio*

**Your Decision / Details Needed:**
* **Option A**: Replace with your own articles (Title, Summary, Full Content).
* **Option B**: Temporarily hide the blog section from the Home page and navbar until you write articles.
* **Option C**: Keep the placeholder articles for now.

---

## 7. Contact Form ([`src/components/ContactForm.tsx`](file:///c:/Users/Gokul%20k/Desktop/Gokul_portfolio/src/components/ContactForm.tsx))

| Field | Current Setup | Your Decision / Detail Needed |
| :--- | :--- | :--- |
| **Submission Action** | Client-side simulation (`setTimeout` success state) | Do you want submissions sent to your email (e.g. using a free service like **Formspree** / **Web3Forms** / **EmailJS**), or keep the mailto link? |
| **Budget Options** | `<$3k`, `$3k - $5k`, `$5k - $10k`, `>$10k` | Keep these budget tiers, or customize them to your preferred project scope? |
