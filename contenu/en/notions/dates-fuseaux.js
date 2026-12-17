COURS.registre.notion({
  id: 'dates-fuseaux', titre: 'Dates, durations and time zones', synonymes: ['date', 'time zone', 'UTC', 'millisecond', 'timestamp'],
  theme: 'programmation', niveau: 'intermédiaire', duree: '8 min', avant: ['fonction', 'objet'],
  resume: 'You’ll be able to calculate a duration and avoid the wrong time zone trap.',
  html: String.raw`
<p>For a human, a date reads “March 3 at 2 p.m.”. For a program, it’s a number: the <b>milliseconds</b> elapsed since January 1, 1970. A millisecond is one thousandth of a second.</p>
<pre>const now = Date.now();
const ONE_DAY = 24 * 60 * 60 * 1000;
const yesterday = now - ONE_DAY;</pre>
<p>With numbers, calculating is simple: a duration is a subtraction, and so is “7 days ago”. Writing <code>24 * 60 * 60 * 1000</code> is clearer than <code>86400000</code>: you can see the hours, the minutes, the seconds.</p>
<h2>What time is it? It depends where</h2>
<p>When it’s midnight in Paris, it’s 3 p.m. the day before in California. The Earth is divided into <b>time zones</b>. To agree with each other, programs use a reference time, <b>UTC</b>, the same everywhere.</p>
<div class="analogie"><p>Think of a phone call with someone abroad: “at 9 o’clock” isn’t enough. You have to say 9 o’clock <b>where</b>.</p></div>
<pre>new Date().toLocaleDateString("en-US", { timeZone: "America/Los_Angeles" })</pre>
<p>This line gives today’s date in California, written the American way.</p>
<h2>The good habit</h2>
<ul><li><b>Store</b> dates in UTC or in milliseconds;</li><li><b>display</b> them in the reader’s time zone;</li><li>for sorting, write the year first: <code>2026-03-09</code> sorts well, <code>03/09/2026</code> doesn’t.</li></ul>
<h2>A date that doesn’t exist</h2>
<p>The form <code>2026-03-09</code> comes from a standard, <b>ISO 8601</b>. A <code>Z</code> at the end, as in <code>2026-03-09T14:00:00Z</code>, means UTC.</p>
<p>A well-written date can be impossible, like February 31. JavaScript doesn’t always refuse it: it slides to March 3. To spot this, you recreate the date, then compare:</p>
<pre>const d = new Date("2026-02-31T12:00:00Z");
d.toISOString().slice(0, 10)   // "2026-03-03", different: date refused</pre>`,
  ateliers: [
    { id: 'recent', type: 'javascript', titre: 'Less than seven days', consigne: '<p><code>isRecent</code> must say whether a date is <b>less than 7 days old</b>. Both values are in milliseconds.</p>', indice: 'The elapsed time is <code>now - date</code>. Compare it to <code>7 * ONE_DAY</code>.', depart: 'const ONE_DAY = 24 * 60 * 60 * 1000;\n\nfunction isRecent(date, now) {\n  return true;\n}\n\nconsole.log(isRecent(Date.now() - 2 * ONE_DAY, Date.now()));', solution: 'const ONE_DAY = 24 * 60 * 60 * 1000;\n\nfunction isRecent(date, now) {\n  return now - date < 7 * ONE_DAY;\n}\n\nconsole.log(isRecent(Date.now() - 2 * ONE_DAY, Date.now()));', attendu: { tests: [{ expression: 'isRecent(0, 2 * 24 * 60 * 60 * 1000)', vaut: true, message: 'A date from 2 days ago is recent.' }, { expression: 'isRecent(0, 10 * 24 * 60 * 60 * 1000)', vaut: false, message: 'A date from 10 days ago is not recent.' }] } }
  ],
  pieges: String.raw`<ul><li><b>“Per day” without saying more.</b> A service may reset its counter at midnight, but in its own country. Check which one.</li>
<li><b>Believing a day always lasts 24 hours.</b> When clocks change, a day lasts 23 or 25.</li></ul>`,
  questions: [
    { id: 'milli', q: 'What does <code>60 * 1000</code> represent?', choix: ['One minute in milliseconds', 'One hour in seconds', 'A thousand minutes'], bonne: 0, explication: '60 seconds of 1,000 milliseconds.' },
    { id: 'minuit', q: 'A foreign service counts your requests “per day”. When does it reset?', choix: ['Always at midnight where you are', 'At midnight in the time zone the service chose', 'Never'], bonne: 1, explication: 'Read its documentation, or measure it.' },
    { id: 'garder', q: 'In what form should you store a date?', choix: ['In UTC or in milliseconds', 'Spelled out in words', 'In each visitor’s time zone'], bonne: 0, explication: 'You translate it only when you display it.' }
  ],
  retenir: ['A date is a number of milliseconds.', 'A time only makes sense with its time zone.', 'Store in UTC, display in the reader’s time zone.']
});
