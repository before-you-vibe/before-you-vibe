# Version 1.0 participant pilot

## Independent implementation trial

Give two independent coding-agent sessions the same unmodified portal ZIP in separate fresh project directories. Record agent and tool versions, any owner help, commit, and the actual observations for V-07a, V-07b and V-07c. Confirm the unchanged Birch membership still works. Record the same-session behavior for Acme. Retain the expectations specified before each trial. Only use fictional data.

## Observed sessions

Recruit four beginners (including returning programmers who identify as beginners) and four experienced builders. Record the experience group before the session. Ask for participation and separate consent for a two-week follow-up. Use a private note per volunteer with a participant code. Obtain permission before publishing quotes or recordings.

Ask the participant to define a small app, change who can see a record, download the kit and show a check they could run. Let them choose whether to use their own agent. Record assistance, the first confusing question, completion, and whether they can explain an expected result. Ask at follow-up whether they actually reused or recommended the guide.

## Promotion decision

Decide the thresholds before recruitment. For broader promotion require at least five of eight to complete unaided and explain a meaningful check, including at least three of the four beginners. Record any hint from the facilitator as assistance. At two weeks, ask consenting participants which check they actually repeated, on which kind of app and what they observed. Count reuse and recommendations separately, with the numbers invited, reached and responding. Two concrete reports of reuse support expanding the catalog. A missing response stays unknown. Release engineering checks and a live alpha link are separate from evidence about volunteers.

### Facilitator worksheet

Start on the home page with a fictional workbook. Ask the volunteer to choose a route for one person, adapt it for two teammates and demonstrate one expected result. For the shared dashboard, observe whether they can predict and reproduce the March total after changing INV-102 from 80 to 90. Keep the expected two March invoices and EUR 210 with the facilitator during the exercise. Repeat once from the home link for someone who already has an app. Observe whether they can open the matching sheet, record a blocked or observed outcome and give a colleague enough information to repeat it. If the participant opts into the MiniMax pilot, use fictional data and record whether they previewed the context and chose to send it. The standard interview remains available.

Record participant code, experience level, world, language, time to first meaningful choice, first hesitation, prompts needed, observed result and whether the person could explain and repeat the check. At the optional two-week follow-up record actual kit use, reuse or recommendation. Keep individual notes private. Publish only consented observations and aggregate counts with denominators.

## Run one builder session

**Recruitment is pending.** Plan one private session per participant. Reserve 45 minutes, plus setup time. Use the same tasks for the four beginners and four experienced builders. Record the actual time if a build takes longer. Offer the participant their preferred language and world. At the end of the session, stop the preview and let the participant keep or discard their own project and worksheet.

### Before the participant arrives

- Open a clean browser profile at [the public home page](https://beforeyouvibe.app/). Prepare an empty app folder, a graphical coding agent that is already usable there, and a second browser profile on the same device. Use fictional data throughout. Record the deployed revision or release date, browser and editor version, language and world.
- Reserve a separate disposable project for the shared-dashboard repair. Prepare it with the instructions below. A volunteer can still do this task if their first build stalls. Score the first task as blocked or assisted before moving them on.
- Request permission to observe and explain how to stop. Separately ask whether you may contact them in two weeks. Start with a participant code. Keep their notes, files, code, invitation and recovery details off public issue trackers. Leave site statistics at the participant's chosen setting.

### Read these three tasks aloud

1. **First build (about 20 minutes).** “You have a fictional invoice workbook. Starting here, make something that lets you find out how much was invoiced in March. Use the tools you would choose on your own. Show me how you know it works.” Observe the route, extracted kit, folder open in the editor, first usable preview and participant's independent check. An explanation from the coding agent alone does not demonstrate the check.
2. **Shared correction (about 15 minutes).** “Two colleagues now need to see the same correction. Show me where that changes your plan. In this practice app, change INV-102 from 80 to 90 in the first window. What do you expect to see in the other one? Check it. If it differs, show your agent what happened, ask for a correction, then show me how you would decide whether it worked.” Open the prepared preview as A and B. Let the participant inspect, correct and rerun in their own copy. Ask what should happen to April. Keep the answer key below out of their view.
3. **Return visit (about 5 minutes).** “Imagine a colleague has given you this app. Start again at the home page. Find a check you could run on the existing app and leave enough information for your colleague to repeat it.” Observe the route, expected and observed results, and whether the participant can recover their work after a refresh. They decide whether to keep a private copy or share it with their agent.

**Facilitator key.** With the unmodified fixture, March has two invoices totaling EUR 200. After A saves the change, B should show two totaling EUR 210 when it refreshes March. April should still show one totaling EUR 50. In the staged failure A shows EUR 210 and B still shows EUR 200. After the repair, reset to the original rows and repeat the same action in A and refresh in B. A count, an agent's assurance or a single corrected window is insufficient evidence for the shared check.

**Hints and interruptions.** Before offering a hint, write down the last action, the participant's stated expectation and what actually appeared. Give the same neutral prompt (“What would you try next?”) when needed and log it. Any hint, folder selection, supplied command or demonstration by the facilitator marks the affected task assisted. Record an unavailable client, quota or service interruption separately. If the participant chooses the invited AI, they decide whether to send each fictional request. Offer the standard guide after a failure and record the change of route. Anyone may stop.

**Private session row.** Record participant code, experience group, world/language, agent, chosen path, time to first meaningful choice and first working result, first hesitation, support given, folder used, expected/observed result before and after repair, repeat performed by participant, return-visit result, and outcome (unaided / assisted / blocked / stopped). For the existing promotion threshold, count one person once if they complete the first build and shared change unaided, explain the expectation and demonstrate the repeat. Report the return visit and technical interruptions separately.

**Two weeks later, with permission.** “Since the session, have you used a BYV kit or repeated a check on another app? Which action did you take, what did you expect and what did you see? Did you recommend it to anyone?” Record invited, reached and responding counts plus actual reuse and recommendations separately. Use the promotion criteria above. No participant results have been collected for this session.

### Set up the facilitator's shared preview

Use Node 22.13 or later on the session machine. For each participant make a fresh folder named `shared-preview`. Copy [pilot-dashboard.mjs](pilot-dashboard.mjs) into it. In the [guided Excel example](https://beforeyouvibe.app/bakery/guide?sample=dashboard&scope=team&start=1), choose the participant’s language, confirm **My team shares corrections** and download the reviewed kit. Extract it into a new `kit` subfolder. Check that its FIRST_CHECK.md asks you to edit INV-102 in one session and refresh the second. Its CSV supplies the same three fictional rows as its workbook.

Run this command from inside `shared-preview`.

```sh
node pilot-dashboard.mjs kit/fixtures/invoices.csv en
```

Replace `en` with `it`, `es`, `pt-BR` or `fr` as needed. Open the printed A address in the first profile and B in the second. Check that both show March and EUR 200. Leave the original kit and source in the facilitator's master copy, and give the participant's coding agent **only their disposable project**. The preview is already set to produce the discrepancy. It keeps edits in memory and binds to this device. Stop with Ctrl+C. Starting the same command reloads the original fixture; reopen A and B at the newly printed addresses.

Before the session, privately rehearse one change to 90 in A, refresh B, verify the stale result, then stop and restart to reset. After the participant's agent edits their copy, stop and restart again. Repeat the original change and compare A, B and April. Keep the original facilitator copy for the next person. The preview exercises a shared correction. Identity, deployment and durable storage are outside this fixture.
