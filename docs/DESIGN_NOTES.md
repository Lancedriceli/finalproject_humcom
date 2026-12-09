# Design Notes - Earthquake Awareness Technical Portal

**Student Name:** Lance Cedric G. Celi  
**Course & Section:** HUMCOM1 - IDA 2  
**Project Theme:** Earthquake Awareness - Science, Hazards & Community Preparedness  

---

## 1. Target Audience
The primary target audience consists of students, households, and residents living in seismically active communities (such as Baguio City and the broader Philippine archipelago along the Pacific Ring of Fire). Secondary users include educators seeking an interactive classroom reference on plate tectonics, seismic waves, and disaster readiness. Users range from general readers seeking step-by-step safety checklists to students exploring logarithmic magnitude scales and wave propagation.

## 2. Persuasive Goal & Captology Elements
- **Persuasive Goal:** Encourage visitors to transition from passive awareness to active household earthquake preparedness (assembling a 72-hour emergency go-bag, securing heavy furniture, and practicing *Drop, Cover, and Hold On*).
- **Captology Elements Implemented:**
  1. **Tunneling (Guided Curriculum Progression):** A numbered 9-module sequence (`00` through `08`) with Previous/Next navigation buttons and a top progress bar guides users systematically from foundational geology to actionable emergency planning.
  2. **Self-Monitoring & Commitment:** The interactive 15-point Household Readiness Checklist and validated Household Readiness Plan Form allow visitors to track completed safety steps and calculate their 72-hour water reserve.
  3. **Simulation (Cause-and-Effect Visualization):** Real-time HTML5 Canvas simulators for P/S/Surface wave propagation and seismic magnitude traces visually demonstrate how ground motion scales with magnitude, reinforcing the importance of structural preparedness.

## 3. POUR Accessibility Findings & Fixes
1. **Perceivable:** Primary text (`#1A2636` on `#F4F7FB` and `#FFFFFF`) maintains a contrast ratio exceeding 12:1 (above the 4.5:1 WCAG AA minimum). Every image includes descriptive `alt` text, and Figure 4.1 includes `role="img"`, an `aria-label`, and a complete HTML `<table>` text equivalent.
2. **Operable:** All interactive links, buttons, and form fields display high-contrast `:focus-visible` outlines. A manual `TREMOR FX` toggle in the sidebar and `@media (prefers-reduced-motion: reduce)` allow users sensitive to motion to disable screen-shake animations.
3. **Understandable:** Every input in the Household Readiness Form has an explicit `<label>`, clear format hints, and native HTML5 validation (`required`, `type="email"`, `minlength`, `min`/`max`).
4. **Robust:** Built with semantic HTML5 landmarks (`<aside>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<table>`, `<footer>`), a single `<h1>` per page, and clean external CSS (`css/style.css`).

## 4. Design Trade-offs
1. **Zero-Radius (`0px`) Architectural Geometry vs. Rounded Consumer Cards:** Sharp `0px` corners paired with `1px` borders and hard offsets create a disciplined seismic-observatory aesthetic. To keep dense educational content approachable rather than sterile, generous padding, clear visual hierarchy, and warm gold (`#E9B968`) highlights were balanced against the deep navy (`#203F70` - `#315F9B`) navigation palette.
2. **Persistent Desktop Sidebar vs. Narrow Mobile Viewports:** A fixed 288px left sidebar provides single-click access to all 9 modules on `1366px` desktop displays, but would compress content on `768px` and `360px` screens. Responsive media queries convert the sidebar into a collapsible slide-over drawer with a backdrop overlay on viewports `<= 850px`, eliminating horizontal scrolling.

## 5. Ethical Consideration
Public-safety websites risk inducing unnecessary panic through alarmist language or unverified earthquake predictions. To uphold ethical design standards, this portal avoids fear-based pressure tactics, states clearly that earthquakes cannot be predicted in advance, distinguishes educational simulations from live seismic telemetry, and directs users to official authorities (DOST-PHIVOLCS and NDRRMC) during real emergencies.

## 6. Credits & Sources
- **Typography:** *Space Grotesk* and *Inter* via Google Fonts.
- **Scientific References:** Philippine Institute of Volcanology and Seismology (DOST-PHIVOLCS) and U.S. Geological Survey (USGS) Earthquake Hazards Program.
- **Diagrams & Media:** Custom technical SVG illustrations (`images/`) and synthesized dual-tone drill audio (`media/emergency-alert-briefing.wav`) created for this project.
