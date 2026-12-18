COURS.registre.notion({
  id: 'markdown', titre: 'Writing in Markdown', synonymes: ['markdown', '.md', 'readme', 'simple formatting'],
  theme: 'git', niveau: 'débutant', duree: '6 min', avant: ['fichier-dossier'],
  resume: 'You’ll be able to write a formatted document with a few simple signs.',
  html: String.raw`
<p>A file ending in <code>.md</code> is written in <b>Markdown</b>. It’s plain text, readable as is, where a few signs indicate the formatting. GitHub and many tools display it nicely.</p>
<table><tr><th>You write</th><th>You get</th></tr><tr><td><code># Title</code></td><td>a large heading</td></tr><tr><td><code>## Part</code></td><td>a smaller heading</td></tr><tr><td><code>**bold**</code></td><td><b>bold</b></td></tr><tr><td><code>*italic*</code></td><td><i>italic</i></td></tr><tr><td><code>- item</code></td><td>a list</td></tr><tr><td><code>[text](https://example.com)</code></td><td>a link</td></tr><tr><td>three backticks before and after</td><td>a code block</td></tr></table>
<div class="analogie"><p>It’s like underlining by hand in a notebook: the meaning shows even without a word processor.</p></div>
<h2>The README</h2>
<p>The <code>README.md</code> file, at the root of a project, is the first page a visitor sees on GitHub. It says what the project is for and how to run it.</p>
<h2>Diagrams in text</h2>
<p>On GitHub, a code block marked <code>mermaid</code> is turned into a diagram. You describe the arrows in text, and the drawing happens by itself.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Forgetting a blank line.</b> Without it, a list or heading sometimes sticks to the paragraph before.</li>
<li><b>Leaving an outdated README.</b> A wrong document misleads more than none. Date it, or fix it with each change.</li></ul>`,
  questions: [
    { id: 'titre', q: 'What does <code>## Installation</code> give?', choix: ['A comment', 'A heading', 'A link'], bonne: 1, explication: 'The more hash signs, the smaller the heading.' },
    { id: 'gras', q: 'How do you write a word in bold?', choix: ['<code>**word**</code>', '<code>#word#</code>', '<code>[word]</code>'], bonne: 0, explication: 'Two stars on each side.' },
    { id: 'lu', q: 'A Markdown file stays readable even without formatting.', vf: true, explication: 'That’s the whole point.' }
  ],
  retenir: ['Markdown formats text with a few signs.', '<code>#</code> for headings, <code>**</code> for bold, <code>-</code> for lists.', 'The README is a project’s shop window.']
});
