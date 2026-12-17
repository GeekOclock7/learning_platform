COURS.registre.chapitre({
  id: 'langues', projet: 'site-notation', titre: 'Two languages',
  resume: 'You’ll know how the same site exists in French and English without being written twice.',
  notions: ['plusieurs-langues', 'adresse-web', 'typescript', 'cache'],
  exemples: {
    'plusieurs-langues': { section: 'texts-in-pairs', texte: 'a forgotten language, reported before going live.' },
    'adresse-web': { section: 'translated-addresses', texte: 'the French word “classement” becomes /en/rankings.' },
    'typescript': { section: 'texts-in-pairs', texte: 'a type that forces you to fill in both languages.' },
    'cache': { section: 'translating-what-reviewers-write', texte: 'paragraphs translated only once.' }
  },
  html: String.raw`
<h2>Texts in pairs</h2>
<p>Each text on the screen is written in both languages, side by side:</p>
<pre>t({ fr: "Classement", en: "Rankings" })</pre>
<p>TypeScript knows the expected shape: one <code>fr</code> text and one <code>en</code> text. If one is missing, the error shows up in the editor, long before a visitor sees it.</p>
<h2>Translated addresses</h2>
<p>French has the plain address. English starts with <code>/en/</code>, and the words in the address are translated too. Here is a real excerpt:</p>
<pre>export const SLUGS = {
  en: {
    classement: "rankings",
    jeu: "game",
    …</pre>
<p>Yet there is no <code>en</code> folder with copied pages. A <b>rewrite</b> turns <code>/en/rankings</code> into <code>/classement</code> inside the server, and notes that the language is English. The same page serves both.</p>
<h2>A failure that only happened online</h2>
<p>At first, the gatekeeper did this rewrite. Everything worked on the developer’s computer. Online, the English pages gave a <code>500</code> error: Next.js took the rewritten address for another site’s.</p>
<p>Moved to Next.js’s configuration, it works everywhere. The lesson: a live site is never <b>exactly</b> like the one on your computer. Always check after going live.</p>
<h2>Translating what reviewers write</h2>
<p>Reviews and articles are written in French. On the first visit in English, a service translates them, then the result is kept in the database.</p>
<p>The text is split into groups of paragraphs. If the author fixes a sentence, only one group is translated again. It takes less time, and costs less.</p>`,
  ateliers: [],
  questions: [
    { id: 'dossier', q: 'The English pages are copied into a separate folder.', vf: false, explication: 'They are the same pages, in another language.' },
    { id: 'manque', q: 'How is a forgotten translation spotted?', choix: ['TypeScript reports it', 'A visitor complains', 'It can’t be'], bonne: 0, explication: 'The type requires both languages.' },
    { id: 'paragraphe', q: 'An author fixes one sentence in a long article. What must be translated again?', choix: ['The whole site', 'The group of paragraphs affected', 'Nothing'], bonne: 1, explication: 'The rest is already in the database.' }
  ]
});
