COURS.registre.notion({
  id: 'fonction', titre: 'Les fonctions', synonymes: ['fonction', 'paramètre', 'return'],
  theme: 'programmation', niveau: 'débutant', duree: '10 min', avant: ['variable', 'condition'],
  resume: 'Tu sauras donner un nom à une suite d’instructions pour la réutiliser quand tu veux.',
  html: String.raw`
<p>Quand un calcul sert à plusieurs endroits, on ne le recopie pas. On lui donne un nom : c’est une <b>fonction</b>.</p>
<div class="analogie"><p>Une machine à jus a une entrée, un travail et une sortie. Tu mets des oranges, elle presse, tu récupères du jus. Avec des pommes, la même machine donne du jus de pomme.</p></div>
<pre>function prixAvecLivraison(prix) {
  return prix + 4;
}

console.log(prixAvecLivraison(20));</pre>
<ul><li><code>function prixAvecLivraison</code> fabrique la machine et lui donne un nom ;</li>
<li><code>(prix)</code> est le <b>paramètre</b>, ce qu’on met à l’entrée ;</li>
<li>entre les accolades se trouve le travail à faire ;</li>
<li><code>return</code> donne le résultat, à la sortie.</li></ul>
<p>La dernière ligne <b>appelle</b> la fonction : elle la met en marche avec 20. Le programme affiche <code>24</code>.</p>
<h2>Écrire n’est pas lancer</h2>
<p>Tant qu’on n’appelle pas la fonction, rien ne se passe. Ce sont les parenthèses qui la lancent : <code>prixAvecLivraison(20)</code>. On peut l’appeler autant de fois qu’on veut, avec des valeurs différentes.</p>
<h2>La forme avec une flèche</h2>
<p>Tu verras souvent cette écriture plus courte. Elle fait la même chose :</p>
<pre>const prixAvecLivraison = (prix) =&gt; prix + 4;</pre>
<p>Elle se lit : « pour un <code>prix</code>, donne <code>prix + 4</code> ».</p>`,
  ateliers: [{
    id: 'double', type: 'javascript', titre: 'Fabriquer une fonction',
    consigne: '<p>Complète la fonction <code>moitie</code> pour qu’elle donne la moitié du nombre reçu. En JavaScript, la division s’écrit <code>/</code>.</p>',
    indice: 'La fonction doit renvoyer le nombre divisé par 2 : <code>return nombre / 2;</code>',
    depart: 'function moitie(nombre) {\n  return nombre;\n}\n\nconsole.log(moitie(10));', solution: 'function moitie(nombre) {\n  return nombre / 2;\n}\n\nconsole.log(moitie(10));',
    attendu: { tests: [{ expression: 'moitie(10)', vaut: 5, message: 'moitie(10) devrait donner 5.' }, { expression: 'moitie(7)', vaut: 3.5, message: 'moitie(7) devrait donner 3.5 : la fonction doit marcher avec tous les nombres.' }] }, bravo: 'Elle a aussi été essayée avec 7, pour vérifier qu’elle marche partout.'
  }],
  pieges: String.raw`<ul><li><b>Oublier <code>return</code>.</b> La fonction travaille, mais ne donne rien. Le résultat vaut alors <code>undefined</code>, « non défini ».</li>
<li><b>Oublier les parenthèses.</b> <code>moitie</code> désigne la machine ; <code>moitie(10)</code> la met en marche.</li></ul>`,
  questions: [
    { id: 'appel', q: 'Avec <code>function double(n) { return n * 2; }</code>, que donne <code>double(6)</code> ? (<code>*</code> est la multiplication.)', choix: ['6', '12', '62'], bonne: 1, explication: 'La valeur 6 entre dans <code>n</code>, puis la fonction renvoie 6 × 2.' },
    { id: 'lancer', q: 'Une fonction s’exécute dès qu’elle est écrite.', vf: false, explication: 'Il faut l’appeler, avec son nom suivi de parenthèses.' },
    { id: 'return', q: 'À quoi sert <code>return</code> ?', choix: ['À recommencer la fonction', 'À donner le résultat', 'À revenir à la ligne'], bonne: 1, explication: 'C’est la sortie de la machine. La fonction s’arrête à cet endroit.' },
    { id: 'interet', q: 'Pourquoi utiliser une fonction ?', choix: ['Pour rendre le code secret', 'Pour écrire un calcul une seule fois et le réutiliser', 'Parce qu’un programme en a besoin pour démarrer'], bonne: 1, explication: 'Si le calcul change, on le corrige à un seul endroit.' }
  ],
  retenir: ['Une fonction est une suite d’instructions qui porte un nom.', 'On la lance avec des parenthèses, en lui donnant des valeurs.', '<code>return</code> donne le résultat.']
});
