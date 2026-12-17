COURS.registre.notion({
  id: 'mesure-audience', titre: 'Counting visits without tracking', synonymes: ['statistics', 'analytics', 'audience', 'page views'],
  theme: 'communaute', niveau: 'intermédiaire', duree: '7 min', avant: ['evenement', 'donnees-personnelles'],
  resume: 'You’ll be able to measure what gets used on a site without following people.',
  html: String.raw`
<p>Which pages get read? Is that new button any use? To find out, a site counts. But counting <b>visits</b> doesn’t mean following <b>people</b>.</p>
<div class="analogie"><p>At a museum entrance, a counter notes each person going through. It needs neither your name nor your photo.</p></div>
<h2>Counting actions</h2>
<p>You name what you want to measure, right in the page:</p>
<pre>&lt;button data-action="share"&gt;Share&lt;/button&gt;</pre>
<p>An attribute that starts with <code>data-</code> is a free label that JavaScript reads with <code>dataset</code>. A small script listens for clicks and adds 1 to the counter with that name.</p>
<h2>What you don’t do</h2>
<ul><li>No number that follows someone from one site to another;</li><li>never an email address or a username in an event;</li><li>nothing while you’re developing, so you don’t count your own tries.</li></ul>
<h2>Do you need a banner?</h2>
<p>It depends on the country, the tool and its settings. Many measurement tools require consent before they start. Check the official rules, and always explain what you measure on the privacy page.</p>
<p>Finally, if the measurement fails, the page must still work.</p>`,
  ateliers: [
    { id: 'compter', type: 'page', titre: 'Count the clicks', consigne: '<p>Each button has a <code>data-action</code> label. On click, add 1 to the counter with the same name in <code>counts</code>.</p>', indice: 'The name is in <code>button.dataset.action</code>. Write <code>const name = button.dataset.action;</code> then <code>counts[name] = counts[name] + 1;</code>', depart: '<button data-action="share">Share</button>\n<button data-action="favorite">Add to favorites</button>\n<p id="summary"></p>\n\n<script>\nconst counts = { share: 0, favorite: 0 };\n\ndocument.querySelectorAll("button").forEach((button) => {\n  button.addEventListener("click", () => {\n    // To complete\n    document.querySelector("#summary").textContent = JSON.stringify(counts);\n  });\n});\n</script>', solution: '<button data-action="share">Share</button>\n<button data-action="favorite">Add to favorites</button>\n<p id="summary"></p>\n\n<script>\nconst counts = { share: 0, favorite: 0 };\n\ndocument.querySelectorAll("button").forEach((button) => {\n  button.addEventListener("click", () => {\n    const name = button.dataset.action;\n    counts[name] = counts[name] + 1;\n    document.querySelector("#summary").textContent = JSON.stringify(counts);\n  });\n});\n</script>', attendu: { tests: [{ expression: '(() => { const b = document.querySelectorAll("button"); b[0].click(); b[0].click(); b[1].click(); return document.querySelector("#summary").textContent; })()', vaut: '{"share":2,"favorite":1}', message: 'Two shares and one favorite should be counted.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Measuring everything.</b> A hundred numbers nobody reads are useless. Choose a question, then measure.</li>
<li><b>Concluding too fast.</b> A page with few views may just be hard to find.</li></ul>`,
  questions: [
    { id: 'cookie', q: 'You can count page views without identifying visitors.', vf: true, explication: 'A simple counter is enough.' },
    { id: 'contenu', q: 'What must never go in an event?', choix: ['The button’s name', 'The member’s email address', 'The date'], bonne: 1, explication: 'It’s personal data, and useless for counting.' },
    { id: 'soi', q: 'Why not measure during development?', choix: ['Your own tries would skew the numbers', 'It’s forbidden', 'The site would be too slow'], bonne: 0, explication: 'You reload the same page a hundred times a day.' }
  ],
  retenir: ['You count actions, not people.', 'No personal data in an event.', 'Measuring must never stop the page from working.']
});
