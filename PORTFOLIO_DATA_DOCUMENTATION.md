# Portfolio Data Architecture & Content Guide

This document provides a comprehensive guide to all data, schema definitions, content sources, and customization points across every section and page in this portfolio.

---

## 1. Data Structure Overview

The portfolio's content is organized into two primary categories:
1. **Centralized Collections Data (`src/data/portfolioData.ts`)**: Structured arrays for Projects, Experience, Tools, and Blog articles (replicated from the Framer CMS).
2. **Component-Level Configuration Data (`src/components/`)**: Profile identity, hero statistics, navigation links, and contact options.

```
src/
├── data/
│   └── portfolioData.ts          <-- Projects, Experience, Tools, Blog Articles
├── components/
│   ├── StickyProfile.tsx         <-- Name, avatar, bio, social links
│   ├── HeroSection.tsx           <-- Headline, bio copy, stat counters, feature cards
│   ├── NavBar.tsx                <-- Navigation items, paths, tooltips
│   ├── ContactForm.tsx           <-- Budget options, form handling
│   └── Footer.tsx                <-- Footer text and credits
└── pages/
    ├── HomePage.tsx              <-- Combines sections + showcases top 3 items
    ├── ProjectsPage.tsx          <-- Renders all 7 projects
    ├── ExperiencePage.tsx        <-- Renders all 4 experience items
    ├── ToolsPage.tsx             <-- Renders all 6 tool cards
    ├── BlogPage.tsx              <-- Renders all 5 blog articles
    └── BlogDetailPage.tsx        <-- Dynamic reader for /blog/:slug
```

---

## 2. Centralized Collections Data (`src/data/portfolioData.ts`)

### A. Projects Collection (`projectsData`)
* **Used by**: `HomePage` (first 3 items) and `ProjectsPage` (all items).
* **Interface**:
  ```typescript
  export interface ProjectItem {
    id: string;          // Unique identifier
    title: string;       // Project name
    slug: string;        // URL-friendly identifier
    link: string;        // External demo or template link
    description: string; // Short subtitle/category
    image: string;       // Preview image URL
  }
  ```
* **Current Items**:
  1. **NajmAI**: SaaS Framer Template (`https://framer.link/iij2V3q?duplicateType=siteTemplate`)
  2. **Damas**: Free Framer Template (`https://framer.link/KhRj2A5?duplicateType=siteTemplate`)
  3. **Majd**: Free Portfolio Template (`https://framer.link/BQAw2Te?duplicateType=siteTemplate`)
  4. **Faseelh**: Free Framer Template (`https://faseelh.framer.website/`)
  5. **ABJAD**: Portfolio Framer Template (`https://framer.link/7SZ272J?duplicateType=siteTemplate`)
  6. **Bayt**: Real Estate Framer Template (`https://framer.link/6tghYoZ?duplicateType=siteTemplate`)
  7. **Stabraq**: Portfolio Framer Template (`https://www.framer.com/marketplace/templates/stabraq/?via=mejed_k`)

---

### B. Experience Collection (`experienceData`)
* **Used by**: `HomePage` (first 3 items) and `ExperiencePage` (all items).
* **Interface**:
  ```typescript
  export interface ExperienceItem {
    id: string;          // Unique identifier
    companyName: string; // Employer/Organization name
    slug: string;        // URL-friendly identifier
    link: string;        // External company/profile link
    description: string; // Role overview and achievements
    date: string;        // Employment timeframe (e.g., "Jan 2020 - Present")
  }
  ```
* **Current Items**:
  1. **PixelForge Studios** (`Jan 2020 - Present`): Led the design team in creating user-centric mobile and web applications, improving user experience and increasing engagement.
  2. **BlueWave Innovators** (`Jun 2017 - Dec 2019`): Developed and implemented design strategies for new product lines, collaborated closely with engineers and product managers.
  3. **TrendCraft Solutions** (`Mar 2015 - May 2017`): Designed user interfaces for e-commerce platforms, focusing on usability and visual appeal.
  4. **Visionary Labs** (`Sep 2013 - Feb 2015`): Assisted in the creation of wireframes and prototypes, contributed to user research and testing.

---

### C. Tools Collection (`toolsData`)
* **Used by**: `HomePage` (all 6 items in 2 columns) and `ToolsPage` (all items).
* **Interface**:
  ```typescript
  export interface ToolItem {
    id: string;          // Unique identifier
    title: string;       // Software or technology name
    slug: string;        // URL-friendly identifier
    description: string; // Tool classification
    image: string;       // Icon image URL (60x60px)
    link: string;        // External product URL
  }
  ```
* **Current Items**:
  1. **Framer**: Website Builder (`https://framer.com`)
  2. **Figma**: Design Tool (`https://www.figma.com/`)
  3. **Lemon Squeezy**: Payments Provider (`https://www.lemonsqueezy.com/`)
  4. **ChatGPT**: AI Assistant (`https://chat.openai.com/`)
  5. **Notion**: Productivity Tool (`https://www.notion.so/`)
  6. **Nextjs**: React framework (`https://nextjs.org/`)

---

