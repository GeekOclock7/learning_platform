COURS.registre.notion({
  id: 'site-installable', titre: 'A site on the home screen', synonymes: ['pwa', 'manifest', 'web app', 'home screen'],
  theme: 'page-web', niveau: 'débutant', duree: '5 min', avant: ['page-html', 'json'],
  resume: 'You’ll know how a site gets added to a phone, with its name and icon.',
  html: String.raw`
<p>An app is downloaded from a store. A site opens in the browser. Between the two, there is a simple solution: an <b>installable</b> site, also called a <b>PWA</b>.</p>
<p>All it takes is a small JSON file, the <b>manifest</b>, linked to the page with the line <code>&lt;link rel="manifest" href="/manifest.json"&gt;</code>:</p>
<pre>{
  "name": "My recipes",
  "short_name": "Recipes",
  "start_url": "/",
  "display": "standalone",
  "icons": [{ "src": "/icon.png", "sizes": "512x512" }]
}</pre>
<ul><li><code>name</code> and <code>short_name</code>: the full name, and the one under the icon;</li><li><code>start_url</code>: the page opened first;</li><li><code>display: "standalone"</code>: without the address bar, like an app;</li><li><code>icons</code>: the images for the icon.</li></ul>
<div class="analogie"><p>The manifest is the site’s business card. The phone reads it to build a shortcut.</p></div>
<p>The site must be served over HTTPS. The visitor then chooses “Add to Home Screen”. The exact words vary from phone to phone.</p>
<h2>What about offline?</h2>
<p>The manifest alone doesn’t make the site work offline. That takes one more program, which keeps copies of the pages. Use it with care: an old price or schedule can mislead people.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Forgetting <code>start_url</code>.</b> The site then opens on the page it was added from, not on the home page.</li>
<li><b>A single small icon.</b> It gets blurry on a recent screen.</li></ul>`,
  questions: [
    { id: 'magasin', q: 'You need an app store to install a site.', vf: false, explication: 'The browser is enough.' },
    { id: 'depart', q: 'What does <code>start_url</code> choose?', choix: ['The page opened first', 'The site’s color', 'The price'], bonne: 0, explication: 'Most often, it’s the home page.' },
    { id: 'format', q: 'What format is a manifest in?', choix: ['An image', 'JSON', 'SQL'], bonne: 1, explication: 'Names and values, between braces.' }
  ],
  retenir: ['A manifest gives a name, an icon and a start page.', 'No app store is needed.', 'Working offline takes extra work.']
});
