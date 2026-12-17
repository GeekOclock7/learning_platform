COURS.registre.notion({
  id: 'framework-web', titre: 'Next.js: a complete site around React', synonymes: ['next.js', 'nextjs', 'full-stack', 'server-side rendering', 'SSR', 'server action'],
  theme: 'page-web', niveau: 'avancé', duree: '10 min', avant: ['react', 'nodejs', 'adresse-web', 'typescript'],
  resume: 'You’ll be able to match a file to its address and say whether code runs on the server or in the browser.',
  html: String.raw`
<p>React draws the screen. A site also needs addresses, a server, forms and a database. A <b>framework</b> like <b>Next.js</b> provides it all, already organized.</p>
<div class="analogie"><p>React gives you bricks. Next.js gives you the plan of the house, with water and electricity already in place.</p></div>
<h2>One folder, one address</h2>
<table><tr><th>File</th><th>Address</th></tr><tr><td><code>app/page.tsx</code></td><td><code>/</code></td></tr><tr><td><code>app/contact/page.tsx</code></td><td><code>/contact</code></td></tr><tr><td><code>app/books/[id]/page.tsx</code></td><td><code>/books/1</code>, <code>/books/2</code>…</td></tr><tr><td><code>app/api/books/route.ts</code></td><td><code>/api/books</code>, which returns data</td></tr></table>
<p>The square brackets mark a variable part. The <code>.tsx</code> extension means TypeScript with tags. A <code>layout.tsx</code> file holds what surrounds every page, like the menu.</p>
<h2>On the server or in the browser?</h2>
<table><tr><th></th><th>Server component</th><th>Client component</th></tr><tr><td>Where it runs</td><td>on the server</td><td>in the browser too</td></tr><tr><td>What it can do</td><td>read the database, keep a secret</td><td>react to clicks</td></tr><tr><td>How to choose it</td><td>by default</td><td>with the line <code>"use client"</code></td></tr></table>
<p>A server component sends a page that is already built. So the browser receives less code, and the page shows up faster.</p>
<h2>Saving a form</h2>
<p>A <b>server action</b>, marked <code>"use server"</code>, is a function called from a form but run on the server. Anyone can try to call it. So it must check for itself who is making the request.</p>
<h2>Building before serving</h2>
<p><code>next dev</code> is for writing code. <code>next build</code> prepares an optimized version, and <code>next start</code> puts it into service.</p>
<h2>Keeping a page up to date</h2>
<p>Next.js can build a page once and serve it to everyone. After a change, <code>revalidatePath("/books")</code> asks for that page to be rebuilt. <code>dynamic = "force-dynamic"</code> rebuilds it on every visit.</p>
<h2>Before the page</h2>
<p>One file can run before every page, to redirect or check a login. It can also do a <b>rewrite</b>: the visitor sees one address, and the server uses another one internally. It isn’t a redirect, because the address shown doesn’t change.</p>`,
  ateliers: [
    { id: 'adresse', type: 'javascript', titre: 'From file to address', consigne: '<p>Complete <code>addressOf</code>: it removes <code>app</code> at the start and <code>/page.tsx</code> at the end. If nothing is left, it’s the home page: <code>/</code>.</p>', indice: '<code>const path = file.replace("app", "").replace("/page.tsx", "");</code> then <code>return path || "/";</code>', depart: 'function addressOf(file) {\n  return file;\n}\n\nconsole.log(addressOf("app/contact/page.tsx"));\nconsole.log(addressOf("app/page.tsx"));', solution: 'function addressOf(file) {\n  const path = file.replace("app", "").replace("/page.tsx", "");\n  return path || "/";\n}\n\nconsole.log(addressOf("app/contact/page.tsx"));\nconsole.log(addressOf("app/page.tsx"));', attendu: { tests: [{ expression: 'addressOf("app/contact/page.tsx")', vaut: '/contact', message: 'app/contact/page.tsx matches /contact.' }, { expression: 'addressOf("app/page.tsx")', vaut: '/', message: 'app/page.tsx is the home page: /.' }, { expression: 'addressOf("app/books/new/page.tsx")', vaut: '/books/new', message: 'Folders follow one another in the address.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Putting <code>"use client"</code> everywhere.</b> The browser then receives a lot of code for nothing.</li>
<li><b>Checking permissions only at the site’s entrance.</b> Every action and every data route must check them again.</li></ul>`,
  questions: [
    { id: 'dossier', q: 'Which address matches <code>app/help/page.tsx</code>?', choix: ['<code>/app/help</code>', '<code>/help</code>', '<code>/page</code>'], bonne: 1, explication: 'The folder gives the address.' },
    { id: 'ou', q: 'Where do you read the database?', choix: ['In a server component', 'In a client component', 'In the CSS'], bonne: 0, explication: 'The browser must never access it directly.' },
    { id: 'droits', q: 'A server action is protected because it has no visible address.', vf: false, explication: 'It can be called without using the form. So it checks permissions.' }
  ],
  retenir: ['One folder matches one address.', 'Server by default, browser only to react.', 'Every action checks permissions itself.']
});
