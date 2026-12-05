<div align="center">

# Ashwin Sivaram — Personal Portfolio

**AI & Data Science Developer • Problem Solver • Technology Enthusiast**

*Minimal in appearance. Powerful in identity. Intelligent in execution.*

[![React](https://img.shields.io/badge/React-19.0-0a0d12?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-0a0d12?style=for-the-badge&logo=typescript&logoColor=3178C6)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-0a0d12?style=for-the-badge&logo=tailwind-css&logoColor=06B6D4)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-6.1-0a0d12?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vitejs.dev/)
[![Google Apps Script](https://img.shields.io/badge/Google_Sheets_API-Apps_Script-0a0d12?style=for-the-badge&logo=googlesheets&logoColor=34A853)](https://developers.google.com/apps-script)

[Overview](#-overview) • [Design System](#-design-system) • [Featured Projects](#-featured-engineering-projects) • [Contact Pipeline](#-serverless-contact-pipeline) • [Project Structure](#-project-structure) • [Setup](#-local-development) • [Connect](#-connect)

</div>

---

## 📌 Overview

This repository contains the source code for the personal portfolio website of **Ashwin Sivaram** — an undergraduate pursuing **B.Tech in Artificial Intelligence and Data Science** at **Sri Shakthi Institute of Engineering and Technology (SIET)**, Coimbatore (`Second Year | CGPA: 8.50`).

Designed to feel like a polished personal technology brand rather than a generic student template, the site showcases real-world computer vision systems, AI-driven web platforms, industry internship experience at **Thiranex**, and executive leadership in the **Analytics Society of India (ASI) Student Chapter**.

---

## ✨ Highlights & Capabilities

| Section | What It Showcases |
| :--- | :--- |
| **Hero & Identity** | Statement headline (*AI & DATA SCIENCE Developer*), full-color profile presentation, direct GitHub/LinkedIn links, and one-click **1-page PDF Resume** download. |
| **About & Education** | Engineering philosophy centered on practical problem solving, alongside academic details (`2025–2029`, SIET Coimbatore) and core domain focus tags. |
| **Technical Skills** | Authentic, uncluttered grouping across *Programming*, *Data Science & Analytics*, *Machine Learning & AI*, and *Development Tools*. |
| **Industry Experience** | Data Science Internship at **Thiranex** covering data cleaning, Exploratory Data Analysis (EDA), visualization, and Scikit-learn predictive modeling. |
| **Featured Projects** | Deep-dive engineering cards for flagship builds with implemented capabilities, status badges, tech stacks, and source links. |
| **Achievements & Leadership** | Road Safety Hackathon 2026, MSME AI prototypes, Thiranex internship completion, and tenure as **Vice President — ASI Student Chapter (SIET)**. |
| **Services** | Five areas of contribution: *Python Development*, *Data Analytics*, *Machine Learning*, *AI Application Development*, and *Software Prototyping*. |
| **Smart Contact Form** | Client-side validation, confetti feedback, **5-second auto-refreshing confirmation**, direct **Google Sheets** logging, and clipboard email utilities. |

---

## 🎨 Design System

Built with a dark obsidian aesthetic paired with ambient teal/cyan glows and electric lime highlights:

| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| **Background** | `#0a0d12` (`dark-bg`) | Primary canvas background |
| **Card Surface** | `#10141d` / `#151b26` | Elevated bento & case-study cards |
| **Primary Accent** | `#bbf43d` / `#a3e635` (`lime-neon`) | CTAs, active highlights, badges |
| **Ambient Glow** | `#0d9488` / `#06b6d4` | Subtle radial depth accents |
| **Typography** | `Space Grotesk`, `Playfair Display`, `JetBrains Mono` | Display headings, italic accents, technical labels |

---

## 🚀 Featured Engineering Projects

| Project | Domain | Key Capabilities | Tech Stack | Source |
| :--- | :--- | :--- | :--- | :--- |
| **AI-Powered DashCam Pro** | Computer Vision & Road Safety | Facial landmark drowsiness detection, Eye Aspect Ratio (EAR) & yawn tracking, cabin distraction alerts, SOS & golden corridor concepts | `Python` `OpenCV` `MediaPipe` `NumPy` `SciPy` `Firebase` | [GitHub Repo ↗](https://github.com/ashwinsiva007/ai-powered-dashcam) |
| **Skill Pulse** *(Evolving)* | Web & AI Career Platform | Candidate skill inventory, role alignment scoring, ATS questionnaire resume builder, live job & hackathon discovery | `Next.js` `React` `TypeScript` `Tailwind CSS` `Firebase` | [GitHub Repo ↗](https://github.com/ashwinsiva007/skill_pulse) |

---

## ⚡ Serverless Contact Pipeline

Instead of forcing visitors to open a local email client, the contact section uses a zero-backend **Google Apps Script** integration:

```mermaid
flowchart LR
    A["Visitor Submits Contact Form"] --> B["React Validation & POST Request"]
    B --> C["Google Apps Script Web App"]
    C --> D["Append Row to Google Sheets"]
    C --> E["Instant Gmail Alert with Reply-To"]
    B --> F["Confetti + 5s Auto-Reset Form"]
```

- **Instant Tracking:** Submissions (`Timestamp`, `Name`, `Email`, `Subject`, `Message`) are logged directly into a dedicated Google Sheet.
- **CORS-Safe Requests:** Submits via `Content-Type: text/plain;charset=utf-8` with `redirect: 'follow'` for reliable browser delivery.
- **Seamless UX:** Displays **"Message Sent Successfully!"** with a 5-second countdown before automatically resetting for the next inquiry.

---

## 📂 Project Structure

```text
portfolio/
├── public/
│   └── assets/
│       ├── images/              # Profile photo & project visuals
│       └── resume.pdf           # Single-page official CV PDF
├── src/
│   ├── components/
│   │   ├── Navbar.tsx           # Sticky navigation + responsive mobile drawer
│   │   ├── Hero.tsx             # Hero statement, CV download & profile visual
│   │   ├── About.tsx            # Background narrative & SIET education card
│   │   ├── Skills.tsx           # Categorized technical skills grid
│   │   ├── Experience.tsx       # Thiranex Data Science internship details
│   │   ├── Projects.tsx         # Featured engineering case-study cards
│   │   ├── Achievements.tsx     # Hackathons, certifications & ASI leadership
│   │   ├── Services.tsx         # Core areas of technical contribution
│   │   ├── Contact.tsx          # Validated Google Sheets contact form & channels
│   │   └── Footer.tsx           # Minimal footer & quick section navigation
│   ├── data/
│   │   └── portfolioData.ts     # Single source of truth for all portfolio content
│   ├── styles/
│   │   └── index.css            # Tailwind setup & custom ambient styling
│   ├── types/
│   │   └── index.ts             # Shared TypeScript interfaces
│   ├── App.tsx                  # Root page composition
│   └── main.tsx                 # React DOM mount point
├── index.html                   # Document metadata & Google Fonts
├── tailwind.config.js           # Custom palette, font & animation tokens
├── tsconfig.json                # Strict TypeScript compiler options
└── vite.config.ts               # Vite bundler configuration
```

---

## 🛠️ Local Development

### Prerequisites
- **Node.js** `>= 18`
- **npm** (or `pnpm`)

### Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/ashwinsiva007/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Run local development server (http://localhost:5173)
npm run dev

# 4. Type-check and build for production
npm run build

# 5. Preview the production bundle locally
npm run preview
```

### Updating Content
All personal details, skills, experience, projects, achievements, services, and the contact endpoint live in **[`src/data/portfolioData.ts`](src/data/portfolioData.ts)**, making content updates fast and centralized.

---

## 📬 Connect

| Platform | Link |
| :--- | :--- |
| **GitHub** | [github.com/ashwinsiva007](https://github.com/ashwinsiva007) |
| **LinkedIn** | [linkedin.com/in/ashwin-sivaram-55010836b](https://linkedin.com/in/ashwin-sivaram-55010836b) |
| **Email** | [ashwinsivaram007@gmail.com](mailto:ashwinsivaram007@gmail.com) |
| **Institution** | Sri Shakthi Institute of Engineering and Technology (SIET), Coimbatore |

---

<div align="center">
  <sub>Designed & Built by <strong>Ashwin Sivaram</strong></sub>
</div>
