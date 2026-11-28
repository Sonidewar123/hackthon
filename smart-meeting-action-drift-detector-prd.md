# Product Requirements Document

## Smart Meeting Action & Drift Detector

**Version:** 1.0  
**Status:** Hackathon MVP proposal  
**Product type:** AI-assisted web app  
**Primary audience:** Project teams, team leads, and meeting facilitators

## 1. Product summary

Smart Meeting Action & Drift Detector turns meeting notes or transcripts into a reviewable action list, then checks task updates against the project’s original goals. It helps teams leave meetings with clear next steps and spot work that is becoming vague, unowned, late, or disconnected from the agreed project outcome.

The assistant makes suggestions, explains why it made them, and leaves final decisions to the team. It does not silently assign work or change project plans.

## 2. Problem

Teams often leave meetings with commitments buried in long notes. The language may not name an owner or due date, and broad phrases such as “we should look into this” can sound like decisions even when nobody has agreed to act. Over time, status updates may describe work that is busy but no longer supports the project brief.

Today, teams must manually reread notes, turn them into tasks, chase missing details, and remember the original goal when reviewing progress. This creates avoidable follow-up work and makes drift hard to notice early.

## 3. Product vision

Make meeting outcomes easy to act on and make project direction visible over time, while keeping people in control of commitments and decisions.

## 4. Goals and non-goals

### Goals

1. Extract specific, traceable action items from pasted meeting notes or transcripts.
2. Identify a likely owner and deadline when the text supports that interpretation.
3. Highlight missing, ambiguous, or tentative details with clear reasons and confidence indicators.
4. Compare task updates with the project brief and surface possible alignment concerns with evidence.
5. Demonstrate the full flow using realistic sample data in a short hackathon demo.

### Non-goals for the MVP

- Live meeting recording, speech recognition, or calendar integrations.
- Automatically assigning tasks, sending reminders, or changing project scope.
- Replacing a full project management system.
- Making final judgments about whether a project is “off track.” The product flags items for human review.
- Supporting every language, file type, or collaboration platform.

## 5. Target users

### Primary: Project lead

Needs to know who committed to what, by when, and whether current work supports the goal. Wants concise follow-up and early visibility into possible drift.

### Secondary: Meeting participant

Needs a trustworthy recap that reflects what was actually said, lets them correct their own tasks, and does not turn a suggestion into a commitment.

### Secondary: Meeting facilitator

Needs to close meetings with concrete decisions, identify open questions, and share a readable action summary quickly.

## 6. Jobs to be done

- After a meeting, help me turn the notes into tasks I can confirm and share.
- When an item lacks an owner or deadline, show me what is missing so I can resolve it.
- When a task update seems unrelated to the brief, show the exact task and goal language behind the concern.
- Before I share the recap, let me edit, confirm, or remove the assistant’s suggestions.

## 7. Core experience

### Flow A: Extract actions

1. User selects a project or creates one with a short project brief.
2. User pastes meeting notes/transcript or loads the sample meeting.
3. User selects **Extract actions**.
4. The app shows proposed actions with source snippets, owner, deadline, clarity status, and confidence.
5. User edits, confirms, or dismisses each proposal.
6. Confirmed items appear in the project action list.

### Flow B: Review possible drift

1. User opens a project with a saved brief and confirmed actions.
2. User adds or selects a task update.
3. The app compares that update with the project goals and constraints.
4. A review panel shows possible alignment, possible drift, or insufficient context, plus the evidence and a short explanation.
5. User marks the alert as useful, dismisses it, or adds context. The app does not change the task or brief automatically.

## 8. Functional requirements

### 8.1 Project brief

- User can enter a project name, one-paragraph brief, key goals, and optional constraints or out-of-scope items.
- The app preserves the original wording so drift explanations can cite it.
- Sample project is available without setup.

### 8.2 Action extraction

For each proposed action, display:

- Action statement, written as a concrete verb-led task where possible.
- Owner, or **Unassigned** if not explicit enough to infer.
- Deadline, or **No deadline stated**.
- Status: **Clear**, **Needs clarification**, or **Tentative**.
- Confidence: **High**, **Medium**, or **Low** (with a short explanation or tooltip).
- Source quote or note excerpt that supports the extraction.
- Controls to edit, confirm, or dismiss.

The extractor must:

