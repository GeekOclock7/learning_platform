COURS.registre.chapitre({
  id: 'vue-ensemble', projet: 'site-notation', titre: 'Overview',
  resume: 'You’ll be able to name the parts of the site and follow a visit from start to finish.',
  notions: ['client-serveur', 'framework-web', 'reglages-secrets', 'licences'],
  exemples: {
    'client-serveur': { section: 'the-path-of-a-visit', texte: 'five steps between your click and the page.' },
    'framework-web': { section: 'the-project-s-folders', texte: 'one folder per address, and the rules kept apart.' },
    'reglages-secrets': { section: 'what-never-leaves-the-machine', texte: 'a shared template, values kept secret.' },
    'licences': { section: 'the-files-at-the-root', texte: 'a free font, shipped with its license.' }
  },
  html: String.raw`
<h2>Four kinds of visitors</h2>
<table><tr><th>Who</th><th>What they can do</th></tr>
<tr><td>Visitor</td><td>read the reviews, the rankings and the articles</td></tr>
<tr><td>Registered reader</td><td>keep lists, comment, vote, give their own ratings</td></tr>
<tr><td>Reviewer</td><td>add games, write reviews and articles</td></tr>
<tr><td>Administrator</td><td>manage everything</td></tr></table>
<p>The project’s French name for a review is <i>test</i>. In programming, a test is something else: an automated check of the code. In this course, “review” always means an opinion on a game.</p>
<h2>The parts of the site</h2>
<table><tr><th>Part</th><th>Its role</th></tr>
<tr><td>The browser</td><td>displays the pages</td></tr>
<tr><td>The gatekeeper</td><td>looks at each request before letting it through</td></tr>
<tr><td>Next.js</td><td>builds the pages</td></tr>
<tr><td>The rules</td><td>calculate the rating, check the texts</td></tr>
<tr><td>The SQLite database</td><td>keeps games, ratings and accounts in a single file</td></tr>
<tr><td>Outside services</td><td>game records, translation, spelling, prices, emails</td></tr>
<tr><td>A small machine at home</td><td>checks that the site responds</td></tr></table>
<h2>The path of a visit</h2>
<ol><li>You open <code>https://example.com/classement</code> (French for “rankings”).</li>
<li>Your request goes through a tunnel to the rented server.</li>
<li>The gatekeeper checks that you may see this page.</li>
<li>Next.js reads the ratings in the database and builds the page.</li>
<li>Your browser displays it.</li></ol>
<h2>The project’s folders</h2>
<table><tr><th>Folder</th><th>Contents</th></tr>
<tr><td><code>app/</code></td><td>the pages: one folder per address</td></tr>
<tr><td><code>components/</code></td><td>reusable pieces of screen</td></tr>
<tr><td><code>lib/</code></td><td>the rules, database access, outside services</td></tr>
<tr><td><code>deploiement/</code></td><td>deployment, backups, monitoring</td></tr>
<tr><td><code>scripts/</code></td><td>small command-line tools</td></tr>
<tr><td><code>data/</code></td><td>the database and added images, never in Git</td></tr></table>
<p>Keeping the <b>rules</b> apart from the <b>display</b> has a big advantage: you can test how a rating is calculated without starting the site.</p>
<p>The project uses few libraries: Next.js, React, TypeScript, Tailwind, and one for emails. The database and the tests use what Node.js already provides.</p>
<h2>What never leaves the machine</h2>
<p>Keys and passwords are in a settings file that Git ignores. A template, without any secret, lists the possible settings.</p>
<p>Each outside service is <b>optional</b>. Without a translation or price key, the site still works, with one feature less.</p>
<h2>The files at the root</h2>
<p>Next to the <code>README</code>, the project contains an <code>AGENTS.md</code> file. Next.js itself writes a block in it meant for coding assistants: this version changes names and conventions, so the supplied documentation must be read before writing code. The block comes back each time the development server starts: deleting it is pointless.</p><p>The font used to draw the preview images comes with its license file, as its free license requires.</p>`,
  ateliers: [],
  questions: [
    { id: 'role', q: 'What does the gatekeeper do?', choix: ['It draws the pages', 'It looks at each request before letting it through', 'It backs up the database'], bonne: 1, explication: 'It runs before every page.' },
    { id: 'lib', q: 'Why keep the rules apart from the display?', choix: ['To test them without starting the site', 'To make the site prettier', 'Because React requires it'], bonne: 0, explication: 'A rule on its own can be checked in one line.' },
    { id: 'facultatif', q: 'The site works even if the translation service is down.', vf: true, explication: 'Each outside service is optional.' },
    { id: 'agents-qui', q: 'Who is <code>AGENTS.md</code> for?', choix: ['Coding assistants that change the project', 'Visitors', 'Search engines'], bonne: 0, explication: 'Otherwise they may rely on old habits.' },
    { id: 'agents-revient', q: 'Deleting the block from <code>AGENTS.md</code> removes it for good.', vf: false, explication: 'The development server puts it back.' }
  ]
});
