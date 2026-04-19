# HIMANSHU ACHARYA — PORTFOLIO WEBSITE BLUEPRINT
## Complete Build Specification for Claude Code

---

## PROJECT OVERVIEW

Build a personal portfolio website for **Himanshu Acharya**, a Business Analyst based in Kathmandu, Nepal, targeting international remote opportunities. This is NOT a typical resume site — it's a scroll-driven, interactive storytelling experience that demonstrates how Himanshu thinks, works, and creates value.

**Core positioning:** "Business Analyst who thinks in products and builds with AI."
**Primary audience:** Recruiters at international software companies (English-speaking markets).
**Emotional goal:** Visitors should leave thinking: *"This guy can actually help me build something real."*

---

## TECH STACK

- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion (scroll-triggered animations, page transitions, micro-interactions)
- **3D (optional hero):** Three.js (subtle ambient effect only)
- **Deployment:** Vercel
- **Font:** Inter or Space Grotesk (Google Fonts)
- **Icons:** Lucide React

---

## VISUAL DESIGN SYSTEM

### Color Palette

```
--bg-primary:       #0A0A0A       (near-black background)
--bg-secondary:     #111111       (card backgrounds, sections)
--bg-tertiary:      #1A1A1A       (hover states, elevated surfaces)
--bg-card:          #141414       (case study cards, project cards)

--accent-primary:   #D4A853       (warm gold — primary accent)
--accent-light:     #E8C97A       (lighter gold for hover states)
--accent-dim:       #8B7335       (muted gold for subtle elements)
--accent-glow:      rgba(212, 168, 83, 0.15)  (gold glow for backgrounds)

--text-primary:     #F5F5F5       (headings, primary text)
--text-secondary:   #A0A0A0       (body text, descriptions)
--text-muted:       #666666       (timestamps, labels, subtle text)

--border:           #222222       (subtle borders)
--border-accent:    rgba(212, 168, 83, 0.3)   (gold-tinted borders)
```

### Typography

```
Headings:     Space Grotesk (or Inter), bold, tracking tight
Body:         Inter, regular, 16px base, line-height 1.6
Accent text:  Inter, medium, used for labels and tags
Code/Tech:    JetBrains Mono (for any code-related text)
```

### Design Principles

- Dark mode only (no light theme toggle needed)
- Generous whitespace — let content breathe
- Subtle gradients and glows over flat colors
- Gold accent used sparingly — for CTAs, highlights, borders, not everywhere
- Cards have subtle border glow on hover
- No stock photos — custom visuals, diagrams, illustrations only
- Mobile-first responsive design

---

## SITE STRUCTURE — 9 SECTIONS (Single Page, Smooth Scroll)

All sections are on one page with smooth scroll navigation. A fixed minimal nav bar at the top with section links.

### Navigation Bar (Fixed)

- Left: "HA" monogram or "Himanshu" in gold accent
- Right: Section links — About | Approach | Work | Projects | Skills | Journey | Contact
- Mobile: Hamburger menu with slide-in panel
- Background becomes slightly opaque on scroll (glassmorphism effect)
- Current section highlighted in gold

---

## SECTION 1: HERO

### Layout
- Full viewport height (100vh)
- Left side: Text content
- Right side: Professional photo with stylized treatment (duotone or subtle gold border glow)
- Background: Animated subtle mesh gradient or slow-moving particle field (dark with gold accent particles)

### Content

```
HIMANSHU ACHARYA

Business Analyst

Meet the Business Analyst Talent
You Thought Was Out of Reach

I build digital solutions that create real-world value.
I don't just digitize processes — I solve genuine business problems.

[See How I Work →]     [Download CV]
```

### Trusted By Strip (below hero text, above scroll indicator)
A horizontal row of company logos/names that Himanshu has worked with. Subtle, muted gray logos that brighten slightly on hover:
```
Info Developers  |  Rara Labs  |  Logictive  |  Intuji
```
Links:
- Info Dev: https://infodev.com.np/
- Rara Labs: https://raralabs.com/
- Logictive: https://www.logictive.solutions/
- Intuji: https://intuji.com/

### Experience Badge (floating element near photo)
A small floating badge/card near the profile photo:
```
4+
Years Experience
as Business Analyst
```

