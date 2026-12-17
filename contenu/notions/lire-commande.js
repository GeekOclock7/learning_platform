COURS.registre.notion({
  id: 'lire-commande', titre: 'Lire une commande avant de la lancer', synonymes: ['option', 'argument', 'sudo'],
  theme: 'terminal', niveau: 'débutant', duree: '10 min', avant: ['modifier-fichiers', 'tube-redirection'],
  resume: 'Tu sauras découper une commande trouvée sur Internet et repérer celles qui demandent de la prudence.',
  html: String.raw`
<p>On copie souvent des commandes depuis un guide. Avant d’appuyer sur Entrée, il faut comprendre ce qu’elles vont faire. Presque toutes se découpent de la même façon :</p>
<pre>tail  -n 20  journal.txt</pre>
<ul><li><code>tail</code> : la <b>commande</b>, c’est-à-dire l’action ;</li>
<li><code>-n 20</code> : une <b>option</b>. Elle précise comment faire, ici « 20 lignes ». Une option commence par un ou deux tirets ;</li>
<li><code>journal.txt</code> : l’<b>argument</b>, sur quoi agir.</li></ul>
<div class="analogie"><p>« Coupe finement les carottes. » <i>Coupe</i> est la commande, <i>finement</i> l’option, <i>les carottes</i> l’argument.</p></div>
<h2>Trois niveaux de prudence</h2>
<table><tr><th>Famille</th><th>Exemples</th><th>Réflexe</th></tr>
<tr><td>Lit seulement</td><td><code>ls</code>, <code>pwd</code>, <code>cat</code>, <code>grep</code></td><td>Tu peux essayer.</td></tr>
<tr><td>Modifie</td><td><code>mkdir</code>, <code>cp</code>, <code>mv</code></td><td>Relis les noms de départ et d’arrivée.</td></tr>
<tr><td>Efface ou remplace</td><td><code>rm</code>, <code>&gt;</code></td><td>Vérifie d’abord avec <code>ls</code>, et garde une copie.</td></tr></table>
<h2>Le cas de sudo</h2>
<p>Sous Linux, <code>sudo</code> placé devant une commande la lance avec les droits d’<b>administrateur</b>, c’est-à-dire le droit de tout changer sur l’ordinateur. C’est parfois nécessaire, par exemple pour installer un programme. Mais une erreur avec <code>sudo</code> peut abîmer tout le système.</p>
<div class="attention"><p>Ne lance jamais une commande « pour voir » si tu ne sais pas ce qu’elle fait, même si elle vient d’un site sérieux ou d’un ami. Cherche d’abord le rôle de chaque morceau.</p></div>`,
  ateliers: [{
    id: 'prudence', type: 'terminal', systeme: 'linux', titre: 'Le mauvais conseil',
    consigne: '<p>Pour faire de la place, quelqu’un te conseille <code>rm -r projets</code>. Regarde d’abord ce que contient ce dossier. Supprime ensuite <b>seulement</b> le dossier <code>brouillons</code> et garde le reste.</p>',
    indice: '<code>ls projets</code> montre son contenu. Donne ensuite à <code>rm -r</code> le chemin précis du dossier à supprimer : <code>projets/brouillons</code>.',
    fichiers: { 'projets/roman.txt': 'Chapitre 1\n', 'projets/brouillons/essai1.txt': 'x', 'projets/brouillons/essai2.txt': 'x' },
    solution: ['ls projets', 'ls projets/brouillons', 'rm -r projets/brouillons'], attendu: [{ absent: 'projets/brouillons' }, { existe: 'projets/roman.txt' }], bravo: 'Le conseil de départ aurait aussi détruit ton roman.'
  }],
  pieges: String.raw`<ul><li><b>Se tromper de système.</b> Une commande écrite pour Linux ne marche pas toujours sous Windows, et inversement.</li>
<li><b>Les mots à remplacer.</b> Dans <code>cd TON-DOSSIER</code>, les majuscules indiquent souvent un nom à remplacer par le tien.</li></ul>`,
  questions: [
    { id: 'option', q: 'Dans <code>head -n 3 notes.txt</code>, quelle partie est l’option ?', choix: ['<code>head</code>', '<code>-n 3</code>', '<code>notes.txt</code>'], bonne: 1, explication: 'Elle commence par un tiret et précise comment agir : sur 3 lignes.' },
    { id: 'risque', q: 'Laquelle demande le plus de prudence ?', choix: ['<code>ls -l photos</code>', '<code>cat photos.txt</code>', '<code>rm -r photos</code>'], bonne: 2, explication: 'Elle efface le dossier et tout son contenu, sans corbeille. Les deux autres lisent seulement.' },
    { id: 'sudo', q: 'Que fait <code>sudo</code> ?', choix: ['Il rend la commande plus rapide', 'Il lance la commande avec les droits d’administrateur', 'Il annule la commande'], bonne: 1, explication: 'La commande peut alors modifier tout l’ordinateur : c’est utile, mais plus risqué.' },
    { id: 'chevron', q: '<code>cat a.txt &gt; b.txt</code> ne présente aucun risque, car <code>cat</code> lit seulement.', vf: false, explication: 'Le signe <code>&gt;</code> remplace le contenu de <code>b.txt</code>. Il faut lire toute la ligne, pas seulement son début.' }
  ],
  retenir: ['Commande, options, arguments : quoi faire, comment, sur quoi.', 'Méfie-toi surtout de <code>rm</code>, <code>&gt;</code> et <code>sudo</code>.', 'Si tu ne comprends pas une commande, ne la lance pas.']
});
