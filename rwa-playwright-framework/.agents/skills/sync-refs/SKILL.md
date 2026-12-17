---
name: sync-refs
description: Clone or update application source code
  references before writing or reviewing automated tests.
---

# Sync Application References

## Purpose

Keep the application source code references up to date
so that automated tests are based on actual application
behavior, selectors, and business logic.

## Repository

- URL: https://github.com/cypress-io/cypress-realworld-app.git
- Local path: refs/cypress-realworld-app

## Instructions

1. Run all commands from the framework root directory.

2. If the reference repository does not exist, clone it:

   ```bash
   git clone https://github.com/cypress-io/cypress-realworld-app.git refs/cypress-realworld-app
   ```

3. If the repository already exists, check its status:

   ```bash
   git -C refs/cypress-realworld-app status --short
   ```

   Run `status --short` as a separate command and inspect its complete output.
   Do not interpret command exit code 0 as proof that there are no local changes.
   A non-empty output means that local changes exist; stop and report them.

4. Only when `status --short` output is empty, update the repository:

   ```bash
   git -C refs/cypress-realworld-app pull --ff-only
   ```

   Do not combine `status --short` and `pull --ff-only` using `&&` or a script
   without an explicit check that the status output is empty.

5. Verify that the update was successful.

6. Report the current commit:

   ```bash
   git -C refs/cypress-realworld-app log -1 --oneline
   ```

## Rules

- Do not manually modify application source code in refs.
- Do not commit refs to the framework repository.
- Do not install application dependencies in refs.
- Do not start the application from refs.
- Do not overwrite or discard local changes.
- Report any synchronization errors.
- Use updated references when analyzing application
  behavior and writing automated tests.
