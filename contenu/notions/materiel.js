COURS.registre.notion({
  id: 'materiel', titre: 'Ce qu’il y a dans un ordinateur', synonymes: ['matériel', 'processeur', 'mémoire vive', 'RAM', 'compilé'],
  theme: 'debuter', niveau: 'débutant', duree: '8 min', avant: ['programme'],
  resume: 'Tu sauras nommer les pièces d’un ordinateur et dire laquelle ralentit un programme.',
  html: String.raw`
<p>Un téléphone, un PC et l’ordinateur qui héberge un site ont les mêmes pièces. Seules la taille et la vitesse changent.</p>
<table><tr><th>Pièce</th><th>Son rôle</th></tr><tr><td>Processeur</td><td>il exécute les instructions, une par une, très vite</td></tr><tr><td>Mémoire vive (RAM)</td><td>elle garde ce qui sert en ce moment ; elle se vide à l’arrêt</td></tr><tr><td>Disque</td><td>il garde les fichiers, même éteint ; il est bien plus lent que la mémoire</td></tr><tr><td>Alimentation</td><td>elle fournit un courant stable à toutes les pièces</td></tr></table>
<div class="analogie"><p>Dans une cuisine, le processeur est le cuisinier, la mémoire vive est le plan de travail, et le disque est le garde-manger. Un plan de travail trop petit oblige à faire sans cesse des allers-retours.</p></div>
<h2>Plusieurs cœurs</h2>
<p>Un processeur a souvent plusieurs <b>cœurs</b>. Chacun peut travailler en même temps que les autres, comme plusieurs cuisiniers. Un programme n’en profite que s’il est écrit pour se partager le travail.</p>
<h2>Deux familles de processeurs</h2>
<p>Les PC utilisent surtout la famille <b>x86</b>. Les téléphones et les petits ordinateurs utilisent souvent la famille <b>ARM</b>, plus économe. Elles ne comprennent pas les mêmes instructions.</p>
<p>Un programme déjà traduit pour un processeur est dit <b>compilé</b>, ou <b>natif</b>. Il ne marche donc que sur la famille prévue. D’autres programmes restent sous forme de texte. Un logiciel les traduit au moment de les lancer : le même texte marche alors sur les deux familles. C’est le cas de JavaScript, que tu verras plus tard.</p>
<h2>Tous les disques ne se valent pas</h2>
<p>Un <b>SSD</b> est rapide et solide. Une <b>carte mémoire</b> convient pour des photos, mais elle est lente et s’use si on y écrit sans arrêt. Si le courant se coupe pendant une écriture, un fichier peut rester à moitié écrit.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Confondre mémoire et disque.</b> « 8 Go de mémoire » et « 500 Go de disque » ne parlent pas de la même chose.</li>
<li><b>Négliger l’alimentation.</b> Un courant trop faible provoque des arrêts et des fichiers abîmés, sans message clair.</li></ul>`,
  questions: [
    { id: 'vive', q: 'Où se trouve un texte que tu écris, avant de l’enregistrer ?', choix: ['Dans la mémoire vive', 'Sur le disque', 'Dans le processeur'], bonne: 0, explication: 'C’est pour cela qu’il est perdu si l’ordinateur s’éteint.' },
    { id: 'natif', q: 'Un programme compilé pour un PC ne démarre pas sur un petit ordinateur ARM. Pourquoi ?', choix: ['Il est trop lourd', 'Les deux processeurs ne comprennent pas les mêmes instructions', 'Il manque un écran'], bonne: 1, explication: 'Il faut la version compilée pour cette famille de processeurs.' },
    { id: 'courant', q: 'Une coupure de courant peut abîmer un fichier en train d’être écrit.', vf: true, explication: 'Il peut rester à moitié écrit. D’où l’intérêt des sauvegardes.' }
  ],
  retenir: ['Le processeur calcule, la mémoire garde le travail en cours, le disque garde les fichiers.', 'La mémoire est rapide et se vide ; le disque est plus lent et conserve.', 'Un programme compilé dépend de la famille du processeur.']
});
