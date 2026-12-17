COURS.registre.notion({
  id: 'dispersion', titre: 'Peut-on se fier à ces chiffres ?', synonymes: ['dispersion', 'écart', 'tendance', 'pourcentage', 'MAD', 'écart interquartile'],
  theme: 'donnees', niveau: 'intermédiaire', duree: '9 min', avant: ['mediane'],
  resume: 'Tu sauras dire si un résultat est solide, écarter un chiffre douteux et calculer une évolution.',
  html: String.raw`
<p>Deux objets ont le même prix médian, 20 euros. Le premier s’est vendu 19, 20 et 21. Le second 5, 20 et 60. Le même chiffre n’a pas la même valeur : pour le second, tu ne peux presque rien prédire.</p>
<h2>Mesurer l’écart habituel</h2>
<p>La <b>dispersion</b> dit si les valeurs sont resserrées ou éparpillées. Une façon simple :</p>
<ol><li>calcule la médiane ;</li><li>note la distance de chaque valeur à cette médiane ;</li><li>prends la médiane de ces distances.</li></ol>
<p>Pour 10, 11, 12, 12 et 30, la médiane est 12. Les distances sont 2, 1, 0, 0 et 18, et leur médiane est <b>1</b>. D’habitude, les prix s’écartent donc d’environ 1 euro. Cette mesure s’appelle le <b>MAD</b>. Le 30, à 18 euros, saute aux yeux.</p>
<div class="analogie"><p>Dans un groupe d’amis qui arrivent toujours à une ou deux minutes près, un retard d’une heure est étrange. Dans un groupe toujours en retard, il ne l’est pas.</p></div>
<h2>Écarter avec prudence</h2>
<p>On retire une valeur si elle s’écarte <b>beaucoup plus</b> que les autres, et seulement si on a assez de valeurs. Avec trois chiffres, impossible de savoir lequel est le mauvais. Il faut aussi dire combien on en a retiré.</p>
<h2>Calculer une évolution</h2>
<pre>const evolution = (nouveau - ancien) / ancien * 100;</pre>
<p>De 20 à 25 euros : <code>(25 - 20) / 20 * 100</code>, soit <b>+25 %</b>. De 25 à 20 : <b>−20 %</b>. Le même écart ne donne pas le même pourcentage, car le point de départ change.</p>
<h2>Annoncer sa confiance</h2>
<p>Un bon résultat dit trois choses : le chiffre, <b>combien</b> de valeurs l’ont donné, et si elles sont resserrées.</p>`,
  ateliers: [
    { id: 'evolution', type: 'javascript', titre: 'Calculer une évolution', consigne: '<p>Complète <code>evolution</code>. Elle doit aussi renvoyer <code>null</code> si l’ancien prix vaut 0, car le calcul est alors impossible.</p>', indice: '<code>if (ancien === 0) { return null; }</code> puis <code>return (nouveau - ancien) / ancien * 100;</code>', depart: 'function evolution(ancien, nouveau) {\n  return nouveau - ancien;\n}\n\nconsole.log(evolution(20, 25));', solution: 'function evolution(ancien, nouveau) {\n  if (ancien === 0) { return null; }\n  return (nouveau - ancien) / ancien * 100;\n}\n\nconsole.log(evolution(20, 25));', attendu: { tests: [{ expression: 'evolution(20, 25)', vaut: 25, message: 'De 20 à 25, l’évolution est de 25 %.' }, { expression: 'evolution(25, 20)', vaut: -20, message: 'De 25 à 20, l’évolution est de −20 %.' }, { expression: 'evolution(0, 10)', vaut: null, message: 'Si l’ancien prix vaut 0, renvoie null.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Retirer un chiffre parce qu’il dérange.</b> Fixe la règle avant de regarder, puis applique-la à tous.</li>
<li><b>Parler d’une hausse avec deux valeurs.</b> Une seule vente étrange suffit à créer une fausse tendance.</li></ul>`,
  questions: [
    { id: 'resserre', q: 'Quelles ventes donnent le prix le plus sûr ?', choix: ['18, 19, 20, 21, 22', '2, 10, 20, 45, 90', '20'], bonne: 0, explication: 'Elles sont nombreuses et resserrées.' },
    { id: 'ecarter', q: 'Tu as trois prix : 10, 12 et 40. Que faire du 40 ?', choix: ['Le retirer, il est faux', 'Le multiplier', 'Le garder et prévenir que le résultat est fragile'], bonne: 2, explication: 'Trois valeurs ne suffisent pas pour juger.' },
    { id: 'hausse', q: 'Un prix passe de 50 à 60. Son évolution est…', choix: ['+10 %', '+20 %', '+60 %'], bonne: 1, explication: '10 de plus, sur un départ de 50.' }
  ],
  retenir: ['La dispersion dit si les valeurs sont resserrées.', 'On écarte une valeur avec une règle, et on le dit.', 'Un pourcentage se calcule à partir du point de départ.']
});
