# Check project dependencies

Check whether existing tools already meet the need. For each new package, verify its exact name, publisher, registry and source against the official project. Review install scripts and requested permissions before running anything. Grant only what the task requires.

Review changes to direct and transitive dependencies. Check license obligations and security advisories against the versions and features in use. Record the decision, who will track updates and when to review any deferred fix.

Keep the manifest and lockfile or equivalent together. Document tool versions and exact install, start and test commands in the README. In a clean, isolated environment without secrets, reproduce the locked versions and run the first check with fictional data. Restore the previous versions in a disposable copy and repeat its baseline check. Record both outcomes and any limits.

[OWASP · Software Supply Chain Security](https://cheatsheetseries.owasp.org/cheatsheets/Software_Supply_Chain_Security_Cheat_Sheet.html)
