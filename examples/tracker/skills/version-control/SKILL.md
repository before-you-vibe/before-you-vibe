---
name: version-control
description: "Before editing files, taking over a project, using Git, reviewing a change or preparing a release."
---

# Save, review and undo a change

Linked requirements: REQ-56.

For Git setup, shared work or releases, follow the applicable section. [Git and collaboration · GitHub, GitLab, Bitbucket](../../reference/collaboration.md)

## Prepare

Find the project root and its rules. Check version history, branch, revision and pending work, including staged and untracked files. Preserve others’ changes and the staging area. If work overlaps, isolate yours or clarify the conflict. Without version control, keep a recoverable local copy before editing. Offer local Git only if useful. If Git is out of scope, skip its steps and verify the copy. No account is needed.

## Implement

Follow the project’s workflow. For shared work use a short branch from the agreed base unless conventions differ. Include only intended changes. Review the staged diff and check tracked files too. .gitignore cannot protect files already tracked. Keep secrets, private data and local outputs out. Make small authorized commits explaining why. Respect hooks. Before pushing, verify destination and automatic deployments. Push, merge and release only within authorization.

## Verify

Compare the final change against the base. In a clean disposable copy with no pending changes undo only your change, using a revert for shared history. Repeat the earlier check. Confirm other work survived. Record the branch, revision or fingerprint, local versus published state and recovery steps in PROJECT_STATE.md.

## Official references

- https://git-scm.com/docs/gitignore
- https://git-scm.com/docs/git-revert