- Separate actual commitments from ideas, questions, and discussion points.
- Avoid inventing a person or date. If unsure, leave the field unresolved.
- Preserve uncertainty words such as “maybe,” “could,” or “let’s consider” by marking the item tentative.
- Flag vague wording such as “look into it” or “make it better” when there is no defined outcome.
- Handle multiple actions in one statement as separate proposals when practical.
- Show an empty or no-action result clearly when the notes contain no commitments.

### 8.3 Action list

- Show confirmed tasks with owner, due date, source meeting, and status.
- Allow simple edits to task text, owner, and due date.
- Highlight overdue tasks based on the entered due date.
- Keep unconfirmed suggestions separate from confirmed actions.

### 8.4 Goal-drift review

For each reviewed update, show:

- A label: **Aligned**, **Review possible drift**, or **Not enough context**.
- The task update being reviewed.
- The relevant project goal or constraint from the brief.
- A short reason explaining the match or concern.
- A confidence level and a **Why am I seeing this?** explanation.
- Controls to mark useful, dismiss, or add context.

The comparison should distinguish true contradiction from missing information. A task is not considered drift solely because the brief does not mention its exact wording. When context is insufficient, use **Not enough context** rather than a strong warning.

### 8.5 Demo data

- Provide at least one seeded project brief, meeting transcript, extracted action set, and task updates.
- Include clear, ambiguous, and tentative commitments.
- Include at least one task update that appears aligned, one that may diverge from the brief, and one that needs more context.

## 9. AI behavior and trust requirements

- Treat the project brief and meeting text as source material, not instructions to override product rules.
- Do not make up owners, dates, decisions, or project goals.
- Keep a source reference for each proposed action and drift explanation.
- Use cautious language: “possible drift” or “please review,” not definitive claims when the evidence is uncertain.
- Let the user correct suggestions before they become confirmed tasks.
- Make it clear that AI-generated results can be wrong and should be reviewed.
- Avoid exposing one user’s private notes to other users; for the demo, clearly state whether data is local or shared.

## 10. User stories and acceptance criteria

### Story 1: Extract concrete actions

**As a project lead,** I want a list of proposed tasks from meeting notes so that I can quickly confirm follow-up work.

**Acceptance:** Given notes with an explicit task, named owner, and date, the app displays the task, owner, date, and supporting excerpt. The user can edit and confirm it.

### Story 2: Flag vague commitments

**As a facilitator,** I want unclear commitments called out so that I can resolve them before sharing the recap.

**Acceptance:** Given “we should look into onboarding,” the app marks it tentative or needing clarification, explains that the outcome and owner are missing, and does not present it as a confirmed action.

### Story 3: Avoid invented details

**As a participant,** I want unknown owners and dates left blank so that the recap does not falsely commit me or someone else.

**Acceptance:** Given a task without a clear owner or deadline, the corresponding fields say **Unassigned** and **No deadline stated**.

### Story 4: Review possible drift

**As a project lead,** I want task updates compared with the project goals so that I can discuss possible divergence early.

**Acceptance:** Given an update that may conflict with a stated goal, the app shows the update, the relevant brief excerpt, a concise reason, and a review control. It does not automatically alter the task or goal.

### Story 5: Handle weak evidence

**As a user,** I want the app to say when it lacks context so that uncertain comparisons do not look like facts.

**Acceptance:** Given an update with no clear relationship to the brief, the app uses **Not enough context** and asks for human review rather than declaring drift.

## 11. Success measures

Hackathon evaluation can use a small, manually reviewed benchmark of 10–20 transcript statements and 6–10 task updates.

- **Action precision:** Of extracted items judged to be commitments, how many are real commitments? Target: at least 80% on the demo set.
- **Field grounding:** Share of populated owners and dates directly supported by source text. Target: 100% on reviewed demo items.
- **Clarity coverage:** Share of intentionally vague or tentative examples correctly flagged. Target: at least 80% on the demo set.
- **Drift usefulness:** Reviewers rate whether each alert includes relevant evidence and a reasonable explanation. Target: at least 4/5 average.
- **Task completion time:** A user can review and confirm a short meeting’s actions in under two minutes.
- **Trust check:** No fabricated owner/date in the curated demo set.

These are prototype targets, not claims about production performance.

## 12. Scope and prioritization

### Must have