### Rotating Skills Ring (around or near the photo)
A subtle circular arrangement of core competencies that slowly rotates around or near the profile photo:
```
Business Analysis → Testing → Problem Identification → Solution Design → 
Documentation → Project Management → Lead Strategist
```
This should be subtle and slow — not distracting, just adds visual richness.

### Behavior
- Text fades in with stagger animation on load (name first, then title, then tagline, then buttons)
- Photo fades in slightly after text
- Background animation is very subtle — should not distract
- Trusted-by logos fade in last
- "See How I Work" smooth-scrolls to Section 2
- "Download CV" downloads the PDF
- Scroll indicator (small animated chevron) at bottom

---

## SECTION 2: ABOUT ME (Who I Am)

### Purpose
A focused personal introduction that tells the visitor exactly who Himanshu is and why he's different. Pulled and refined from the old site's strong "About" content.

### Layout
- Section title: "A Business Analyst Focused on Your Success"
- Two-column layout: Left = text content, Right = a visual element (abstract geometric illustration, data flow artwork, or a secondary photo/stylized graphic)

### Content

```
I am a detail-oriented and results-driven Software Business Analyst with 
extensive experience across fintech, petroleum, HR, and enterprise software sectors.

My passion is digging deep to understand the core challenges of a business 
and translating them into software solutions that deliver a tangible return 
on investment.

My approach goes beyond simply creating software. I focus on delivering 
significant, measurable value to your business and a seamless experience 
for your users. I specialize in detailing the critical user requirements 
and UX needs that are often overlooked, ensuring the solutions we build 
are not just functional, but truly transformative.

I have a proven track record of analyzing and defining requirements for 
complex systems, including custom Enterprise Resource Planning (ERP), 
Human Resource Information Systems (HRIS), Review Management Systems, 
and B2B/B2C client solutions across international markets.
```

### Key Stats Row (below the text, horizontal)
Animated counters that count up when scrolled into view:
```
4+          3+              5+              $20K+
Years       Industries      Companies       Saved Per Store
Experience  Served          Worked With     (Best Result)
```

