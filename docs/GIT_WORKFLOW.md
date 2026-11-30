# TrustPay 2.0 — Git Workflow

## 1. Purpose

Git is used to track code changes, preserve working versions and collaborate safely during TrustPay development.

GitHub stores the project's remote repository.

## 2. Main Branch

- `main` is the primary stable branch.
- Do not directly experiment with major unfinished features on `main`.
- Keep `main` in a working state whenever possible.

## 3. Feature Branches

Use separate branches for significant features or changes.

Naming examples:

- `feature/authentication`
- `feature/creator-dashboard`
- `feature/payment-links`
- `fix/api-connection`
- `docs/project-documentation`

## 4. Commit Messages

Use clear, descriptive commit messages.

Examples:

- `docs: update project context`
- `feat: add health check API`
- `fix: correct mobile API configuration`
- `refactor: organize API services`

## 5. Before Committing

1. Check the current branch.
2. Run `git status`.
3. Inspect changed files.
4. Check that environment files and secrets are excluded.
5. Test the affected functionality.
6. Stage only the intended files.
7. Review staged changes using `git diff --cached`.
8. Commit only after reviewing the changes.

## 6. Environment File Protection

Never commit:

- `.env`
- `.env.local`
- `.env.development.local`
- Private API keys.
- Passwords.
- Service-role keys.
- Other confidential credentials.

Commit safe example files such as `.env.example`.

## 7. Development Rules

- Make small, logical commits.
- Avoid committing broken or untested changes.
- Do not use destructive Git commands without understanding their consequences.
- Do not force-push without a specific reason and approval.
- Keep documentation updated when architecture changes.
- Inspect AI-generated code before committing.

## 8. Basic Git Commands

Check current branch:

`git branch --show-current`

Check working tree:

`git status`

Review changes:

`git diff`

Stage a specific file:

`git add path/to/file`

Review staged changes:

`git diff --cached`

Commit reviewed changes:

`git commit -m "type: description"`

Push current branch:

`git push`

Pull remote changes:

`git pull`

## 9. TrustPay Repository Structure

The repository contains:

- `client/` — React web application.
- `mobile/` — React Native Android application.
- `server/` — Express backend.
- `docs/` — Shared project documentation.

All application code belongs to the same repository so the web, Android and backend implementations remain coordinated.