# S1 Standard Operating Procedure (SOP)
**Purpose**: Ensure a zero-error transition from Foundation to Traction.

## Phase 1: Pre-Execution (The Alignment)
Before starting any task in S1, the agent MUST:
1. **Memory Sync**: Run the "Memory Sync" routine from `OPERATIONAL_GOVERNANCE.md`.
2. **Behavioral Spec**: Write a 3-sentence specification of the expected behavior (e.g., "The user clicks X, Y happens, Z is stored in DB").
3. **Path Audit**: Confirm the exact file location using `ls` to avoid "Ghost Code".

## Phase 2: Execution (The Build)
1. **Atomic Development**: Implement the change in the `/_default/` directory.
2. **Local Verification**: If possible, test the logic locally.
3. **Documentation**: Update any relevant `ARCHITECTURE.md` or `DATA_SCHEMA.md` entries.

## Phase 3: Deployment & Validation (The Truth)
1. **Deploy**: Execute `./deploy.sh`.
2. **Automatic Audit**: Execute `./validate_deploy.sh` and review the generated screenshot.
3. **UX Regression**: Perform the "UX Regression" routine (Hero $\rightarrow$ Calc $\rightarrow$ Modal).
4. **Evidence Gathering**: Save the final production screenshot to `PRODUCTION_VISUAL_AUDIT.md`.

## Phase 4: Closing the Loop (The Approval)
1. **Pending Review**: Move the task to `Pending Review` status.
2. **Delivery Package**: Present the "Cycle Closure" package to the Director:
    - [ ] Diff of changes.
    - [ ] Visual Evidence (Screenshot).
    - [ ] Governance Attestation.
3. **Awaiting Veto**: Wait for Director's explicit authorization to move to `done`.
