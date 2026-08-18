import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

describe('Track 1 Day 18 — Submission & Prototype Verification Suite', () => {

  test('1. Mandatory Submission Files Existence', () => {
    const requiredFiles = [
      'README.md',
      'three-option-design-sheet.md',
      'prototype-link.md',
      'prototype-feedback-note.md',
      'group-feedback-synthesis.md',
      'ai-support-log.md',
      'test-plan.md',
      'docs/contribution.md',
      'docs/gate-audit.md',
      'docs/feedback-hue.md',
      'docs/ai-support-log-hue.md',
      'package.json',
      'tsconfig.json',
      'vite.config.ts',
      'index.html',
      'src/App.tsx',
      'src/main.tsx',
      'src/index.css',
      'src/types.ts',
      'src/data/fixture.ts',
      'src/components/OptionA_UserLed.tsx',
      'src/components/OptionB_CoCreate.tsx',
      'src/components/OptionC_AiFirst.tsx',
      'src/components/EvidenceModal.tsx'
    ];

    for (const relPath of requiredFiles) {
      const fullPath = path.join(rootDir, relPath);
      assert.ok(fs.existsSync(fullPath), `Required file must exist: ${relPath}`);
      const content = fs.readFileSync(fullPath, 'utf-8');
      assert.ok(content.length > 20, `File must have meaningful content: ${relPath}`);
    }
  });

  test('2. Student Identity & Team Information Consistency', () => {
    const readmeContent = fs.readFileSync(path.join(rootDir, 'README.md'), 'utf-8');
    assert.match(readmeContent, /Nguyễn Quang Huy/, 'README must include Nguyễn Quang Huy');
    assert.match(readmeContent, /2A202601873/, 'README must include Student ID 2A202601873');
    assert.match(readmeContent, /Lăng Thị Phương Huế/, 'README must include Lăng Thị Phương Huế');
    assert.match(readmeContent, /2A202601915/, 'README must include Student ID 2A202601915');
    assert.doesNotMatch(readmeContent, /John Doe|Lorem ipsum|MHV_HoVaTen/i, 'README must not contain placeholder names');
  });

  test('3. Day 17 Source Continuity & Hypothesis Problem 5 Components', () => {
    const designSheet = fs.readFileSync(path.join(rootDir, 'three-option-design-sheet.md'), 'utf-8');
    assert.match(designSheet, /Case B — AI Notes/i, 'Must reference Case B AI Notes');
    assert.match(designSheet, /Bietdoibongdem888\/K3-Track1-DAY17-2A202601873-NguyenQuangHuy/, 'Must cite Day 17 source repo');
    assert.match(designSheet, /User:/, 'Must define User');
    assert.match(designSheet, /Situation:/, 'Must define Situation');
    assert.match(designSheet, /Job:/, 'Must define Job');
    assert.match(designSheet, /Barrier:/, 'Must define Barrier');
    assert.match(designSheet, /Consequence:/, 'Must define Consequence');
    assert.match(designSheet, /Learner A/i, 'Must contain Learner A evidence');
    assert.match(designSheet, /Learner B/i, 'Must contain Learner B evidence');
    assert.match(designSheet, /Still Unproven/i, 'Must include Still Unproven section');
  });

  test('4. Three Solution Options Distance Check & AI Agency', () => {
    const designSheet = fs.readFileSync(path.join(rootDir, 'three-option-design-sheet.md'), 'utf-8');
    assert.match(designSheet, /Option A/i, 'Must contain Option A');
    assert.match(designSheet, /Option B/i, 'Must contain Option B');
    assert.match(designSheet, /Option C/i, 'Must contain Option C');
    assert.match(designSheet, /Distance Check/i, 'Must contain Distance Check');
    assert.match(designSheet, /A differs from B because/i, 'Must explain A vs B');
    assert.match(designSheet, /B differs from C because/i, 'Must explain B vs C');
    assert.match(designSheet, /A differs from C because/i, 'Must explain A vs C');
  });

  test('5. Human-AI Decision Table Completeness', () => {
    const designSheet = fs.readFileSync(path.join(rootDir, 'three-option-design-sheet.md'), 'utf-8');
    const requiredDimensions = [
      'Expectation',
      'Agency',
      'Evidence',
      'Uncertainty',
      'Preview',
      'Edit',
      'Reject',
      'Undo',
      'Final Decision Owner'
    ];

    for (const dim of requiredDimensions) {
      assert.ok(
        designSheet.toLowerCase().includes(dim.toLowerCase()),
        `Design sheet must cover Human-AI dimension: ${dim}`
      );
    }
  });

  test('6. Secret Scan & Credential Leak Check', () => {
    const filesToScan = [
      'README.md',
      'package.json',
      'src/App.tsx',
      'src/data/fixture.ts',
      'vite.config.ts'
    ];

    const forbiddenPatterns = [
      /sk-[a-zA-Z0-9]{20,}/,
      /AIzaSy[a-zA-Z0-9_-]{33}/,
      /ghp_[a-zA-Z0-9]{20,}/,
      /BEGIN RSA PRIVATE KEY/,
      /password\s*=\s*['"][^'"]+['"]/i
    ];

    for (const relPath of filesToScan) {
      const content = fs.readFileSync(path.join(rootDir, relPath), 'utf-8');
      for (const pattern of forbiddenPatterns) {
        assert.doesNotMatch(content, pattern, `Secret detected in ${relPath}!`);
      }
    }
  });

  test('7. No Fake Evidence Policy Compliance for Day 18 Testing', () => {
    const feedbackHuy = fs.readFileSync(path.join(rootDir, 'prototype-feedback-note.md'), 'utf-8');
    const feedbackHue = fs.readFileSync(path.join(rootDir, 'docs/feedback-hue.md'), 'utf-8');
    const synthesis = fs.readFileSync(path.join(rootDir, 'group-feedback-synthesis.md'), 'utf-8');

    assert.match(feedbackHuy, /REAL TESTER EVIDENCE REQUIRED|NOT ESTABLISHED/i, 'Feedback Huy must respect research boundary');
    assert.match(feedbackHue, /REAL TESTER EVIDENCE REQUIRED|NOT ESTABLISHED/i, 'Feedback Hue must respect research boundary');
    assert.match(synthesis, /BLOCKED — THREE INDEPENDENT TESTER SESSIONS REQUIRED/i, 'Synthesis must indicate blocked on real tester sessions');
  });

});
