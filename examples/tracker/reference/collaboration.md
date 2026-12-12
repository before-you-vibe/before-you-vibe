# Git and collaboration

## First project

If Git was chosen, check parent folders and initialize only at the project root if missing. The first commit should support a clean start. Document prerequisites, sample configuration, data setup, startup and tests in the README. Check exclusions before adding files. Leave out credentials, local data stores and personal kit notes. If a remote service is needed, suggest a private repository and verify owner, access and two-factor authentication.

## Review and checks

Compare against the current target branch. Understand both sides of conflicts, preserve compatible intentions and retest. Clarify conflicting product decisions. Describe the goal, risks, repeatable test and reversal in the review request. Address feedback and check the latest revision after each change.

Inspect effective rules and plan capabilities before proposing changes. Where review is needed, protect the release branch against direct and forced updates. Automate project checks with isolation and minimal permissions. Keep secrets and deployment privileges away from external contributions.

### GitHub

Use pull requests and verify protections or rulesets, required reviews and checks. In GitHub Actions limit GITHUB_TOKEN per job and pin external actions to a verified full commit SHA. On an isolated trial change, verify that a failing required check prevents merging. Report if untested.

[GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow) · [GitHub Actions](https://docs.github.com/en/actions/reference/security/secure-use) · [GitHub Branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)

### GitLab

Check branch rules and distinguish direct push rights from permission to merge a merge request. Inspect the pipeline for the proposed revision.

[GitLab](https://docs.gitlab.com/user/project/repository/branches/protected/)

### Bitbucket Cloud

Check write access separately from merging via pull request. Verify the Pipelines result and which checks actually block merging.

[Bitbucket Cloud](https://support.atlassian.com/bitbucket-cloud/docs/use-branch-permissions/)

## Release and recovery

Tie the version to the tested commit and a fresh tag when appropriate. Document changes, incompatibilities, migrations and rollback. Verify the published artifact. Avoid rewriting shared history. Check data recovery separately from code rollback. If a secret leaks, stop distribution, notify the owner without revealing its value and coordinate immediate revocation or rotation. Check access and affected services even after removing it from code.

[Git](https://git-scm.com/docs/git-revert) · [GitHub](https://docs.github.com/en/code-security/tutorials/remediate-leaked-secrets/remediating-a-leaked-secret)
