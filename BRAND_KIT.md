# Brand Kit — Gokul K Portfolio

> **Digital Brand Guidelines & Design System**  
> **Brand Name:** Gokul K (Gokul Gangadharan)  
> **Specialization:** SharePoint Developer · Frontend Engineer  
> **Location:** Calicut, Kerala, India  

---

## 1. Brand Essence & Positioning

* **Core Identity:** Enterprise-grade engineering meets tactile, modern digital craftsmanship.
* **Tagline:** *SharePoint Developer · Frontend Engineer*
* **Mission Statement:** *"Transforming complex business requirements into intuitive, scalable, and user-friendly digital experiences."*
* **Design Aesthetic:** High-contrast editorial dark-mode, warm organic accents, glassmorphic controls, and subtle audio/haptic feedback.

---

## 2. Color Palette

### Primary & Accent Colors

| Role | Color Name | HEX | RGB | CSS Variable | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Canvas / Background** | Onyx Black | `#151312` | `rgb(21, 19, 18)` | `--color-bg` | Main website background canvas |
| **Primary Accent** | Electric Tangerine | `#F46C38` | `rgb(244, 108, 56)` | `--color-accent-orange` | Brand badge, primary highlight card, active links, glow effects |
| **Secondary Accent** | Acid Lime | `#C5FF41` | `rgb(197, 255, 65)` | `--color-accent-green` | Secondary highlight card, automation/dev badge |
| **Light Canvas** | Pure White | `#FFFFFF` | `rgb(255, 255, 255)` | `--color-white` | Sticky profile card surface, primary headings |
| **Card Surface Text** | Deep Carbon | `#111111` | `rgb(17, 17, 17)` | `--color-black` | Text on the white profile card |
| **Secondary Text** | Muted Warm Gray | `#998F8F` | `rgb(153, 143, 143)` | `--color-gray` | Subtitles, project descriptions, dates |
| **Muted Text / Icons** | Charcoal Slate | `#6A6B6E` | `rgb(106, 107, 110)` | `--color-dark-gray` | Profile location, secondary icons |
| **Glass Surface** | Frosted Dark | `rgba(22, 20, 20, 0.88)` | — | — | Floating navbar, audio player capsule |

### Elevation & Transparency Tokens

```css
/* Card & Glass States */
--color-card-bg: rgba(255, 255, 255, 0);
--color-card-hover: rgba(255, 255, 255, 0.03);
--color-glass-border: rgba(255, 255, 255, 0.08);
--color-glass-surface: rgba(22, 20, 20, 0.88);
--color-accent-orange-glow: rgba(244, 108, 56, 0.2);
```

---

## 3. Typography System

The typography pairs **Poppins** (for bold, characterful geometric headlines) with **Inter** (for razor-sharp legibility across dense data, technical lists, and UI controls).

### Typefaces
* **Display & Headings:** `'Poppins', -apple-system, sans-serif`
* **Body & UI Elements:** `'Inter', -apple-system, sans-serif`

### Type Scale

| Level | Size | Weight | Line Height | Letter Spacing | Font Family | Example Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display** | `68px` | 700 (Bold) | `1.05` | `-0.03em` | Poppins | `SOFTWARE ENGINEER` |
| **Section Title** | `56px` | 700 (Bold) | `1.05` | `-0.02em` | Poppins | `RECENT PROJECTS`, `WORK EXPERIENCE` |
| **Card Title (Large)**| `26px` | 700 (Bold) | `1.15` | `-0.02em` | Poppins | Profile Name (`Gokul K`), Feature cards |
| **Card Title (Medium)**| `22px` | 600 (SemiBold)| `1.25` | `0em` | Poppins | Project Titles, Job Company Names |
| **Body (Regular)** | `15px` | 400 (Regular) | `1.5` | `0em` | Inter | Hero bio, job descriptions, articles |
| **Body (Small)** | `14px` | 400 (Regular) | `1.45` | `0em` | Inter | Profile bio, card summaries |
| **UI Labels / Meta** | `13px` | 500 / 600 | `1.3` | `0.02em` | Inter | Tech stack tags, dates, tool descriptions |
| **Badges / Monogram**| `11px` | 700 (Bold) | `1.0` | `0.12em` | Poppins | `GG` Badge, `PROFESSIONAL WORK` tag |

---

## 4. Brand Mark & Visual Motifs

### 1. Monogram Emblem: `GG`
* **Concept:** Interlocking geometric initial mark.
* **Placement:** Centered inside the top curved arch of the profile card.
* **Format:** Bold uppercase sans-serif with tracked spacing (`letter-spacing: 0.12em`) against the Electric Tangerine fill.

### 2. Graphic Wave Ribbon
* **Concept:** Dual organic sine waves cutting across dynamic cards.
* **Card #1 (Enterprise SharePoint):** Electric Tangerine background with translucent white waves (`rgba(255, 255, 255, 0.25)`).
* **Card #2 (Frontend & Automation):** Acid Lime background with dark ink waves (`rgba(21, 19, 18, 0.18)`).

### 3. Corner Radius Geometry
* **Pill Capsules (Floating Nav, Audio Player, Tags):** `999px` (Full rounded)
* **Standard Cards (Profile, Feature Cards, Job Cards):** `16px`
* **Inner Frames (Tool Icons, Project Thumbnails):** `12px` / `8px`

---

## 5. UI Component Hierarchy

### The Dual Highlight Cards

```
+------------------------------------+  +------------------------------------+
| (Layers Icon)                      |  | (>_ Terminal Icon)                |
|                                    |  |                                    |
| ENTERPRISE SHAREPOINT              |  | FRONTEND ENGINEERING               |
| DEVELOPMENT                        |  | & AUTOMATION                       |
|                                    |  |                                    |
| SPFx, React, Integrations, M365    |  | React · TS · JS · Power Automate   |
|                          [↗ Arrow] |  |                          [↗ Arrow] |
+------------------------------------+  +------------------------------------+
            (Electric Orange)                          (Acid Lime)
```

### Floating Capsule System
* **Navbar:** Centered at top, frosted capsule with 5 icon tools (Home, Projects, Experience, Tools, Thoughts).
* **Sound Bar:** Fixed at bottom-right, pulsing equalizer waves with volume and soundscape themes.

---

## 6. Sound & Micro-Interactions

| Soundscape / Sound Effect | Character | Tone / Spectrum |
| :--- | :--- | :--- |
| **Warm Lo-Fi (Default)** | Ambient chords (F maj9 / C maj7) with analog wow/flutter | Warm, 87Hz – 261Hz with 680Hz lowpass filter |
| **Deep Ambient** | Sub-bass drone with resonant octave overtones | Deep, 65Hz – 261Hz with 320Hz lowpass filter |
| **Zen Chimes** | Sparse pentatonic bell tones | High crystal tones, 392Hz – 880Hz with soft exponential decay |
| **Tactile Hover Pop** | Subtle frequency drop (800Hz → 450Hz over 35ms) | Ultra-soft, 0.02 gain |
| **Tactile Button Click** | Crisp mechanical snap (480Hz → 180Hz over 50ms) | Satisfying micro-haptic |

---

## 7. Motion & Animation Tokens

```css
/* Spring physics for hover lifts and menu expansions */
--transition-spring: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
--transition-smooth: all 0.3s ease;

/* Interactive Transforms */
Card Hover: translateY(-2px) or translateX(4px)
Arrow Icon Hover: translate(2px, -2px)
Equalizer Bounce: 1.2s ease-in-out infinite alternate
```
