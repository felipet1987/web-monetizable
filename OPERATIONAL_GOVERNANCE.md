# Operational Governance Framework (OEF v1.1)
**Status**: ACTIVE | **Version**: 1.1 | **Last Updated**: 2026-04-25

## 1. The Single Source of Truth (SSOT)
**Rule**: The only valid workspace for this project is the `/_default/` directory.
- **No Parallel Routes**: Working in any other folder or parallel `_default` instances is strictly prohibited.
- **Mandatory Path Verification**: Before any file operation, agents must verify the absolute path of the file using `ls` or `find`.
- **Deployment Chain**: All changes must follow the automated internal CI/CD pipeline:
    1. `Local Edit` $\rightarrow$ `Verification`
    2. `deploy.sh` (Atomic Commit $\rightarrow$ Push)
    3. `validate_deploy.sh` (User Tester Validation)
    4. `Director Approval` (Move to Done)


## 2. Rigorous Execution & Evidence
**Rule**: No claim of "Success" without empirical evidence.
- **Anti-Ghost Code**: Do not assume a file is being served just because it was edited. Verify the production URL via `agent-browser`.
- **Visual Proof**: Every UI change must be accompanied by a screenshot or a detailed audit report (e.g., `PRODUCTION_VISUAL_AUDIT.md`).
- **Execution Logs**: Technical failures must be documented with the exact error message and a root-cause analysis before proposing a fix.
- **Atomic Changes**: Prohibited to perform "Mega-Commits". Each commit must resolve exactly one task or bug to ensure surgical reverts if needed.

## 3. UX & Product Guardrails
**Rule**: Behavior must be specified before implementation.
- **Behavioral Specs**: No UI feature shall be implemented without a defined behavior (e.g., "Modal triggers after 5s, once per session").
- **UX Validation**: All features must be validated by the `User Tester` agent/logic before being presented for final approval.

## 4. Governance & Authority
**Rule**: The Director has sole authority over task completion.
- **Status Flow**: `Todo` $\rightarrow$ `In Progress` $\rightarrow$ `Pending Review` $\rightarrow$ `Done`.
- **No Auto-Closing**: Agents are strictly prohibited from moving tasks to `done` via API. 
- **Director's Veto**: Only the Director's explicit authorization can transition a task to `done`.

## 5. Error Handling & Stability
**Rule**: Stability over Speed.
- **Stop-and-Think**: If a technical anomaly is detected (e.g., "File not found" during a read), the agent must stop and audit the file system before attempting another edit.
- **S1 Freeze**: No traffic campaigns shall be launched until the Foundation Baseline (S0) is verified as 100% stable and synchronized.

## 6. Control Routines
**A. Memory Sync (Session Start)**:
1. `ls -R /_default/` $\rightarrow$ Verify structure.
2. `read SPRINT_BACKLOG.md` $\rightarrow$ Sync priorities.
3. `read OPERATIONAL_GOVERNANCE.md` $\rightarrow$ Refresh rules.

**B. UX Regression (Post-Deploy)**:
1. Verify core functionality (Calculator, Hero).
2. Verify Modal behavior (Grace period, Session lock).
3. Console Audit: Check for 404/500 errors via browser logs.

**C. Cycle Closure (Pre-Approval)**:
The agent must deliver:
- **Diff of Changes**: Exact lines modified.
- **Visual Evidence**: Production screenshot.
- **Governance Attestation**: "Confirmed: SSOT followed and deploy chain executed."

