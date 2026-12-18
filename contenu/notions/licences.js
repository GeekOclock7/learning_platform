COURS.registre.notion({
  id: 'licences', titre: 'Les licences et les fichiers d’un projet', synonymes: ['licence', 'MIT', 'Creative Commons', 'LICENSE', 'droit d’auteur'],
  theme: 'git', niveau: 'débutant', duree: '6 min', avant: ['github', 'markdown'],
  resume: 'Tu sauras ce que dit une licence, et quels fichiers accompagnent un projet partagé.',
  html: String.raw`
<p>Tout ce que tu écris est protégé par le <b>droit d’auteur</b>, même publié. Sans autorisation, personne n’a le droit de le copier ou de le modifier. Une <b>licence</b> est cette autorisation : elle dit ce que les autres peuvent faire, et à quelles conditions.</p>
<h2>Les plus courantes</h2>
<table><tr><th>Licence</th><th>En résumé</th></tr><tr><td>MIT</td><td>fais-en ce que tu veux, garde juste le nom de l’auteur et le texte de la licence</td></tr><tr><td>GPL</td><td>libre aussi, mais ce que tu en tires doit rester libre</td></tr><tr><td>CC BY</td><td>pour des textes et des images : réutilisation libre, en citant l’auteur</td></tr><tr><td>OFL</td><td>pour les polices de caractères : libres, avec leur licence jointe</td></tr></table>
<p>Ces cours, par exemple, sont sous MIT pour le code et CC BY pour les textes.</p>
<h2>Les fichiers d’un projet</h2>
<ul><li><code>README.md</code> : à quoi sert le projet, comment le lancer ;</li><li><code>LICENSE</code> : le texte de la licence ;</li><li><code>.gitignore</code> : ce que Git ne doit pas suivre ;</li><li>parfois <code>AGENTS.md</code> : des consignes pour les assistants de programmation qui modifient le projet.</li></ul>
<p>Quand tu utilises une police, une image ou une bibliothèque d’un autre, garde son fichier de licence à côté : c’est souvent la seule condition.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Croire qu’un code public est libre.</b> Sans licence, il est visible, mais pas réutilisable.</li>
<li><b>Retirer le fichier de licence d’une police.</b> La licence demande en général qu’il l’accompagne.</li></ul>`,
  questions: [
    { id: 'sans', q: 'Un dépôt public sans licence peut-il être copié librement ?', choix: ['Oui, il est public', 'Oui, après un an', 'Non, le droit d’auteur s’applique'], bonne: 2, explication: 'Visible ne veut pas dire réutilisable.' },
    { id: 'mit', q: 'Que demande surtout la licence MIT ?', choix: ['De garder le nom de l’auteur et la licence', 'De payer', 'De ne rien modifier'], bonne: 0, explication: 'C’est l’une des plus permissives.' },
    { id: 'police', q: 'Une police libre doit souvent être accompagnée de son fichier de licence.', vf: true, explication: 'C’est le cas de la licence OFL.' }
  ],
  retenir: ['Sans licence, rien n’est réutilisable.', 'MIT pour du code, CC BY pour des textes, OFL pour des polices.', 'README, LICENSE et .gitignore accompagnent un projet.']
});
