# Molecular Guide — Interactive Pharmacology Explainer

A self-contained, interactive scrollytelling web application explaining the science, delivery, and cellular mechanism of action of three landmark therapeutic molecules across three distinct molecular weight scales:

1. **Omeprazole** — Small-Molecule Proton Pump Inhibitor (`~345.4 Da`)
2. **Teriparatide** — Synthetic Polypeptide Hormone Fragment (`~4,118 Da`)
3. **Bevacizumab** — Humanised Monoclonal Antibody (`~149,000 Da / 149 kDa`)

Designed for both **non-science professionals** and **biomedical learners**, every section pairs everyday visual metaphors with accurate pharmacological terminology via a global **Plain / Science Mode** toggle.

---

## Features & Architecture

### Global Experience
- **Molecule Switcher Header**: Sticky glassmorphism navigation bar with instant tab switching between `01. Omeprazole`, `02. Teriparatide`, and `03. Bevacizumab` plus a dynamic reading progress bar tinted to each molecule's accent color.
- **Compare Sizes Modal**: Visual scale perspective contrasting molecular mass and delivery route (`~345 Da` pebble vs. `~4,118 Da` bicycle vs. `~149 kDa` cargo ship).
- **Plain / Science Mode Toggle**: Switches labels, SVG annotations, tooltips, and explanations across all three molecules between plain-English metaphors and exact pharmacology terms.
- **Zero External Image Dependencies**: Every chemical structure, anatomical cross-section, laboratory simulation, curve chart, and animation is crafted with crisp, responsive inline SVGs and CSS compositor-only animations (`prefers-reduced-motion` aware).

### 01. Omeprazole (`C₁₇H₁₉N₃O₃S` · ~345.4 g/mol)
- **Interactive 2D Molecular Blueprint**: Accurate skeletal vector structure with 4 clickable hotspots covering drug class, the acid-sensing pyridine trigger, the sulfinyl anchor, and the lipophilic benzimidazole core.
- **3-State Stomach & Reflux Simulator**: Interactive SVG cross-section comparing *Healthy Digestion*, *Acid Reflux (GERD)*, and *With Omeprazole*, paired with an everyday pH scale reference.
- **Enteric Coating Acid Stress Test**: Interactive beaker simulation allowing users to drop an uncoated pill versus an enteric-coated capsule into stomach acid (`pH ~1.8`) and observe survival into the duodenum (`pH ~6.8`).
- **4-Stage Cellular Simulator**: Animated parietal cell workflow (`Travel` → `Activate` → `Jam Pumps` → `Reset`) with Play/Pause, Back/Next, Reset, and live acid production readout.
- **Interactive 24-Hour Relief Slider**: Draggable timeline (`0h → 24h`) comparing rapid-relief antacids against sustained 24-hour Omeprazole suppression.
- **Origin Story Flip Cards & 3-Question Quiz**: Interactive 3D flip cards and instant-feedback knowledge check.

### 02. Teriparatide (`C₁₈₁H₂₉₁N₅₅O₅₁S₂` · ~4,118 Da)
- **34-Amino-Acid Chain Blueprint**: Interactive PTH(1–34) ribbon diagram with clickable hotspots for the N-terminal active key (`AA 1–14`), C-terminal docking stabiliser (`AA 15–34`), and size/fragility perspective.
- **3-State Trabecular Bone Simulator**: Cross-section SVG comparing *Healthy Bone*, *Osteoporosis*, and *After Teriparatide Therapy*.
- **Subcutaneous Micro-Pen vs. Pill Demo**: Illustrates gastric proteolysis versus intact subcutaneous delivery (`~95%` bioavailability).
- **4-Stage Bone Crew Simulator**: Visualizes the once-daily pulse, osteoblast activation, collagen/mineral matrix deposition, and structural reinforcement.
- **Pulse Paradox Slider & Comparison Flip Cards**: Continuous interactive curve demonstrating intermittent bone-building pulses vs. constant high PTH bone loss, plus anabolic vs. antiresorptive (bisphosphonate) flip cards.
- **3-Question Knowledge Check**: Instant feedback with completion badge.

