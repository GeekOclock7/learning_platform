COURS.registre.notion({
  id: 'page-unique', titre: 'One page, several screens', synonymes: ['single-page application', 'SPA', 'framework', 'lazy loading', 'localStorage'],
  theme: 'page-web', niveau: 'intermédiaire', duree: '9 min', avant: ['evenement', 'demander-donnees'],
  resume: 'You’ll know how a site switches screens without reloading the page, and where it keeps your preferences.',
  html: String.raw`
<p>On some sites, each click loads a new page. On others, everything changes in place, like in an app. The page loads <b>only once</b>, then JavaScript replaces parts of it. This is called a <b>single-page application</b>, or SPA.</p>
<div class="analogie"><p>At the theater, you don’t move to another room between scenes. The set changes.</p></div>
<h2>Show one screen, hide the others</h2>
<pre>&lt;section class="screen active"&gt;Home&lt;/section&gt;
&lt;section class="screen"&gt;Settings&lt;/section&gt;

&lt;style&gt;
.screen { display: none; }
.screen.active { display: block; }
&lt;/style&gt;</pre>
<p>All the screens exist. CSS only shows the one with the class <code>active</code>. JavaScript moves that class with <code>classList.remove</code> and <code>classList.add</code>.</p>
<h2>Load only what is useful</h2>
<p>Asking for the data of ten screens at startup would be slow. So you wait until each one is <b>opened for the first time</b>. That’s <b>lazy loading</b>.</p>
<h2>Remembering a preference</h2>
<p>The browser gives each site a small memory, <b>localStorage</b>:</p>
<pre>localStorage.setItem("theme", "dark");
const theme = localStorage.getItem("theme");</pre>
<p>It stays on <b>this</b> device and in <b>this</b> browser. Your phone doesn’t know the choices you made on your PC.</p>
<h2>With or without a framework</h2>
<p>A <b>framework</b>, like React or Vue, is a large toolbox that imposes a way to organize things. It helps on big projects, but you have to learn its rules, and it often needs a build step. A small site does very well without one.</p>`,
  ateliers: [
    { id: 'onglets', type: 'page', titre: 'Switch screens', consigne: '<p>The button must hide the home screen and show the settings. Complete the function.</p>', indice: '<code>home.classList.remove("active");</code> then <code>settings.classList.add("active");</code>', depart: '<style>\n.screen { display: none; }\n.screen.active { display: block; }\n</style>\n<button id="go">Settings</button>\n<section id="home" class="screen active">Home</section>\n<section id="settings" class="screen">Site settings</section>\n\n<script>\nconst home = document.querySelector("#home");\nconst settings = document.querySelector("#settings");\n\ndocument.querySelector("#go").addEventListener("click", () => {\n  // To complete\n});\n</script>', solution: '<style>\n.screen { display: none; }\n.screen.active { display: block; }\n</style>\n<button id="go">Settings</button>\n<section id="home" class="screen active">Home</section>\n<section id="settings" class="screen">Site settings</section>\n\n<script>\nconst home = document.querySelector("#home");\nconst settings = document.querySelector("#settings");\n\ndocument.querySelector("#go").addEventListener("click", () => {\n  home.classList.remove("active");\n  settings.classList.add("active");\n});\n</script>', attendu: { tests: [{ expression: '(() => { document.querySelector("#go").click(); return getComputedStyle(document.querySelector("#settings")).display; })()', vaut: 'block', message: 'After the click, the settings should be visible.' }, { expression: 'getComputedStyle(document.querySelector("#home")).display', vaut: 'none', message: 'After the click, the home screen should be hidden.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Keeping a secret in <code>localStorage</code>.</b> Any script on the page can read it.</li>
<li><b>Hiding a screen to forbid it.</b> A hidden screen is still in the page. Only the server can truly refuse data.</li></ul>`,
  questions: [
    { id: 'recharge', q: 'In a single-page application, what does a click on a tab do?', choix: ['It reloads the whole site', 'It replaces part of the page', 'It opens a window'], bonne: 1, explication: 'The page stays the same, its content changes.' },
    { id: 'paresseux', q: 'What is lazy loading?', choix: ['Asking for data only when it is needed', 'Loading the site slowly', 'Keeping all the data from the start'], bonne: 0, explication: 'The first opening takes a little longer, but startup is fast.' },
    { id: 'memoire', q: 'You pick the dark theme on your PC, stored in <code>localStorage</code>. What about your phone?', choix: ['It turns dark too', 'The site refuses to open', 'Nothing changes'], bonne: 2, explication: 'This memory belongs to each browser.' }
  ],
  retenir: ['A single page, with parts changed by JavaScript.', 'A screen loads when it is opened.', '<code>localStorage</code> keeps preferences, never secrets.']
});
