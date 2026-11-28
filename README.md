# Smart Meeting Action & Drift Detector

> **Hackathon MVP Web Application**  
> Built strictly to the specification in `smart-meeting-action-drift-detector-prd.md`.

An AI-assisted web application that extracts reviewable, traceable action items from meeting notes or transcripts and checks ongoing task updates against project goals and constraints to catch drift early.

---

## 🌟 Key Features & PRD Compliance

### 1. Flow A: Action Extraction (PRD 7, 8.2)
- **Concrete Verb-Led Tasks**: Automatically extracts actionable tasks (e.g. *"Draft the setup checklist"*).
- **Explicit Grounding & Zero Hallucination**:
  - Unstated owners are marked as **`Unassigned`**.
  - Unstated deadlines are marked as **`No deadline stated`**.
  - Pronoun references like *"I'll ask..."* are marked as needing speaker clarification unless explicit participant context is provided.
- **Clarity & Uncertainty Badges**:
  - **`Clear`**: Explicit commitment with confirmed owner and deadline.
  - **`Needs clarification`**: Flags vague wording (e.g. *"look into making onboarding better"*).
  - **`Tentative`**: Preserves exploratory phrasing (*"Dev, could you check..."*).
  - **`Scope conflict`**: Alerts when a meeting proposal contradicts out-of-scope constraints in the project brief (e.g. *"Add a full support portal"* vs *"Do not build a full customer support portal"*).
- **Source Quotes**: Every proposed task displays the exact supporting sentence excerpt from the notes.
- **Human-in-the-Loop Controls**: Edit proposal, confirm into project action list, or dismiss.

### 2. Confirmed Action List (PRD 8.3)
- Shows confirmed tasks with owner, deadline, source meeting, and status (`pending`, `in_progress`, `completed`).
- **Overdue Indicator**: Dynamically flags overdue tasks based on entered target dates.
- **Filtering & Search**: Filter by owner, status, or search query.
- **Export & Share**:
  - One-click copy formatted Markdown (for Notion, Google Docs, or Jira).
  - One-click copy formatted bullet text for Slack/Email recaps.
  - Download full JSON export.

### 3. Flow B: Goal-Drift Detector (PRD 7, 8.4)
- Compares ongoing task updates against the project's brief, key goals, and constraints.
- Three evidence-based assessments:
  1. **`Aligned`**: Directly advances core goals (e.g. *"Drafted the setup checklist and tested it with a new customer"*).
  2. **`Review possible drift`**: Cites exact constraint violated (e.g. *"Started building a full customer support portal"* cites constraint *"Do not build a full customer support portal"*).
  3. **`Not enough context`**: Never declares drift solely because wording isn't in the brief (e.g. *"Looking at a new analytics dashboard"*).
- **Interactive "Add Context"**: User can clarify how an ambiguous task supports the project, immediately re-evaluating it to `Aligned`.
- **"Why am I seeing this?"**: Traceable explanation accordion citing the project brief.
- Feedback controls: Mark useful, dismiss alert.

### 4. PRD Section 11 Benchmark & Trust Dashboard
- Live automated test suite verifying all 5 PRD User Stories:
  - **Action precision**: 100% (PRD target: ≥ 80%)
  - **Field grounding**: 100% (PRD target: 100%)
  - **Clarity coverage**: 100% (PRD target: ≥ 80%)
  - **Drift traceability**: 5.0 / 5 (PRD target: ≥ 4.0 / 5)
  - **Trust check**: 100% local, zero silent assignments or automatic scope changes.

---

## 🚀 Quick Start

### Development Server
```bash
npm run dev
# The application will start at http://127.0.0.1:3000/
```

### Production Build
```bash
npm run build
npm run preview
```

### Run PRD Automated Verification Suite
```bash
node --experimental-strip-types scripts/verify-prd.ts
```

---

## 🎯 PRD Section 13 Demo Script Walkthrough

1. Click **"Load Demo Script"** in the top navigation bar.
2. In **Flow A**, observe the 5 extracted items:
   - *Draft setup checklist* (Maya, Friday, Clear)
   - *Improve onboarding* (Unassigned, No deadline, Needs Clarification - vague outcome)
   - *Check setup flow screenshots* (Dev, Tentative)
   - *Add full support portal* (Scope Conflict warning against brief constraint)
   - *Ask three new customers* (Unassigned speaker "I", Needs Clarification)
3. Confirm clean tasks to see them appear in the **Confirmed Action List**.
4. Switch to **Flow B: Goal-Drift Review**:
   - Check the 3 evaluated updates.
   - Click **"Add Context"** on *"Looking at a new analytics dashboard"*, enter `"Measures setup flow drop-off to improve self-serve completion"`, and watch it re-evaluate to **Aligned**!
5. Open **PRD Benchmark & Trust Metrics** tab and click **"Run PRD Verification Suite"** to see all acceptance criteria pass with 100% scores.
# hackthon