### 03. Bevacizumab (`C₆₆₃₈H₁₀₁₆₀N₁₇₂₀O₂₁₀₈S₄₄` · ~149 kDa)
- **Y-Shaped IgG1 Antibody Blueprint**: Interactive SVG diagram highlighting heavy/light chains, disulfide hinge, 93% humanised framework, and 7% murine Fab/CDR VEGF-binding claw tips.
- **3-State Tumour Blood-Supply Simulator**: Visualizes *Dormant Micro-Tumour (~1–2 mm)*, *Unchecked VEGF-Driven Angiogenesis*, and *With Bevacizumab*, plus a note on Wet AMD eye care.
- **IV Infusion Walkthrough & Half-Life Gauge**: Compares first (`~90 min`) vs. subsequent (`30–60 min`) infusions alongside a 21-day half-life decay curve (`t½ ≈ 20 days`).
- **4-Stage Signal Interception Simulator**: Animates hypoxia-driven VEGF-A release, Fab binding, VEGFR-2 blockade, and vessel normalisation.
- **Targeted vs. Chemo Table & Judah Folkman Flip Cards**: Side-by-side comparison and 1971–2004 discovery story.
- **3-Question Knowledge Check**: Instant feedback with completion badge.

---

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons**: Lucide React (`lucide-react`)
- **Typography**: Plus Jakarta Sans (Display), DM Sans (Body), IBM Plex Mono (Formulas & tabular metrics)
- **Visuals**: Inline custom SVG diagrams + GPU-composited CSS keyframe animations

---

## Color System

| Role | Color | Hex |
| :--- | :--- | :--- |
| Canvas Background | Warm Alabaster | `#FAF9F6` |
| Elevated Cards | Crisp White | `#FFFFFF` |
| Primary Text | Deep Slate Ink | `#0F172A` |
| Healing / Neutral / Peptide | Clinical Teal | `#0D9488` |
| Acid / Reflux / VEGF Signal | Coral-Orange | `#F97316` |
| Active Drug / Targeted Lock | Indigo | `#4F46E5` |

---

## Project Structure

```text
├── index.html                          # Fonts, meta tags, and root mount
├── package.json                        # Scripts and dependencies
├── src/
│   ├── main.tsx                        # React entry point
│   ├── index.css                       # Tailwind v4 theme tokens & SVG/flip animations
│   ├── types.ts                        # Shared MoleculeId & metadata definitions
│   ├── App.tsx                         # Top-level platform state & molecule routing
│   └── components/
│       ├── Navbar.tsx                  # Sticky switcher header & scroll progress bar
│       ├── CompareSizesModal.tsx       # Side-by-side molecular mass comparison modal
│       ├── Footer.tsx                  # Series summary, credits & disclaimer
│       │
│       ├── HeroSection.tsx             # Omeprazole Hero
│       ├── MoleculeCard.tsx            # Omeprazole 2D skeletal SVG + hotspots
│       ├── ConditionSection.tsx        # 3-state stomach & GERD simulator
│       ├── DeliverySection.tsx         # Enteric-coating beaker drop test
│       ├── MechanismSimulator.tsx      # 4-stage parietal cell simulator
│       ├── InsightsSection.tsx         # 24-hour Antacid vs. Omeprazole slider
│       ├── OriginFlipCards.tsx         # Omeprazole history & timing flip cards
│       ├── QuizSection.tsx             # Omeprazole 3-question quiz
│       │
│       ├── teriparatide/
│       │   ├── TeriparatidePage.tsx
│       │   ├── TeriparatideHero.tsx
│       │   ├── BoneDensitySimulator.tsx
│       │   ├── PenDeliverySimulator.tsx
│       │   ├── BoneCrewMechanism.tsx
│       │   ├── PulseParadoxSection.tsx
│       │   └── TeriparatideQuiz.tsx
│       │
│       └── bevacizumab/
│           ├── BevacizumabPage.tsx
│           ├── BevacizumabHero.tsx
│           ├── TumourVesselSimulator.tsx
│           ├── InfusionWalkthrough.tsx
│           ├── SignalInterceptMechanism.tsx
│           ├── BevacizumabInsights.tsx
│           └── BevacizumabQuiz.tsx
```

---

## Getting Started

### Prerequisites
- Node.js `>= 18`
- npm `>= 9`

### Installation & Local Development

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

### Type Checking & Production Build

```bash
# Run TypeScript check
npm run lint

# Build production bundle
npm run build

# Preview production build locally
npm run preview
```

---

## Educational Disclaimer

This interactive explainer was created solely for **educational purposes** to illustrate pharmacological concepts in an accessible visual format. It does **not** constitute medical advice, diagnosis, or treatment recommendations. Always consult a qualified healthcare professional before starting, stopping, or modifying any medication.

---

## Author

**Sourish Dey**
- Email: [sourish713321@gmail.com](mailto:sourish713321@gmail.com)
- Portfolio: [sourishdeyportfolio.vercel.app](https://sourishdeyportfolio.vercel.app/)

---

## License

This project is released for educational and portfolio demonstration purposes.
