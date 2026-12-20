COURS.registre.notion({
  id: 'autres-langages', titre: 'Les autres langages', synonymes: ['langage de programmation', 'Python', 'PHP', 'Java', 'C', 'Rust', 'Go'],
  theme: 'programmation', niveau: 'débutant', duree: '8 min', avant: ['programme', 'variable', 'fonction'],
  resume: 'Tu sauras à quoi servent les langages les plus courants, et ce qui reste vrai d’un langage à l’autre.',
  html: String.raw`
<p>Ces cours utilisent JavaScript, parce qu’il tourne dans le navigateur et sur un serveur. Mais il existe des centaines de langages. Bonne nouvelle : les idées sont presque toujours les mêmes.</p>
<h2>La même fonction, trois langages</h2>
<pre>// JavaScript
function doubler(n) { return n * 2; }

# Python
def doubler(n):
    return n * 2

// Java
int doubler(int n) { return n * 2; }</pre>
<p>Variables, conditions, boucles, fonctions, listes : tout ce que tu as appris se retrouve. Ce qui change, c’est l’écriture. Python remplace les accolades par le décalage des lignes. Java demande d’écrire le type de chaque valeur, comme TypeScript, la version de JavaScript qui précise les types.</p>
<h2>Qui fait quoi</h2>
<table><tr><th>Langage</th><th>Souvent utilisé pour</th></tr><tr><td>JavaScript, TypeScript</td><td>les sites, côté navigateur et côté serveur</td></tr><tr><td>Python</td><td>l’analyse de données, l’intelligence artificielle, les petits scripts</td></tr><tr><td>PHP</td><td>beaucoup de sites existants, comme ceux faits avec WordPress</td></tr><tr><td>Java, Kotlin</td><td>les grosses applications d’entreprise, les applications Android</td></tr><tr><td>C#</td><td>les logiciels Windows, beaucoup de jeux vidéo (Unity)</td></tr><tr><td>Swift</td><td>les applications iPhone et Mac</td></tr><tr><td>C, C++, Rust</td><td>ce qui doit aller très vite : systèmes, moteurs de jeux, navigateurs</td></tr><tr><td>Go</td><td>les serveurs et les outils en ligne de commande</td></tr><tr><td>SQL</td><td>interroger une base de données</td></tr></table>
<h2>Compilé ou interprété</h2>
<p>Certains langages, comme C ou Rust, sont <b>compilés</b> : un outil traduit d’abord tout le programme en instructions pour le processeur. C’est très rapide à l’exécution. D’autres, comme Python, sont exécutés au fur et à mesure par un autre programme, l’<b>interpréteur</b> : on essaie plus vite, mais ils tournent souvent moins vite.</p>
<p>Le meilleur langage n’existe pas : on choisit selon le projet, et selon ce que l’équipe connaît déjà. Apprendre un deuxième langage est bien plus facile que le premier.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Croire qu’il faut tout réapprendre.</b> Les idées restent. On apprend surtout une nouvelle écriture.</li>
<li><b>Chercher « le meilleur langage ».</b> Il dépend du projet : un site, une application mobile, de l’analyse de données.</li></ul>`,
  questions: [
    { id: 'idees', q: 'Qu’est-ce qui reste vrai d’un langage à l’autre ?', choix: ['La couleur du code', 'Les mots exacts', 'Les idées : variables, conditions, boucles, fonctions'], bonne: 2, explication: 'Seule l’écriture change.' },
    { id: 'python', q: 'Quel langage est très utilisé pour l’analyse de données ?', choix: ['Python', 'CSS', 'HTML'], bonne: 0, explication: 'Il a de nombreuses bibliothèques pour cela.' },
    { id: 'choisir', q: 'Que fait un langage compilé ?', choix: ['Il s’exécute dans le navigateur', 'Il est d’abord traduit en instructions pour le processeur', 'Il n’a pas de variables'], bonne: 1, explication: 'C’est pour cela qu’il est rapide.' }
  ],
  retenir: ['Les idées de la programmation sont les mêmes partout.', 'Chaque langage a ses domaines préférés.', 'Le deuxième langage s’apprend bien plus vite que le premier.']
});
