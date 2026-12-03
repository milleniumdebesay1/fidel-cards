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

  ሀ  hä    ሀሌሉያ             -> audio/1200.mp3
  ሁ  hu    ሁዳዴ              -> audio/1201.mp3
  ሂ  hi    ሂወት              -> audio/1202.mp3
  ሃ  ha    ሃይማኖት            -> audio/1203.mp3
  ሄ  he    ሄኖክ              -> audio/1204.mp3
  ህ  hə    ህጻን              -> audio/1205.mp3
  ሆ  ho    ሆሳዕና             -> audio/1206.mp3
  ለ  lä    ለዓለመ ዓለም         -> audio/1208.mp3
  ሉ  lu    ሉቃስ              -> audio/1209.mp3
  ሊ  li    ሊባኖስ             -> audio/120a.mp3
  ላ  la    ላሜሕ              -> audio/120b.mp3
  ሌ  le    ሌዊ               -> audio/120c.mp3
  ል  lə    ልደት              -> audio/120d.mp3
  ሎ  lo    ሎጥ               -> audio/120e.mp3
  ሐ  ḥä    ሐዋርያት            -> audio/1210.mp3
  ሑ  ḥu    ሑሩ በሰላም          -> audio/1211.mp3
  ሒ  ḥi    ሒሳብ              -> audio/1212.mp3
  ሓ  ḥa    ሓሙስ              -> audio/1213.mp3
  ሔ  ḥe    ሔዋን              -> audio/1214.mp3
  ሕ  ḥə    ሕብስተ ሕይወት        -> audio/1215.mp3
  ሖ  ḥo    ሖሬብ              -> audio/1216.mp3
  መ  mä    መስቀል             -> audio/1218.mp3
  ሙ  mu    ሙሴ               -> audio/1219.mp3
  ሚ  mi    ሚካኤል             -> audio/121a.mp3
  ማ  ma    ማርያም             -> audio/121b.mp3
  ሜ  me    ሜሮን              -> audio/121c.mp3
  ም  mə    ምስጢር             -> audio/121d.mp3
  ሞ  mo    ሞገስ              -> audio/121e.mp3
  ረ  rä    ረቡዕ              -> audio/1228.mp3
  ሩ  ru    ሩት               -> audio/1229.mp3
  ሪ  ri    ኢያሪኮ             -> audio/122a.mp3
  ራ  ra    ራሔል              -> audio/122b.mp3
  ሬ  re    ኤፍሬም             -> audio/122c.mp3
  ር  rə    ርግብ              -> audio/122d.mp3
  ሮ  ro    ሮሜ               -> audio/122e.mp3
  ሰ  sä    ሰሙነ ሕማማት         -> audio/1230.mp3
  ሱ  su    ሱራፌል             -> audio/1231.mp3
  ሲ  si    ሲና               -> audio/1232.mp3
  ሳ  sa    ሳሙኤል             -> audio/1233.mp3
  ሴ  se    ሴት               -> audio/1234.mp3
  ስ  sə    ስግደት             -> audio/1235.mp3
  ሶ  so    ሶምሶን             -> audio/1236.mp3
  ሸ  šä    ሸውዓተ ምስጢራት       -> audio/1238.mp3
  ሹ  šu    ሹመት              -> audio/1239.mp3
  ሺ  ši    ሺኖዳ              -> audio/123a.mp3
  ሻ  ša    ሻምብቆ             -> audio/123b.mp3
  ሼ  še    ሼፍ               -> audio/123c.mp3
  ሽ  šə    ሽምዓ              -> audio/123d.mp3
  ሾ  šo    ሾፌር              -> audio/123e.mp3
  ቀ  qä    ቀንዴል             -> audio/1240.mp3
  ቁ  qu    ቁርባን             -> audio/1241.mp3
  ቂ  qi    ቂርቆስ             -> audio/1242.mp3
  ቃ  qa    ቃል               -> audio/1243.mp3
  ቄ  qe    ቄሳር              -> audio/1244.mp3
  ቅ  qə    ቅዳሴ              -> audio/1245.mp3
  ቆ  qo    ቆብዕ              -> audio/1246.mp3
  ቐ  qhä   ጽባቐ              -> audio/1250.mp3
  ቑ  qhu   (rare letter)    -> audio/1251.mp3
  ቒ  qhi   (rare letter)    -> audio/1252.mp3
  ቓ  qha   ኣቓልቦ             -> audio/1253.mp3
  ቔ  qhe   (rare letter)    -> audio/1254.mp3
  ቕ  qhə   መቕደስ             -> audio/1255.mp3
  ቖ  qho   (rare letter)    -> audio/1256.mp3
  በ  bä    በገና              -> audio/1260.mp3
  ቡ  bu    ቡሩክ              -> audio/1261.mp3
  ቢ  bi    ቢታንያ             -> audio/1262.mp3
  ባ  ba    ባሕረ ኤርትራ         -> audio/1263.mp3
  ቤ  be    ቤተ ክርስቲያን        -> audio/1264.mp3
  ብ  bə    ብሉይ ኪዳን          -> audio/1265.mp3
  ቦ  bo    ቦዔዝ              -> audio/1266.mp3
  ቨ  vä    ኖቨምበር            -> audio/1268.mp3
  ቩ  vu    (rare letter)    -> audio/1269.mp3
  ቪ  vi    ቪዲዮ              -> audio/126a.mp3
  ቫ  va    ቫን               -> audio/126b.mp3
  ቬ  ve    (rare letter)    -> audio/126c.mp3
  ቭ  və    (rare letter)    -> audio/126d.mp3
  ቮ  vo    (rare letter)    -> audio/126e.mp3
  ተ  tä    ተክሊል             -> audio/1270.mp3
  ቱ  tu    ቱፋሕ              -> audio/1271.mp3
  ቲ  ti    ቲቶ               -> audio/1272.mp3
  ታ  ta    ታቦት              -> audio/1273.mp3
  ቴ  te    ቴዎፍሎስ            -> audio/1274.mp3
  ት  tə    ትንሳኤ             -> audio/1275.mp3
  ቶ  to    ቶማስ              -> audio/1276.mp3
  ቸ  čä    ቸኮላታ             -> audio/1278.mp3
  ቹ  ču    (rare letter)    -> audio/1279.mp3
  ቺ  či    ቺዝ               -> audio/127a.mp3
  ቻ  ča    ቻይና              -> audio/127b.mp3
  ቼ  če    ቼክ               -> audio/127c.mp3
  ች  čə    (rare letter)    -> audio/127d.mp3
  ቾ  čo    ቾክ               -> audio/127e.mp3
  ነ  nä    ነቢያት             -> audio/1290.mp3
  ኑ  nu    ኑዛዜ              -> audio/1291.mp3
  ኒ  ni    ኒቆዲሞስ            -> audio/1292.mp3
  ና  na    ናዝሬት             -> audio/1293.mp3
  ኔ  ne    ኔሮ               -> audio/1294.mp3
  ን  nə    ንስሓ              -> audio/1295.mp3
  ኖ  no    ኖኅ               -> audio/1296.mp3
  ኘ  ñä    (rare letter)    -> audio/1298.mp3
  ኙ  ñu    (rare letter)    -> audio/1299.mp3
  ኚ  ñi    (rare letter)    -> audio/129a.mp3
  ኛ  ña    (rare letter)    -> audio/129b.mp3
  ኜ  ñe    (rare letter)    -> audio/129c.mp3
  ኝ  ñə    (rare letter)    -> audio/129d.mp3
  ኞ  ño    (rare letter)    -> audio/129e.mp3
  አ  ä     አብ               -> audio/12a0.mp3
  ኡ  u     ኡራኤል             -> audio/12a1.mp3
  ኢ  i     ኢየሩሳሌም           -> audio/12a2.mp3
  ኣ  a     ኣብርሃም            -> audio/12a3.mp3
  ኤ  e     ኤልያስ             -> audio/12a4.mp3
  እ  ə     እግዚኣብሄር          -> audio/12a5.mp3
  ኦ  o     ኦሪት              -> audio/12a6.mp3
  ከ  kä    ከበሮ              -> audio/12a8.mp3
  ኩ  ku    ኩፋሌ              -> audio/12a9.mp3
  ኪ  ki    ኪዳነ ምሕረት         -> audio/12aa.mp3
  ካ  ka    ካህን              -> audio/12ab.mp3
  ኬ  ke    ዘኬዎስ             -> audio/12ac.mp3
  ክ  kə    ክራር              -> audio/12ad.mp3
  ኮ  ko    ኮከብ              -> audio/12ae.mp3
  ኸ  xä    (rare letter)    -> audio/12b8.mp3
  ኹ  xu    ኣሎኹ              -> audio/12b9.mp3
  ኺ  xi    ምሳኺ              -> audio/12ba.mp3
  ኻ  xa    ምሳኻ              -> audio/12bb.mp3
  ኼ  xe    (rare letter)    -> audio/12bc.mp3
  ኽ  xə    መልኣኽ             -> audio/12bd.mp3
  ኾ  xo    (rare letter)    -> audio/12be.mp3
  ወ  wä    ወንጌል             -> audio/12c8.mp3
  ዉ  wu    (rare letter)    -> audio/12c9.mp3
  ዊ  wi    ዳዊት              -> audio/12ca.mp3
  ዋ  wa    ዋዜማ              -> audio/12cb.mp3
  ዌ  we    ነነዌ              -> audio/12cc.mp3
  ው  wə    ውዳሴ ማርያም         -> audio/12cd.mp3
  ዎ  wo    ጌዴዎን             -> audio/12ce.mp3
  ዐ  ʿä    ዐሠርቱ ቃላት         -> audio/12d0.mp3
  ዑ  ʿu    ዑፍ               -> audio/12d1.mp3
  ዒ  ʿi    ዒላ               -> audio/12d2.mp3
  ዓ  ʿa    ዓቢይ ጾም           -> audio/12d3.mp3
  ዔ  ʿe    ቦዔዝ              -> audio/12d4.mp3
  ዕ  ʿə    ዕጣን              -> audio/12d5.mp3
  ዖ  ʿo    (rare letter)    -> audio/12d6.mp3
  ዘ  zä    ዘመነ ጽጌ           -> audio/12d8.mp3
  ዙ  zu    ዙፋን              -> audio/12d9.mp3
  ዚ  zi    ዚቅ               -> audio/12da.mp3
  ዛ  za    ዛብሎን             -> audio/12db.mp3
  ዜ  ze    ዜማ               -> audio/12dc.mp3
  ዝ  zə    ዝማሬ              -> audio/12dd.mp3
  ዞ  zo    ዞባ               -> audio/12de.mp3
  ዠ  žä    (rare letter)    -> audio/12e0.mp3
  ዡ  žu    (rare letter)    -> audio/12e1.mp3
  ዢ  ži    (rare letter)    -> audio/12e2.mp3
  ዣ  ža    (rare letter)    -> audio/12e3.mp3
  ዤ  že    (rare letter)    -> audio/12e4.mp3
  ዥ  žə    ቴሌቪዥን            -> audio/12e5.mp3
  ዦ  žo    (rare letter)    -> audio/12e6.mp3
  የ  yä    ኢየሱስ             -> audio/12e8.mp3
  ዩ  yu    ዩኒቨርሲቲ           -> audio/12e9.mp3
  ዪ  yi    (rare letter)    -> audio/12ea.mp3
  ያ  ya    ያሬድ              -> audio/12eb.mp3
  ዬ  ye    (rare letter)    -> audio/12ec.mp3
  ይ  yə    ይስሐቅ             -> audio/12ed.mp3
  ዮ  yo    ዮሐንስ             -> audio/12ee.mp3
  ደ  dä    ደብረ ታቦር          -> audio/12f0.mp3
  ዱ  du    ዱባ               -> audio/12f1.mp3
  ዲ  di    ዲያቆን             -> audio/12f2.mp3
  ዳ  da    ዳዊት              -> audio/12f3.mp3
  ዴ  de    ጌዴዎን             -> audio/12f4.mp3
  ድ  də    ድንግል             -> audio/12f5.mp3
  ዶ  do    ዶርቃስ             -> audio/12f6.mp3
  ጀ  jä    ብመጀመርታ           -> audio/1300.mp3
  ጁ  ju    (rare letter)    -> audio/1301.mp3
  ጂ  ji    (rare letter)    -> audio/1302.mp3
  ጃ  ja    ጃንጥላ             -> audio/1303.mp3
  ጄ  je    (rare letter)    -> audio/1304.mp3
  ጅ  jə    ጅግና              -> audio/1305.mp3
  ጆ  jo    (rare letter)    -> audio/1306.mp3
  ገ  gä    ገብርኤል            -> audio/1308.mp3
  ጉ  gu    ጉባኤ              -> audio/1309.mp3
  ጊ  gi    ጊዮርጊስ            -> audio/130a.mp3
  ጋ  ga    ጋንታ              -> audio/130b.mp3
  ጌ  ge    ጌቴሴማኒ            -> audio/130c.mp3
  ግ  gə    ግብጽ              -> audio/130d.mp3
  ጎ  go    ጎልጎታ             -> audio/130e.mp3
  ጠ  ṭä    ጠበብቲ             -> audio/1320.mp3
  ጡ  ṭu    ጡሩምባ             -> audio/1321.mp3
  ጢ  ṭi    (rare letter)    -> audio/1322.mp3
  ጣ  ṭa    ዕጣን              -> audio/1323.mp3
  ጤ  ṭe    ጤል               -> audio/1324.mp3
  ጥ  ṭə    ጥምቀት             -> audio/1325.mp3
  ጦ  ṭo    ጦቢት              -> audio/1326.mp3
  ጨ  č̣ä   ጨው               -> audio/1328.mp3
  ጩ  č̣u   (rare letter)    -> audio/1329.mp3
  ጪ  č̣i   (rare letter)    -> audio/132a.mp3
  ጫ  č̣a   ጫማ               -> audio/132b.mp3
  ጬ  č̣e   (rare letter)    -> audio/132c.mp3
  ጭ  č̣ə   ጭቃ               -> audio/132d.mp3
  ጮ  č̣o   (rare letter)    -> audio/132e.mp3
  ጰ  p̣ä   ጰራቅሊጦስ           -> audio/1330.mp3
  ጱ  p̣u   (rare letter)    -> audio/1331.mp3
  ጲ  p̣i   ጲላጦስ             -> audio/1332.mp3
  ጳ  p̣a   ጳውሎስ             -> audio/1333.mp3
  ጴ  p̣e   ጴጥሮስ             -> audio/1334.mp3
  ጵ  p̣ə   ኢትዮጵያ            -> audio/1335.mp3
  ጶ  p̣o   ፊልጶስ             -> audio/1336.mp3
  ጸ  ṣä    ጸናጽል             -> audio/1338.mp3
  ጹ  ṣu    ብጹኣን             -> audio/1339.mp3
  ጺ  ṣi    (rare letter)    -> audio/133a.mp3
  ጻ  ṣa    ጻሕል              -> audio/133b.mp3
  ጼ  ṣe    (rare letter)    -> audio/133c.mp3
  ጽ  ṣə    ጽዋዕ              -> audio/133d.mp3
  ጾ  ṣo    ጾም               -> audio/133e.mp3
  ፈ  fä    ፈርዖን             -> audio/1348.mp3
  ፉ  fu    ፉል               -> audio/1349.mp3
  ፊ  fi    ፊልጶስ             -> audio/134a.mp3
  ፋ  fa    ፋሲካ              -> audio/134b.mp3
  ፌ  fe    ሱራፌል             -> audio/134c.mp3
  ፍ  fə    ፍልሰታ             -> audio/134d.mp3
  ፎ  fo    ፎቶ               -> audio/134e.mp3
  ፐ  pä    (rare letter)    -> audio/1350.mp3
  ፑ  pu    (rare letter)    -> audio/1351.mp3
  ፒ  pi    ፒያኖ              -> audio/1352.mp3
  ፓ  pa    ፓትርያርክ           -> audio/1353.mp3
  ፔ  pe    ፔንሲል             -> audio/1354.mp3
  ፕ  pə    ፕሮግራም            -> audio/1355.mp3
  ፖ  po    ፖስታ              -> audio/1356.mp3

STEP 5 – Updating later
When I give you new letter families, replace index.html, then open sw.js and
change VERSION (e.g. 'fidel-v1' to 'fidel-v2') so phones pick up the new version.
Upload the folder to Netlify again.

Privacy note: the sheet only receives what students type as their name and their
quiz scores. Ask students to use a first name only.
