COURS.registre.notion({
  id: 'cache', titre: 'Keeping a copy: the cache', synonymes: ['cache', 'caching', 'Ctrl+F5', 'clear the cache'],
  theme: 'page-web', niveau: 'intermédiaire', duree: '9 min', avant: ['http', 'demander-donnees', 'objet'],
  resume: 'You’ll know why a page sometimes shows an old version, and how to avoid it.',
  html: String.raw`
<p>Fetching the same thing ten times is a waste of time. So you keep a copy close by: that’s a <b>cache</b>.</p>
<div class="analogie"><p>You write a friend’s number on a piece of paper so you don’t open the phone book for each call. It’s fast… until the day they change their number.</p></div>
<h2>Caches are everywhere</h2>
<ul><li>The <b>browser</b> keeps a site’s images and scripts;</li><li>an <b>intermediary</b> placed in front of the site may keep some too;</li><li>a <b>program</b> keeps in memory a result that takes long to calculate.</li></ul>
<h2>The danger: an outdated copy</h2>
<p>The site has changed, but you still see the old one. On your computer, <b>Ctrl + F5</b> reloads the page without using the copies. But you can’t ask every visitor to do that.</p>
<p>There are three solutions:</p>
<ol><li>a <b>lifetime</b>: the copy is thrown away after ten minutes, for example;</li><li>a <b>quick question</b>: “has this file changed?”. The server answers <code>304</code>, “no, keep your copy”;</li><li>a <b>new address</b> on every change.</li></ol>
<h2>The address trick</h2>
<pre>&lt;script src="menu.js?v=3fa9c1"&gt;&lt;/script&gt;</pre>
<p>The part after <code>?v=</code> is a hash, calculated from the file’s content. Did the file change? The hash changes, so the address does too. The browser has no copy for that address: it downloads the file. Copies can then be kept for a very long time, safely.</p>`,
  ateliers: [
    { id: 'perime', type: 'javascript', titre: 'A copy that expires', consigne: '<p><code>read</code> must return the copy if it is <b>less than 10 minutes old</b>, and <code>null</code> otherwise. Dates are in minutes, to keep it simple.</p>', indice: 'The copy’s age is <code>now - copy.date</code>. Write <code>if (now - copy.date &lt; 10) { return copy.value; }</code> then <code>return null;</code>', depart: 'const copy = { value: "weather: sunny", date: 100 };\n\nfunction read(now) {\n  return copy.value;\n}\n\nconsole.log(read(105));\nconsole.log(read(130));', solution: 'const copy = { value: "weather: sunny", date: 100 };\n\nfunction read(now) {\n  if (now - copy.date < 10) { return copy.value; }\n  return null;\n}\n\nconsole.log(read(105));\nconsole.log(read(130));', attendu: { tests: [{ expression: 'read(105)', vaut: 'weather: sunny', message: 'After 5 minutes, the copy is still good.' }, { expression: 'read(130)', vaut: null, message: 'After 30 minutes, the copy has expired: return null.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Keeping the main page too long.</b> It contains the new addresses. It must be checked again on every visit.</li>
<li><b>Caching private data.</b> An intermediary could show it to someone else.</li></ul>`,
  questions: [
    { id: 'pourquoi', q: 'What is a cache for?', choix: ['Avoiding doing the same work again', 'Protecting a password', 'Making the disk larger'], bonne: 0, explication: 'The copy is closer, so it’s faster.' },
    { id: 'ancien', q: 'After an update, you still see the old version of the site. What is the likely cause?', choix: ['The site was hacked', 'The processor is too slow', 'Your browser uses a stored copy'], bonne: 2, explication: 'Try Ctrl + F5.' },
    { id: 'adresse', q: 'Why add a hash to a file’s address?', choix: ['To encrypt it', 'So the address changes when the content changes', 'To compress it'], bonne: 1, explication: 'A new address isn’t in any cache.' }
  ],
  retenir: ['A cache keeps a copy to go faster.', 'Its danger is showing an outdated copy.', 'A lifetime, a check or a new address solves the problem.']
});
