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

  ሀ  hä   ሀሌሉያ       -> audio/1200.mp3
  ሁ  hu   ሁዳዴ        -> audio/1201.mp3
  ሂ  hi   ሂወት        -> audio/1202.mp3
  ሃ  ha   ሃይማኖት      -> audio/1203.mp3
  ሄ  he   ሄኖክ        -> audio/1204.mp3
  ህ  hə   ህጻን        -> audio/1205.mp3
  ሆ  ho   ሆሳዕና       -> audio/1206.mp3
  ለ  lä   ለዋህ        -> audio/1208.mp3
  ሉ  lu   ሉቃስ        -> audio/1209.mp3
  ሊ  li   ሊባኖስ       -> audio/120a.mp3
  ላ  la   ላምባ        -> audio/120b.mp3
  ሌ  le   ሌዊ         -> audio/120c.mp3
  ል  lə   ልደት        -> audio/120d.mp3
  ሎ  lo   ሎጥ         -> audio/120e.mp3
  ሐ  ḥä   ሐዋርያ       -> audio/1210.mp3
  ሑ  ḥu   ሑጻ         -> audio/1211.mp3
  ሒ  ḥi   ሒሳብ        -> audio/1212.mp3
  ሓ  ḥa   ሓዊ         -> audio/1213.mp3
  ሔ  ḥe   ሔዋን        -> audio/1214.mp3
  ሕ  ḥə   ሕብስቲ       -> audio/1215.mp3
  ሖ  ḥo   ሖሬብ        -> audio/1216.mp3
  መ  mä   መስቀል       -> audio/1218.mp3
  ሙ  mu   ሙሴ         -> audio/1219.mp3
  ሚ  mi   ሚካኤል       -> audio/121a.mp3
  ማ  ma   ማርያም       -> audio/121b.mp3
  ሜ  me   ሜሮን        -> audio/121c.mp3
  ም  mə   ምስጢር       -> audio/121d.mp3
  ሞ  mo   ሞገስ        -> audio/121e.mp3
  ረ  rä   ረቡዕ        -> audio/1228.mp3
  ሩ  ru   ሩት         -> audio/1229.mp3
  ሪ  ri   ሪባን        -> audio/122a.mp3
  ራ  ra   ራሄል        -> audio/122b.mp3
  ሬ  re   ሬድዮ        -> audio/122c.mp3
  ር  rə   ርግቢ        -> audio/122d.mp3
  ሮ  ro   ሮሜ         -> audio/122e.mp3
  ሰ  sä   ሰሎሞን       -> audio/1230.mp3
  ሱ  su   ሱራፌል       -> audio/1231.mp3
  ሲ  si   ሲና         -> audio/1232.mp3
  ሳ  sa   ሳሙኤል       -> audio/1233.mp3
  ሴ  se   ሴት         -> audio/1234.mp3
  ስ  sə   ስእሊ        -> audio/1235.mp3
  ሶ  so   ሶምሶን       -> audio/1236.mp3
  ሸ  šä   ሸውዓተ       -> audio/1238.mp3
  ሹ  šu   ሹም         -> audio/1239.mp3
  ሺ  ši   ሺሕ         -> audio/123a.mp3
  ሻ  ša   ሻሂ         -> audio/123b.mp3
  ሼ  še   ሼፍ         -> audio/123c.mp3
  ሽ  šə   ሽምዓ        -> audio/123d.mp3
  ሾ  šo   ሾፌር        -> audio/123e.mp3

STEP 5 – Updating later
When I give you new letter families, replace index.html, then open sw.js and
change VERSION (e.g. 'fidel-v1' to 'fidel-v2') so phones pick up the new version.
Upload the folder to Netlify again.

Privacy note: the sheet only receives what students type as their name and their
quiz scores. Ask students to use a first name only.