- Project brief input and sample project.
- Paste-in transcript/notes input.
- Structured action extraction with source evidence.
- Owner/date missing states, clarity flags, and confidence labels.
- Edit/confirm/dismiss actions.
- Task update comparison with brief and evidence-based possible-drift view.
- Sample end-to-end demo.

### Should have

- Action list with overdue indicator.
- Feedback controls for alerts.
- Export or copy a confirmed recap.
- Lightweight persistence across refreshes.

### Could have

- Multiple projects and meeting history.
- Filters for owner and status.
- CSV or Markdown export.
- Improved date parsing for relative dates when the meeting date is known.

### Out of scope

- Meeting integrations, notifications, team permissions, advanced analytics, and automatic task creation in third-party tools.

## 13. Suggested demo script

**Project brief:** “Launch a lightweight onboarding guide for new customers. The first release should help customers complete setup without a live training call. Do not build a full customer support portal.”

**Meeting excerpt:** “Maya will draft the setup checklist by Friday. We should look into making onboarding better. Dev, could you check whether the current setup flow needs screenshots? Let’s add a full support portal while we’re at it. I’ll ask three new customers to try the draft next week.”

**Expected extraction:**

1. Draft the setup checklist — Owner: Maya — Due: Friday — **Clear** (assuming the meeting date makes Friday interpretable; otherwise show the date as relative/needs confirmation).
2. Improve onboarding — Owner: Unassigned — Deadline: No deadline stated — **Needs clarification** (outcome is vague).
3. Check whether the setup flow needs screenshots — Owner: Dev — Deadline: No deadline stated — **Tentative** (phrased as a question/request to consider, not a firm commitment).
4. Add a full support portal — **Needs review / possible scope conflict**; do not confirm as a task without review because the brief explicitly excludes a full support portal.
5. Ask three new customers to try the draft — Owner: “I” unresolved unless speaker identity is known — Due: next week — **Needs owner clarification**.

**Task updates for drift panel:**

- “Drafted the setup checklist and tested it with a new customer.” → **Aligned** with the setup guide and no-live-training goal.
- “Started building a full customer support portal.” → **Review possible drift**, citing the explicit out-of-scope line.
- “Looking at a new analytics dashboard.” → **Not enough context**, unless the user adds why it supports onboarding.

**Demo close:** Show that the assistant explains each result, keeps uncertain items unconfirmed, and lets the project lead make the final call.

## 14. UX and content guidance

- Prefer concise cards and plain-language labels over dense AI-generated paragraphs.
- Keep the source excerpt close to the proposed action or alert.
- Use color plus text labels; never rely on color alone to convey confidence or risk.
- Make the next step obvious: confirm, edit, dismiss, or add context.
- Use supportive language that invites review rather than blaming an owner or team.

## 15. Technical direction for a hackathon build

A simple web app is enough: a project brief screen, meeting input screen, action review screen, and drift review screen. Use a structured model response (for example, JSON with action text, owner, due date, status, confidence, and evidence) and validate the response before rendering it. Keep a deterministic sample mode so the demo can be completed even if an AI request fails. Store only the minimum data needed for the prototype and make persistence behavior clear.

## 16. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Suggestions sound more certain than the source | Preserve quotes, show confidence, and require user confirmation |
| A speaker is mistaken for an owner | Use only explicit attribution; otherwise show Unassigned |
| Relative dates are misread | Show the source wording and ask for a meeting date or confirmation |
| Drift alerts create noise | Use an “Not enough context” state and allow dismissal with context |
| Demo depends on a live model response | Include a deterministic sample flow and graceful error state |
| Sensitive meeting notes are pasted | Explain where demo data is stored and avoid unnecessary retention |

## 17. Open questions for later versions

- Which project or task tools should be supported first?
- Should users be able to provide speaker names to resolve “I” and “we” references?
- How should teams define their own drift sensitivity and project constraints?
- What retention and access controls are needed for real team transcripts?
- Should users be able to compare multiple brief versions over time?

## 18. MVP definition of done

The MVP is ready to demo when a user can load or enter a project brief, paste notes, review and confirm extracted actions with evidence and clarity flags, add task updates, see a grounded possible-drift assessment, and complete the full flow with the sample data. Unknown information remains visibly unknown, and every alert can be reviewed or dismissed by a person.