### Design Notes
- This section has a slightly different background shade (#0D0D0D) to visually separate from hero
- The stats row uses large gold numbers with muted gray labels below
- Numbers animate with counter effect on scroll into view
- Right-side visual could be an abstract network/connection diagram in gold wireframe style

---

## SECTION 3: THE PROBLEM SOLVER (Interactive Scroll-Driven Section)

### Purpose
This is the signature section. Instead of TELLING visitors Himanshu is a first-principles thinker, it SHOWS them through a scroll-driven animated walkthrough of a real problem he solved.

### Layout
- Sticky/pinned section that progresses as user scrolls
- Left side: Narrative text that changes at each step
- Right side: Animated visual/diagram that evolves at each step
- Progress indicator showing which step you're on

### The Story (Petro C-Store Problem)
This unfolds in 5 scroll-driven steps:

**Step 1 — "The Problem"**
- Text: "A US convenience store chain was losing money. Nobody knew exactly where."
- Visual: A chaotic diagram showing scattered spreadsheets, manual processes, arrows going everywhere

**Step 2 — "What Everyone Saw"**
- Text: "The surface problem: messy spreadsheets and slow reporting. Most people would build a dashboard."
- Visual: Previous diagram with a "Dashboard?" label and a ✕ mark — showing the obvious wrong answer

**Step 3 — "What I Actually Found"**
- Text: "I mapped every data point from POS to payment. The real problem? Card reconciliation was manual. Payments from vendors weren't being matched to actual sales."
- Visual: A clean data flow diagram showing POS → Gap → Vendor Payments, with the gap highlighted in gold

**Step 4 — "The Solution"**
- Text: "I redesigned their entire accounting flow. Automated POS data extraction. Replaced QuickBooks with API-driven accounting (Sumo Ledger). Built reconciliation into the system."
- Visual: The data flow diagram transforms — gap closes, arrows become clean, automated nodes appear

**Step 5 — "The Result"**
- Text: "$20,000 saved per store. 80% of accounting reports automated. Payment reconciliation that actually works."
- Visual: Clean final diagram with impact numbers animating in (counter animation)

### Technical Implementation Notes
- Use Framer Motion's `useScroll` and `useTransform` for scroll-driven progress
- The section should have enough scroll height (approx 400vh) to give each step breathing room
- Transitions between steps should be smooth — elements morph/move rather than appear/disappear
- The diagrams should be built with SVG or positioned HTML elements (not images) so they can animate
- On mobile: Stack text above visual, same scroll-driven behavior

---

## SECTION 4: MY APPROACH (Methodology — How I Solve Problems)

### Purpose
This replaces the generic "philosophy" section with Himanshu's actual named methodologies from his old site. Each methodology is a real framework he uses, not just a vague principle.

### Layout
- Section title: "My Methodical Approach to Problem Solving"
- Three methodology cards in a horizontal row (stack vertically on mobile)
- Each card has an icon, title, and detailed description
- Below cards: A personal voice paragraph

### Three Methodology Cards

**Card 1 — "Deep Dive into the 'Why'"**
- Subtitle: "Problem Identification"
- Icon: Layers/depth icon or magnifying glass
- Description: "I start by going beyond the surface to truly understand the root of the problem. Using techniques like the Five Whys, stakeholder interviews, and workshops, I uncover the fundamental pain points that need to be addressed — not just the symptoms everyone sees."
- Scroll animation: Card slides up and fades in

**Card 2 — "Prioritizing for Maximum Impact"**
- Subtitle: "The 80/20 Rule"
- Icon: Target/bullseye icon
- Description: "I apply the Pareto Principle to strategically prioritize issues. This ensures we focus our energy on the 20% of problems that will deliver 80% of the value, guaranteeing we always work on what matters most."
- Scroll animation: Slides up with slight delay

**Card 3 — "Designing from the Ground Up"**
- Subtitle: "First Principle Thinking"
- Icon: Building blocks/foundation icon
- Description: "When designing a solution, I use First Principle Thinking. Instead of relying on existing assumptions, I break down the problem into its most basic truths to build a solution from the ground up. This fosters innovation and leads to highly effective and durable outcomes."
- Scroll animation: Slides up with further delay

### Voice Paragraph (below cards)
```
"Most people throw technology at problems hoping something sticks. 
I start with why the problem exists in the first place. Then I figure 
out the simplest way technology can solve it. If software doesn't 
create value, it's not useful — it's a liability."

— Himanshu Acharya
```

### Design Notes
- Cards have dark background (#141414) with subtle gold border on hover
- Each card has a subtle gold glow effect on hover
- The subtitle under each card title is in gold accent color
- The quote paragraph should feel personal — slightly larger font, maybe italic, with the attribution in gold

---

## SECTION 5: WHAT I'VE BUILT (Case Studies / Experience)

### Layout
- Section title: "What I've Built"
- Subtitle: "Real problems. Real solutions. Real impact."
- 3 case study cards in a grid (full width on mobile)
- Each card expands on click to reveal the full story (modal or accordion)

### Case Study 1 — Rara Labs / Petro C-Store

```
Card Front:
- Company: Rara Labs Pvt Ltd
- Client: Petro C-Store (US)
- Role: Business Analyst
- Period: Nov 2023 – 2024
- Hook: "Replaced a broken manual accounting system with an automated, API-driven platform. Saved $20K per store."
- Tags: [ERP] [Accounting Automation] [Process Redesign] [QuickBooks → Sumo Ledger]

Expanded Detail:
THE SITUATION:
A US convenience store chain was managing their entire accounting through manual spreadsheets and QuickBooks. POS data was being manually extracted, card reconciliation was done by hand, and payment matching with vendors was unreliable.

WHAT I DID:
- Mapped the entire data flow from POS systems to final accounting
- Identified that manual card reconciliation was the core bottleneck
- Designed a new business process with a Chartered Accountant
- Led migration from QuickBooks to Sumo Ledger (API-driven accounting engine)
- Automated POS data extraction and payment reconciliation
- Preserved all critical data points during the transition

THE IMPACT:
- $20,000 saved per store by streamlining card reconciliation
- 80% of accounting reports now automated
- 60% Accounts Payable and 90% Accounts Receivable traceability maintained
- Business-as-usual operations transformed without data loss
```

### Case Study 2 — Logictive Solutions / Review Management System

```
Card Front:
- Company: Logictive Solutions
- Product: Review Management System
- Role: Business Analyst (Part-time)
- Period: Apr 2024 – Present
- Hook: "Took a review management platform from concept to V1.0.0 in just 3 months. Owned the decisions that made speed possible."
- Tags: [Agile] [MVP] [Product Launch] [Client Advisory]

Expanded Detail:
THE SITUATION:
A new review management platform needed to go from idea to production — fast. The team needed clear direction and rapid decision-making.

WHAT I DID:
- Led a cross-functional team using agile methodology end-to-end
- Made autonomous decisions on feature scope and prioritization to unblock development
- Translated stakeholder requirements into functional specifications
- Developed user stories and acceptance criteria
- Provided strategic business advice to the client on customer behavior and sales strategies

THE IMPACT:
- Delivered stable V1.0.0 within 3 months
- Successfully launched the platform
- Client credited the strategic advice with improving their business plan
```

### Case Study 3 — Intuji / Australian B2B & B2C Clients (CURRENT ROLE)

```
Card Front:
- Company: Intuji (Sanepa, KTM / Perth, Australia)
- Role: Business Analyst
- Period: 2024 – Present
- Hook: "Servicing international clients across Australia while crafting winning proposals for software tenders across Australia, Ireland, USA, and UN organizations."
- Tags: [B2B] [B2C] [Proposals] [International Tenders] [UN Organizations]

Expanded Detail:
THE SITUATION:
Intuji serves diverse Australian clients with software development services and competes for international tenders.

WHAT I DID:
- Analyze and translate client business needs into technical solutions for Australian B2B and B2C clients
- Craft compelling software development proposals for competitive tenders
- Write proposals for organizations across Australia, Ireland, USA, and various UN bodies
- Bridge the gap between client business requirements and development team execution

THE IMPACT:
- Expanded Intuji's proposal reach across multiple international markets
- Developed strong B2B client servicing skills across different industries and markets
```

### Earlier Experience (Collapsed/Timeline format)

```
Info Developers — SANEPA (Nov 2022 – Nov 2023)
Business Analyst
- Documented business processes and workflows
- Collected user stories from stakeholders and end-users
- Created SRS documents and project overview reports
- Handled product research and functionality definition
```

### Design Notes
- Each card: dark background, subtle gold left border accent
- Hover: card lifts slightly (translateY -4px), border glows
- Tags: small pill-shaped badges with gold text on dark background
- Expanded view: smooth height animation, content fades in
- Impact numbers should use counter animation when scrolled into view

---

## SECTION 6: PASSION LAB (Side Projects)

### Layout
- Section title: "The Lab"
- Subtitle: "Things I build when nobody's watching."
- 4 project cards in a 2x2 grid (stack on mobile)

### Project 1 — Dish Inventor
```
Title: Dish Inventor
Tagline: "An AI that invents dishes that don't exist yet."
Status: LIVE
Link: https://dish-inventor.vercel.app/
Tech: AI / LLM
Visual: Screenshot or live embed preview of the app
```

### Project 2 — Space-Time Fabric Visualizer
```
Title: Space-Time Visualizer
Tagline: "Einstein's gravity, rendered in 3D."
Status: LIVE
Link: https://v0-space-time-curv.vercel.app/
Tech: Three.js / WebGL
Visual: Screenshot or animated GIF of the 3D visualization
```

### Project 3 — NotiMe
```
Title: NotiMe
Tagline: "Rethinking notifications with AI."
Status: IN PROGRESS
Link: None yet
Tech: AI / Notifications
Visual: Concept mockup with frosted "Coming Soon" overlay
```

### Project 4 — Listen
```
Title: Listen
Tagline: "A gamified platform where entrepreneurs share their journey."
Status: IN PROGRESS
Link: None yet
Tech: Gamification / Social Platform
Visual: Concept mockup with frosted "Coming Soon" overlay
```

### Design Notes
- Live projects: Full-color card with "Try it live →" link in gold
- Coming Soon projects: Slightly desaturated with frosted glass overlay, "Coming Soon" badge
- Each card has a subtle parallax tilt on hover (3D transform)
- Tech tags as small pills below the tagline

---

## SECTION 7: CORE COMPETENCIES & SKILLS

### Purpose
A comprehensive showcase of Himanshu's full skill set, organized not by boring categories but by WHAT THEY ENABLE. This section combines the competency cards from the old site with the expanded technical and soft skills.

### Layout
- Section title: "Core Competencies"
- Subtitle: "What I bring to every project."
- TWO PARTS:
  - Part A: Core Competency Cards (the strategic/thinking skills) — visual grid
  - Part B: Technical Skills & Tools — grouped columns below

---

### PART A: Core Competency Grid

9 competency cards arranged in a 3x3 grid (or responsive masonry). Each card has an icon and a title. On hover, a brief description appears or the card subtly glows.

```
1. Problem & Pain Point Identification
   → "Finding the real issue beneath the surface symptoms."

2. Persona Identification & Journey Mapping
   → "Understanding users deeply to design solutions they'll actually adopt."

3. Business Process Definition & Optimization
   → "Mapping, analyzing, and redesigning workflows for maximum efficiency."

4. First Principle Thinking
   → "Breaking problems down to fundamental truths before building solutions."

5. The 80/20 Rule for Prioritization
   → "Focusing effort on the 20% that delivers 80% of value."

6. Detailed User Experience (UX) Analysis
   → "Ensuring every solution is intuitive, accessible, and user-centered."

7. Domain Expertise: Fintech, Petroleum, HR, B2B/B2C
   → "Deep understanding across multiple industries and business models."

8. ERP & HRIS System Analysis
   → "Defining requirements for complex enterprise systems end-to-end."

9. Root Cause Analysis (Five Whys)
   → "Going 5 levels deep to find what's actually causing the problem."
```

### Design Notes for Competency Grid
- Cards: dark background with a thin gold top border
- On hover: card lifts slightly, gold glow appears, description text fades in
- Icons: minimal line icons in gold accent
- Responsive: 3x3 on desktop, 2-column on tablet, single column on mobile

---

### PART B: Technical Skills & Tools (Grouped Columns)

6 skill groups displayed as columns or cards, each with an icon header and skill tags inside.

**"Business Analysis & Documentation"** (icon: document/clipboard)
```
Requirements Gathering, BRD (Business Requirements Document), 
SRS (Software Requirements Specification), Functional Specifications, 
Process Flow Diagrams, Gap Analysis, Stakeholder Interviews, 
Use Case Documentation, Acceptance Criteria, User Stories
```

**"Programming & Data"** (icon: code terminal)
```
Python, SQL, JavaScript, App Script, Google Apps Script, 
Data Analysis, Data Manipulation, Data Modeling, 
Database Querying, API Understanding, Dashboard Prototyping
```

**"Project Management & Agile"** (icon: kanban board)
```
Agile Methodology, Scrum, Sprint Planning, Backlog Management,
Project Planning, SDLC, Cross-functional Team Leadership,
Timeline Management, Risk Assessment, Delivery Management
```

**"Communication & Stakeholder Management"** (icon: people/chat)
```
Stakeholder Interviews, Client Presentations, Requirements Workshops,
Technical-to-Business Translation, Proposal Writing, 
Tender Documentation, Cross-cultural Communication,
Remote Collaboration (AU/US/EU timezones)
```

**"Tools & Platforms"** (icon: grid/apps)
```
Jira, Confluence, Excel (Advanced), Google Sheets (Advanced), 
Figma (Basic), Miro, Slack, Microsoft Teams, 
QuickBooks, Sumo Ledger, Vercel, Git/GitHub
```

**"AI & Emerging Tech"** (icon: brain/sparkle)
```
AI/LLM Integration, Prompt Engineering, Agentic Workflow Design,
AI-Powered Prototyping, ChatGPT/Claude for Business Analysis,
Rapid MVP Validation, Three.js/WebGL (Experimental)
```

### Design Notes for Technical Skills
- Each group is a card/column with the group title in gold
- Individual skills displayed as pill/tag badges inside each card
- Tags: dark background (#1A1A1A) with light text, subtle border
- On hover over individual tags: gold border highlight
- The "AI & Emerging Tech" group subtly positions Himanshu for AI PM roles without stating it
- Responsive: 3 columns on desktop, 2 on tablet, 1 on mobile

### Tools Logo Row (optional, at bottom of section)
A horizontal auto-scrolling marquee of tool icons:
```
Python | SQL | JavaScript | Jira | Excel | Google Sheets | Figma | Git | Vercel
```
- Logos in muted gray, brighten slightly on hover
- Auto-scrolls slowly for visual interest
- This is optional — only include if it adds value without clutter

---

## SECTION 8: THE JOURNEY (Timeline)

### Layout
- Section title: "The Journey"
- Vertical timeline with nodes on alternating sides (left-right on desktop, all left on mobile)
- Clean, minimal — dates and one-liner achievements

### Timeline Nodes

```
2018 — Started BSc in Programming at Islington College (London Met University)

2022 — Graduated with First Class Honours

2022 — First BA role at Info Developers, working on SANEPA project

2023 — Joined Rara Labs, led the Petro C-Store transformation

2024 — Took on Logictive (part-time) — shipped V1.0.0 in 3 months

2024 — Joined Intuji — servicing Australian clients, writing international tenders

NOW — Building AI-powered side projects. Looking for the next big challenge.
```

### Design Notes
- Timeline line: thin gold vertical line
- Nodes: small gold circles on the line
- Each node fades/slides in on scroll
- The "NOW" node should be slightly larger, pulsing with a gold glow — signals momentum
- Keep it minimal — this section is a quick visual summary, not detailed

---

## SECTION 9: CONTACT / FOOTER

### Layout
- Section title in large bold text: "Let's Build Something Valuable Together"
- Subtitle: "If you have a complex business problem that needs a thoughtful and effective digital solution, I would love to hear from you."
- Two columns: Left = contact info + social links, Right = contact form
- Minimal footer at bottom

### Contact Form (Right column)
```
Fields:
- Full Name (text input)
- Email (email input)  
- Query / Message (textarea)
- [Send Message] button in gold

Note: For a static site, use Formspree, Web3Forms, or similar service 
to handle form submissions without a backend. Or use a mailto: link 
as fallback.
```

### Contact Info (Left column)
```
Main CTA: "Let's Build Something Valuable Together"

Email: himanshu.acharya2024@gmail.com
LinkedIn: linkedin.com/in/himanshu-acharya-168518135
Phone: +977-9868068763

Location note: "Based in Kathmandu. Available globally."

[Download CV] button
```

### Footer
```
© 2026 Himanshu Acharya. Built with purpose.
```

### Design Notes
- Large, confident heading
- Email should be a mailto: link
- LinkedIn should open in new tab
- "Based in Kathmandu. Available globally." in muted text — subtle but important for international recruiters
- Minimal, clean — no clutter

---

## GLOBAL INTERACTIONS & MICRO-INTERACTIONS

### Scroll Animations (Framer Motion)
- All sections: elements fade in and slide up (stagger children) when scrolled into view
- Use `whileInView` with `viewport={{ once: true }}` so animations only play once
- Stagger delay: 0.1s between children
- Duration: 0.5–0.7s per element
- Easing: `[0.25, 0.4, 0.25, 1]` (smooth ease-out)

### Number Counters
- All impact numbers ($20K, 80%, 60%, 90%, 3 months) should count up from 0 when scrolled into view
- Use a custom counter hook or framer-motion's `useMotionValue`

### Card Hover Effects
- translateY: -4px on hover
- Border glow: gold accent glow appears
- Transition: 0.3s ease

### Cursor (Desktop only, optional)
- Custom cursor with subtle gold dot trail
- Only if it doesn't affect performance

### Smooth Scroll
- Use CSS `scroll-behavior: smooth` or Lenis for buttery smooth scroll
- Consider installing `@studio-freight/lenis` for premium scroll feel

### Page Load
- Initial load: dark screen → content fades in with stagger
- No loading spinner — content should appear fast

### Mobile Considerations
- All hover effects become tap effects
- Horizontal card layouts become vertical stacks
- The Problem Solver section works the same (scroll-driven) but with stacked layout
- Navigation becomes hamburger menu
- Touch-friendly tap targets (min 44px)

---

## SEO & META

```
Title: Himanshu Acharya — Business Analyst | Problem Solver | Builder
Description: Detail-oriented Business Analyst with 4+ years of experience transforming complex business problems into elegant software solutions. Expertise in ERP, HRIS, Fintech, and B2B/B2C across international markets. Based in Kathmandu, available globally.
OG Image: Create a custom OG image with name + tagline on dark background with gold accent
Keywords: Business Analyst, Software Business Analyst, ERP, HRIS, Fintech, Process Optimization, Requirements Gathering, Nepal, Remote, International
```

---

## FILE STRUCTURE (Suggested)

```
/
├── app/
│   ├── layout.tsx          (root layout, fonts, metadata)
│   ├── page.tsx            (main single-page with all sections)
│   └── globals.css         (Tailwind config, custom CSS vars, global styles)
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx            (about me section with stats)
│   ├── ProblemSolver.tsx    (scroll-driven interactive section)
│   ├── Approach.tsx         (methodology cards — Five Whys, 80/20, First Principles)
│   ├── CaseStudies.tsx
│   ├── PassionLab.tsx
│   ├── Competencies.tsx     (core competency grid)
│   ├── TechnicalSkills.tsx  (grouped technical skills with tags)
│   ├── Timeline.tsx
│   ├── Contact.tsx          (contact form + info)
│   ├── Footer.tsx
│   └── ui/
│       ├── ScrollReveal.tsx    (reusable scroll animation wrapper)
│       ├── CounterAnimation.tsx (number counter component)
│       ├── Card.tsx            (reusable card with hover effects)
│       ├── SkillTag.tsx        (individual skill pill/badge)
│       ├── CompetencyCard.tsx  (competency grid card with hover reveal)
│       └── SectionTitle.tsx    (consistent section header)
├── public/
│   ├── himanshu-photo.jpg     (professional photo — get from old site or LinkedIn)
│   ├── himanshu-cv.pdf        (downloadable CV)
│   └── og-image.png           (OG image for social sharing)
├── lib/
│   ├── data.ts                (all content/copy as structured data)
│   └── animations.ts          (shared animation variants)
├── tailwind.config.ts
├── next.config.js
└── package.json
```

---

## CONTENT DATA FILE (lib/data.ts)

All text content should be centralized in a data file so it's easy to update without touching components. This includes:

- Personal info (name, title, tagline, email, phone, LinkedIn, location)
- About me text (the full paragraphs)
- Stats data (years, industries, companies, savings)
- Trusted-by companies (names, URLs)
- Methodology cards (title, subtitle, description for each)
- Case studies (all fields listed above)
- Passion projects (all fields listed above)
- Core competencies (9 items with titles and descriptions)
- Technical skill groups (6 groups with skill arrays)
- Tools list (for marquee/logo row)
- Timeline events (year, description)
- Problem Solver steps (title, description, visual description)

---

## DEPLOYMENT NOTES

- Deploy to Vercel (free tier)
- Connect to GitHub repo
- Domain: Use Vercel's free subdomain initially (e.g., himanshu-acharya.vercel.app)
- Environment variables: None needed (static site, unless using form service)
- Performance: Target 90+ Lighthouse score
- Images: Use Next.js Image component with optimization
- Fonts: Load via next/font/google for performance
- Profile photo: Can be fetched from old site at https://himanshuacharya.vercel.app/himanshu-profile.jpg

---

## PRIORITY BUILD ORDER

Build in this order for fastest results:

1. **Project setup** — Next.js + Tailwind + Framer Motion + fonts + color system
2. **Layout & Nav** — Root layout, navbar with scroll detection & active section highlighting
3. **Hero** — Photo, text, trusted-by strip, experience badge, animated background
4. **About Me** — Two-column layout with bio text + animated stats counters
5. **Approach/Methodology** — Three methodology cards (Five Whys, 80/20, First Principles)
6. **Case Studies** — Cards with expand interaction + impact numbers
7. **Core Competencies** — 9-card grid with hover descriptions
8. **Technical Skills** — 6 grouped columns with skill tags
9. **Timeline** — Vertical timeline with scroll animations
10. **Contact/Footer** — Contact form + info + CTA
11. **Passion Lab** — Project cards with live links + coming soon states
12. **Problem Solver** — Scroll-driven interactive section (most complex, do last)
13. **Polish** — Micro-interactions, number counters, smooth scroll, performance optimization

---

## IMPORTANT NOTES FOR CLAUDE CODE

- This is a SINGLE PAGE application — all sections on one page
- Do NOT use any placeholder/stock images — create visual elements with CSS/SVG
- The gold accent (#D4A853) should feel premium, not gaudy — use sparingly
- Every piece of text content is provided in this document — no need to invent copy
- The Problem Solver section is the most technically complex — it uses scroll-driven animations with Framer Motion's useScroll/useTransform
- Mobile responsiveness is critical — recruiters check on phones
- Performance matters — lazy load below-fold sections, optimize animations
- The site should feel ALIVE but not overwhelming — subtle is the keyword for all animations
- Himanshu's voice is direct, confident, no-BS — the copy reflects this throughout