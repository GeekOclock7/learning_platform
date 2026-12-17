COURS.registre.notion({
  id: 'graphique-svg', titre: 'Dessiner une courbe', synonymes: ['svg', 'graphique', 'courbe', 'nuage de points'],
  theme: 'page-web', niveau: 'intermédiaire', duree: '8 min', avant: ['page-html', 'liste'],
  resume: 'Tu sauras transformer une liste de nombres en dessin dans une page.',
  html: String.raw`
<p>Une liste de prix se lit mal. Une courbe montre tout de suite si ça monte ou si ça descend. Le navigateur sait dessiner avec <b>SVG</b> : des formes décrites par des balises.</p>
<pre>&lt;svg viewBox="0 0 100 60" width="300"&gt;
  &lt;polyline points="0,50 25,40 50,45 75,20 100,10"
            fill="none" stroke="blue" /&gt;
  &lt;circle cx="75" cy="20" r="2" /&gt;
&lt;/svg&gt;</pre>
<ul><li><code>viewBox</code> définit une feuille de 100 sur 60 unités ;</li><li><code>polyline</code> relie des points, écrits « horizontal,vertical » ;</li><li><code>circle</code> dessine un point : sa position et son rayon.</li></ul>
<p>Une photo agrandie devient floue. Un SVG reste net, car le navigateur <b>redessine</b> les formes à chaque taille.</p>
<h2>Attention au sens</h2>
<p>Sur un écran, le point <code>0,0</code> est en <b>haut</b> à gauche. Plus le deuxième nombre est grand, plus on <b>descend</b>. Il faut donc retourner les valeurs.</p>
<h2>Mettre à l’échelle</h2>
<pre>const y = hauteur - (prix / prixMax) * hauteur;</pre>
<p>Un prix nul arrive en bas (<code>hauteur</code>), le prix le plus haut arrive en haut (<code>0</code>).</p>
<div class="analogie"><p>Sur une carte au 1/100 000, un centimètre vaut un kilomètre. Ici aussi, on choisit combien d’unités du dessin valent un euro.</p></div>`,
  ateliers: [
    { id: 'points', type: 'javascript', titre: 'Des prix aux points', consigne: '<p>Complète <code>position</code> : elle place un prix sur une feuille de hauteur 100. Le prix maximum doit être en haut (<code>0</code>), un prix nul en bas (<code>100</code>).</p>', indice: '<code>return 100 - (prix / max) * 100;</code>', depart: 'function position(prix, max) {\n  return prix;\n}\n\nconst prix = [10, 20, 15, 40];\nconsole.log(prix.map(p => position(p, 40)));', solution: 'function position(prix, max) {\n  return 100 - (prix / max) * 100;\n}\n\nconst prix = [10, 20, 15, 40];\nconsole.log(prix.map(p => position(p, 40)));', attendu: { tests: [{ expression: 'position(40, 40)', vaut: 0, message: 'Le prix maximum devrait être tout en haut, à 0.' }, { expression: 'position(0, 40)', vaut: 100, message: 'Un prix nul devrait être tout en bas, à 100.' }, { expression: 'position(10, 40)', vaut: 75, message: 'Pour 10 sur 40, la position devrait être 75.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Une échelle qui trompe.</b> Si l’axe commence à 95 au lieu de 0, une petite variation paraît énorme. Indique toujours les valeurs.</li>
<li><b>Relier des mesures absentes.</b> Un trait entre deux dates éloignées laisse croire qu’on connaît les valeurs du milieu.</li></ul>`,
  questions: [
    { id: 'agrandir', q: 'Pourquoi un SVG reste-t-il net quand on l’agrandit ?', choix: ['Le navigateur redessine les formes', 'Il contient beaucoup de pixels', 'Il est toujours petit'], bonne: 0, explication: 'Il décrit des formes, pas des pixels.' },
    { id: 'sens', q: 'Dans un SVG, où se trouve un point dont le deuxième nombre est 0 ?', choix: ['En bas', 'En haut', 'Au milieu'], bonne: 1, explication: 'L’axe vertical descend.' },
    { id: 'echelle', q: 'La hauteur est 100, le prix maximum 50. Où placer un prix de 25 ?', choix: ['À 25', 'À 50', 'À 75'], bonne: 1, explication: '<code>100 - (25 / 50) * 100</code> donne 50, au milieu.' }
  ],
  retenir: ['SVG décrit des formes, toujours nettes.', 'L’axe vertical descend : on retourne les valeurs.', 'Une échelle claire évite de tromper le lecteur.']
});
