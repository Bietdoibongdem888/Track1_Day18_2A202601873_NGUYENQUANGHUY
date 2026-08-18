# Prototype Access & Running Guide

**Lab:** Track 1 Day 18 — Multiple Prototypes — Human–AI Design  
**Project:** VLearn AI Study Assistant (Smart Lecture Notes & Learning Companion)

---

## 1. Local Development Setup

To run the micro-prototypes locally on your development machine:

```bash
# 1. Install dependencies
npm install

# 2. Start Vite development server
npm run dev

# 3. Build for production (Validation check)
npm run build

# 4. Run TypeScript linter
npm run lint
```

The prototype server will start at `http://localhost:5173/` by default.

---

## 2. Interactive Prototypes Structure

The prototype includes a **70% Shared UI Shell** with 3 distinct Human–AI interaction mechanisms:

* **Option A: User-Led Manual Assist** (`ASK / DON'T ACT`)
  - Primary Owner: Nguyễn Quang Huy (2A202601873)
  - Mechanism: User reads/chunks transcript, writes custom notes, and triggers AI assistant on-demand only (`✨ Yêu cầu AI tóm tắt`, `🗂️ Yêu cầu AI tạo Flashcard`).
* **Option B: Human + AI Co-Creation Workbench** (`ACT to suggest / ASK before committing`)
  - Primary Owner: Lăng Thị Phương Huế (2A202601915)
  - Mechanism: AI initializes structured draft with transparent evidence citations (`§1.1` to `§3.2`) and certainty scores (High, Medium, Low). User co-edits, filters, and prompts AI to refine.
* **Option C: Autonomous AI Study Kit Generator** (`ACT`)
  - Joint Ownership: Nguyễn Quang Huy & Lăng Thị Phương Huế
  - Mechanism: AI autonomously generates a complete study kit upon load. Protected with a high-visibility Diff & Audit Console and a 1-Click Rollback to raw transcript.

---

## 3. Scenario Reset Requirement

To ensure unbiased comparative testing between testers and options:
- Click the **🔄 Reset Scenario** button in the top right header at any time.
- Resetting completely unmounts and re-initializes all prototype state, wiping temporary edits and restoring the initial state without session bleed.

---

## 4. Public Deployment Status

```text
PUBLIC URL: NOT YET AVAILABLE (LOCAL PROTOTYPE ONLY)
No fake deployment URL is provided in adherence to academic honesty guidelines.
```
