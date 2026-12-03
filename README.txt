KIDUS FIDEL – MILLENIUM: SET-UP GUIDE
====================================

What's in this folder
- index.html .............. the app
- config.js ............... your settings (Google Sheet link, class name)
- manifest.json, sw.js .... let it install on phones and work offline
- fonts/, icons/ .......... fonts and the home-screen icon
- audio/ .................. put voice recordings here (optional, see step 4)
- google-apps-script.gs ... the code for your Google Sheet (step 2)

STEP 1 – Put the app online (Netlify, free)
1. Go to app.netlify.com and sign in (or create a free account).
2. Choose "Add new site" > "Deploy manually".
3. Drag this whole folder onto the page.
4. Netlify gives you a link like https://something.netlify.app.
   You can rename it under Site settings, e.g. fidel-cards.netlify.app.
(GitHub Pages works too: upload the folder to a repository and turn on Pages.)

STEP 2 – Collect scores in a Google Sheet
1. Create a new Google Sheet, e.g. "Fidel quiz results".
2. In the sheet: Extensions > Apps Script.
3. Delete what's there, paste everything from google-apps-script.gs, click Save.
4. Click Deploy > New deployment > type: Web app.
   - Execute as: Me
   - Who has access: Anyone
5. Click Deploy, allow the permissions, and copy the Web app URL.
6. Open config.js, paste the URL between the quotes after resultsUrl:, save.
7. Upload the folder to Netlify again (drag it onto the Deploys tab).

Every time a student finishes a quiz, a new row appears on the "Results" tab:
date & time, student, class, letter family, score, out of, letters missed.
If a student is offline, the score is saved and sent the next time they open the app.

STEP 3 – Share with students
- Send them the Netlify link. No login needed.
- First time, they type their name (and class). Scores are sent under that name.
- On a phone: open the link > Share > "Add to Home Screen" (iPhone)
  or menu > "Install app" / "Add to Home screen" (Android).
- Tip: add a filter on the Student column in your sheet to see one child's results,
  or sort by "Letters missed" to see which letters the class finds hard.

STEP 4 – Add voices (optional)
Record each word (Voice Memos is fine), convert it to .mp3, and name it with the
code below. Put the files in the audio/ folder and upload again.
A "Listen" button then appears on that card and in the quiz.

  ሆ  ho    ሆሳዕና             -> audio/1206.mp3
  ሊ  li    ሊባኖስ             -> audio/120a.mp3
  ሐ  ḥä    ሐዋርያት            -> audio/1210.mp3
  መ  mä    መስቀል             -> audio/1218.mp3
  ረ  rä    ረቡዕ              -> audio/1228.mp3
  ሰ  sä    ሰሙነ ሕማማት         -> audio/1230.mp3
  ሸ  šä    ሸውዓተ ምስጢራት       -> audio/1238.mp3
  ቀ  qä    ቀሺ               -> audio/1240.mp3
  ቐ  qhä   መቕደስ             -> audio/1250.mp3
  በ  bä    በገና              -> audio/1260.mp3
  ቪ  vi    ቪዲዮ              -> audio/126a.mp3
  ተ  tä    ተዋሕዶ             -> audio/1270.mp3
  ቸ  čä    ቸ                -> audio/1278.mp3
  ነ  nä    ነነዌ              -> audio/1290.mp3
  ኘ  ñä    ኘ                -> audio/1298.mp3
  ኣ  a     ኣባ ገብረ ክርስቶስ     -> audio/12a3.mp3
  ከ  kä    ከበሮ              -> audio/12a8.mp3
  ኸ  xä    መልኣኽ             -> audio/12b8.mp3
  ወ  wä    ወንጌል             -> audio/12c8.mp3
  ዓ  ʿa    ዓቢይ ጾም           -> audio/12d3.mp3
  ዘ  zä    ዘመነ ጽጌ           -> audio/12d8.mp3
  ዠ  žä    ዠ                -> audio/12e0.mp3
  የ  yä    የሱስ              -> audio/12e8.mp3
  ደ  dä    ደብረ ታቦር          -> audio/12f0.mp3
  ጅ  jə    ጅግና              -> audio/1305.mp3
  ገ  gä    ገዳም              -> audio/1308.mp3
  ጥ  ṭə    ጥምቀት             -> audio/1325.mp3
  ጨ  č̣ä   ጨው               -> audio/1328.mp3
  ጰ  p̣ä   ጰራቅሊጦስ           -> audio/1330.mp3
  ጸ  ṣä    ጸናጽል             -> audio/1338.mp3
  ፍ  fə    ፍልሰታ             -> audio/134d.mp3
  ፓ  pa    ፓትርያርክ           -> audio/1353.mp3

STEP 5 – Updating later
When I give you new letter families, replace index.html, then open sw.js and
change VERSION (e.g. 'fidel-v1' to 'fidel-v2') so phones pick up the new version.
Upload the folder to Netlify again.

Privacy note: the sheet only receives what students type as their name and their
quiz scores. Ask students to use a first name only.
