# Learning Portal lab

Install Node.js 24 or later, extract this folder, open a terminal in it and run `node run.mjs`. Open the address printed in the terminal. Use the five checks on the classroom home. Keep that browser profile for the exercise. No npm install, login service or cloud account is needed.

## Prove data survives a process restart

1. Start a room, open Anna’s desk and complete the lesson twice. Note the displayed count.
2. Stop the terminal with Ctrl+C and run `node run.mjs` again from the same folder. Refresh Anna’s existing tab. Expect 1 of 1 completed. Bruno should still have 0 of 1.
3. For account recovery, open the practice inbox in two tabs before redeeming. Redeem in one and then the other. Only the first redemption should work. The classroom intentionally grants you the test mailbox and all three fictional desks.
4. Run the timed restore in the instructor desk. Record your elapsed time and whether enrollment remained correct. This is a progress-only checkpoint in the same database.
5. For an independent file backup, in a second terminal in the same folder run `node run.mjs --backup classroom-backup.sqlite` while the server runs. Use a fresh filename each time. Change progress, stop the original server, then run `node run.mjs --database classroom-backup.sqlite`. Reload the original tab and compare the progress to the backup time. A full file restore also restores security state from that time. A real service must reconcile revocations and deletions before reopening access.

Room state is stored in SQLite and expires after 24 hours. The hosted training service uses disposable disk and may reset on redeploy. Production authentication, real email delivery, durable hosting and independent backups require implementation in your own app. Use only fictional data.