### D. Blog Articles Collection (`blogData`)
* **Used by**: `HomePage` (first 3 items), `BlogPage` (all 5 items), and `BlogDetailPage` (full reader by slug).
* **Interface**:
  ```typescript
  export interface BlogItem {
    id: string;          // Unique identifier
    title: string;       // Article headline
    slug: string;        // URL routing parameter (/blog/:slug)
    date: string;        // ISO date string
    image: string;       // Banner image URL
    readTime: string;    // Read duration badge (e.g. "5min read")
    summary: string;     // Lead paragraph/excerpt
    content: string;     // Full HTML body formatted from Framer CMS
  }
  ```
* **Current Items**:
  1. **Starting and Growing a Career in Web Design** (`starting-a-career-in-web-design`): Overview of web design growth, roles, and portfolio importance.
  2. **Create a Landing Page That Performs Great** (`create-a-landing-page-that-performs-great`): Best practices for high-converting landing pages.
  3. **How Can Designers Prepare for the Future?** (`how-can-designers-prepare-for-the-future`): UI/UX, AI materials, and automation insights from CSS Day.
  4. **Building a Navigation Component with Variables** (`building-a-navigation-component`): Guide on nested components and smart interactions.
  5. **How to Create an Effective Design Portfolio** (`how-to-create-an-effective-design-portfolio`): Types of design portfolios and web portfolio best practices.

---

## 3. Component-Level Configuration & Content

### A. Sticky Profile (`src/components/StickyProfile.tsx`)
Configured via props with default values:
* **`name`**: `"Gokul K"` (Displayed as primary title)
* **`bio`**: `"A Software Engineer who has developed countless innovative solutions."`
* **`image`**: Avatar image URL (Supabase signed storage image)
* **`email`**: `"mailto:contact@gokul.dev"`
* **Social Links**:
  * Dribbble (`https://dribbble.com`)
  * Twitter / X (`https://twitter.com`)
  * Instagram (`https://instagram.com`)
  * Email link

---

### B. Hero Section (`src/components/HeroSection.tsx`)
* **Headline**: `SOFTWARE` + `<span className="hero-title-muted">ENGINEER</span>`
* **Description**: `"Passionate about creating intuitive and engaging user experiences. Specialize in transforming ideas into beautifully crafted products."`
* **Live Stats**:
  * `+1` YEARS OF EXPERIENCE
  * `+6` PROJECTS COMPLETED
  * `∞` CONTINUOUS LEARNING
* **Dual Feature Cards**:
  * **Orange Card**:
    * Title: `DYNAMIC ANIMATION, MOTION DESIGN`
    * Link: `/experience`
    * Background: `#f46c38` with animated wave SVG
  * **Lime Green Card**:
    * Title: `FRAMER, FIGMA, WORDPRESS, REACTJS`
    * Link: `/projects`
    * Background: `#c5ff41` with dark text and wave SVG

---

### C. Navigation Bar (`src/components/NavBar.tsx`)
Defines the floating capsule items:
```typescript
const navItems = [
  { name: 'Home', path: '/', icon: <Home /> },
  { name: 'Projects', path: '/projects', icon: <Folder /> },
  { name: 'Experience', path: '/experience', icon: <Briefcase /> },
  { name: 'Tools', path: '/tools', icon: <Wrench /> },
  { name: 'Thoughts', path: '/blog', icon: <Edit3 /> }
];
```

---

### D. Contact Form (`src/components/ContactForm.tsx`)
* **Input Fields**:
  * `Name`: Text input (placeholder `"Your Name"`)
  * `Email`: Email input (placeholder `"Your@email.com"`)
  * `Budget`: Select options:
    * `<$3k`
    * `$3k - $5k`
    * `$5k - $10k` (default selected)
    * `>$10k`
  * `Message`: Textarea (placeholder `"Message"`)
* **State Behavior**:
  * `idle`: Shows `"Submit"`
  * `loading`: Renders animated conic circular spinner
  * `success`: Displays `"Thank you"` badge for 3.5 seconds

---

## 4. How to Update or Add Content

### Adding a New Project:
Open [`src/data/portfolioData.ts`](file:///c:/Users/Gokul%20k/Desktop/Gokul_portfolio/src/data/portfolioData.ts) and add a new item to `projectsData`:
```typescript
{
  id: "my-new-project-1",
  title: "My New App",
  slug: "my-new-app",
  link: "https://myapp.com",
  description: "Full-Stack Web Application",
  image: "https://your-image-url.png"
}
```
*It will automatically show on `/projects` and the top 3 will show on the Home page.*

### Adding a New Work Experience:
Add an entry to `experienceData` in `src/data/portfolioData.ts`:
```typescript
{
  id: "exp-new",
  companyName: "Acme Corp",
  slug: "acme-corp",
  link: "https://acme.com",
  description: "Senior Software Engineer building distributed systems.",
  date: "Jan 2024 - Present"
}
```

### Adding a New Tool:
Add an entry to `toolsData` in `src/data/portfolioData.ts`:
```typescript
{
  id: "tool-docker",
  title: "Docker",
  slug: "docker",
  description: "Containerization",
  image: "https://your-icon-url.png",
  link: "https://www.docker.com/"
}
```

### Updating Profile & Bio:
Open [`src/components/StickyProfile.tsx`](file:///c:/Users/Gokul%20k/Desktop/Gokul_portfolio/src/components/StickyProfile.tsx) to update the default `name`, `bio`, `image`, or social links.
