COURS.registre.notion({
  id: 'markdown', titre: 'Écrire en Markdown', synonymes: ['markdown', '.md', 'readme', 'mise en forme simple'],
  theme: 'git', niveau: 'débutant', duree: '6 min', avant: ['fichier-dossier'],
  resume: 'Tu sauras écrire un document mis en forme avec quelques signes simples.',
  html: String.raw`
<p>Un fichier qui finit par <code>.md</code> est écrit en <b>Markdown</b>. C’est du texte simple, lisible tel quel, où quelques signes indiquent la mise en forme. GitHub et beaucoup d’outils l’affichent joliment.</p>
<table><tr><th>Tu écris</th><th>Tu obtiens</th></tr><tr><td><code># Titre</code></td><td>un grand titre</td></tr><tr><td><code>## Partie</code></td><td>un titre plus petit</td></tr><tr><td><code>**gras**</code></td><td><b>gras</b></td></tr><tr><td><code>*italique*</code></td><td><i>italique</i></td></tr><tr><td><code>- point</code></td><td>une liste</td></tr><tr><td><code>[texte](https://exemple.fr)</code></td><td>un lien</td></tr><tr><td>trois accents graves avant et après</td><td>un bloc de code</td></tr></table>
<div class="analogie"><p>C’est comme souligner à la main dans un cahier : le sens se voit même sans traitement de texte.</p></div>
<h2>Le README</h2>
<p>Le fichier <code>README.md</code>, à la racine d’un projet, est la première page que voit un visiteur sur GitHub. Il dit à quoi sert le projet et comment le lancer.</p>
<h2>Des schémas en texte</h2>
<p>Sur GitHub, un bloc de code marqué <code>mermaid</code> est transformé en diagramme. On décrit les flèches en texte, et le dessin se fait tout seul.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Oublier une ligne vide.</b> Sans elle, une liste ou un titre se colle parfois au paragraphe d’avant.</li>
<li><b>Laisser un README dépassé.</b> Un document faux trompe plus que pas de document. Date-le, ou corrige-le à chaque changement.</li></ul>`,
  questions: [
    { id: 'titre', q: 'Que donne <code>## Installation</code> ?', choix: ['Un commentaire', 'Un titre', 'Un lien'], bonne: 1, explication: 'Plus il y a de dièses, plus le titre est petit.' },
    { id: 'gras', q: 'Comment écrire un mot en gras ?', choix: ['<code>**mot**</code>', '<code>#mot#</code>', '<code>[mot]</code>'], bonne: 0, explication: 'Deux étoiles de chaque côté.' },
    { id: 'lu', q: 'Un fichier Markdown reste lisible même sans être mis en forme.', vf: true, explication: 'C’est tout son intérêt.' }
  ],
  retenir: ['Markdown met en forme du texte avec quelques signes.', '<code>#</code> pour les titres, <code>**</code> pour le gras, <code>-</code> pour les listes.', 'Le README est la vitrine d’un projet.']
});
