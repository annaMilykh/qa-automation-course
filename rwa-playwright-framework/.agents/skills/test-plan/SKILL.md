---
name: test-plan
description: "Plan Playwright test coverage for application functionality. Use when: analyzing existing coverage, designing test cases, reviewing test plans, or identifying functional, UI, API, or integration gaps before implementation."
---

# Test Plan Workflow

## Purpose

Prepare a clear, risk-based test plan for any application functionality before implementing automated tests.

Follow the global approval and implementation rules in `AGENTS.md`. This skill describes how to apply those rules during test planning.

## Mandatory Workflow

1. Read `AGENTS.md` and `CODE_CONVENTION.md`.
2. Use the `sync-refs` skill before researching or reviewing application behavior.
3. Analyze existing Playwright specs, fixtures, and Page Objects.
4. Analyze the relevant application source code in `refs/cypress-realworld-app`.
5. Treat existing Cypress tests as reference coverage, not as implemented Playwright coverage.
6. Record existing coverage before proposing new test cases.
7. Define the requested functional scope and explicitly classify UI, API, network, cookie, and session coverage.
8. Identify uncovered scenarios without inventing behavior that lacks a requirement or implementation basis.
9. Select the applicable test-design techniques for the scope and explain why each selected technique is suitable.
10. Prioritize test cases from business impact and user risk.
11. Present the test plan for explicit approval before implementation.

Do not implement tests or modify project files before approval.

## Test-Design Techniques

Choose techniques consciously for each scenario. Do not use every technique for every test case.

- Equivalence Partitioning: group inputs or states that should follow the same behavior.
- Boundary Value Analysis: test values immediately below, at, and immediately above an identified boundary.
- Decision Table Testing: cover combinations of independent conditions and their distinct outcomes.
- State Transition Testing: cover transitions, recovery, retry, and invalid state changes.
- Error Guessing: use known error-prone areas, such as empty values, malformed values, stale state, or repeated submission.
- Exploratory Testing: define follow-up charters for runtime investigation when source code or the request leaves behavior uncertain.

Examples:

- Use Boundary Value Analysis for minimum-length, numeric limits, range filters, and pagination boundaries.
- Use a Decision Table for combinations of valid and invalid form fields.
- Use State Transition Testing for login, logout, onboarding, transaction status, and retry flows.
- Use Error Guessing to identify likely data and timing failures.
- Use Exploratory Testing to investigate runtime behavior that cannot be resolved safely from static analysis alone.

## Scope Rules

Plan the scope before selecting test cases:

- Confirm whether the coverage is UI-only or includes API, network, cookie, or session behavior.
- Do not expand API testing, network interception, or cookie/session checks outside the approved scope.
- If scope expansion is useful, propose it as a separate future-coverage section and request approval.
- Apply the same scope principles to authentication, transactions, bank accounts, notifications, contacts, and other application areas.
- Do not duplicate test cases within the same Playwright suite.
- Existing Cypress coverage may inform Playwright planning, but it does not justify copying implementation or deleting useful Playwright coverage.
- Parameterize only when setup, actions, and assertions are genuinely identical except for test data.

## Test Case Format

Write every test plan in English:

- Test case name
- Priority
- Test design technique
- Preconditions
- Test steps
- Expected result after each step
- Reason to automate

Technical explanations outside test-case fields may be written in Russian.

Use concrete, observable Expected Results:

- Visible or hidden elements
- Exact visible text
- Enabled or disabled elements
- Field values and masking behavior
- Browser paths or redirect locations
- API-visible state only when API behavior is explicitly in scope
- Authentication, data, or workflow state

Do not use ambiguous phrases such as `may be cleared`, `possibly`, `should be likely`, or `as expected`.

## Test Independence

- Start each test with a known browser, data, route, and authentication state.
- Do not depend on state or data created by another test case.
- Split success and failure scenarios when they use different preconditions or state transitions.
- Do not merge independent behaviors into parameterized test cases.
- Verify meaningful cleanup or isolation so test order does not affect results.

## Priority Guidance

Set priority from business impact and likelihood of user impact. Do not automatically assign P0 to every scenario.

- P0: Primary business or authentication workflows, unauthorized access, data loss or corruption, critical workflow failure, or loss of core functionality.
- P1: High-frequency workflows, common validation failures, recovery paths, state transitions, and features that substantially block normal use.
- P2: Lower-risk navigation, optional UI behavior, secondary workflows, and enhancements.

Adjust priority by functionality:

- Authentication, payment or transfer authorization, and data integrity can justify P0 or P1 coverage.
- Form validation and boundary cases are usually P1 unless they block a P0 workflow.
- Secondary navigation and optional UI details are usually P2.

## Defect and Evidence Handling

Different evidence types require different conclusions:

- A defect demonstrable through static analysis is a static, code-proven concern only when the violated requirement or invariant is sufficiently clear. Examples include an impossible state, direct use of a prohibited credential source, or a route that is unreachable by design.
- An implementation concern that depends on runtime UI behavior is a potential issue until reproduced or disproved at runtime.
- For a potential UI issue, provide:
  - reproduction steps;
  - expected behavior based on a documented requirement or a justified product assumption;
  - manual runtime verification steps;
  - relevant source locations.
- Do not convert source-code concerns into confirmed defects without appropriate evidence.
- Runtime evidence is sufficient for reproducible observed defects, but it is not the only valid static defect evidence.

Do not accept actual application behavior as correct expected behavior merely because it is implemented. Compare behavior against explicit requirements, documented contracts, consistent application conventions, or a justified product invariant.

## Critical Review and Pesticide Paradox

- Critically evaluate user proposals and proposed test cases.
- Explain disagreement briefly and offer an alternative solution.
- Use Pesticide Paradox correctly: repeated execution of unchanged test patterns loses value. Add varied techniques and boundary/state scenarios.
- Pesticide Paradox does not justify omitting useful independent Playwright coverage because Cypress also covers a scenario.
- Avoid exact duplicates within the Playwright suite while preserving justified smoke coverage.

## Interaction with sync-refs

Before test-plan research:

1. Invoke `sync-refs`.
2. Stop and report local changes in `refs/cypress-realworld-app` instead of overwriting or discarding them.
3. After successful synchronization, use the updated application source as the reference for behavior and selectors.
4. Keep application source under `refs` read-only.

Existing Cypress tests are reference evidence, not Playwright implementation targets.

## Approval and Repeated Errors

- Project research and synchronized refs are allowed before test-plan approval.
- Implementation and unapproved file changes require explicit approval.
- If an AI error repeats, propose a permanent instruction or skill update.
- Explain the problem, location, and whether it duplicates existing rules before changing instructions.
- Do not change instructions or project files until the proposal is approved.
