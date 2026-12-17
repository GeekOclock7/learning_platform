COURS.registre.notion({
  id: 'graphique-svg', titre: 'Drawing a curve', synonymes: ['svg', 'chart', 'curve', 'scatter plot'],
  theme: 'page-web', niveau: 'intermédiaire', duree: '8 min', avant: ['page-html', 'liste'],
  resume: 'You’ll be able to turn a list of numbers into a drawing on a page.',
  html: String.raw`
<p>A list of prices is hard to read. A curve shows right away whether it goes up or down. The browser can draw with <b>SVG</b>: shapes described with tags.</p>
<pre>&lt;svg viewBox="0 0 100 60" width="300"&gt;
  &lt;polyline points="0,50 25,40 50,45 75,20 100,10"
            fill="none" stroke="blue" /&gt;
  &lt;circle cx="75" cy="20" r="2" /&gt;
&lt;/svg&gt;</pre>
<ul><li><code>viewBox</code> defines a sheet of 100 by 60 units;</li><li><code>polyline</code> connects points, written “horizontal,vertical”;</li><li><code>circle</code> draws a dot: its position and its radius.</li></ul>
<p>An enlarged photo gets blurry. An SVG stays sharp, because the browser <b>redraws</b> the shapes at every size.</p>
<h2>Watch the direction</h2>
<p>On a screen, the point <code>0,0</code> is at the <b>top</b> left. The larger the second number, the <b>lower</b> you go. So you have to flip the values.</p>
<h2>Scaling</h2>
<pre>const y = height - (price / maxPrice) * height;</pre>
<p>A price of zero lands at the bottom (<code>height</code>), and the highest price lands at the top (<code>0</code>).</p>
<div class="analogie"><p>On a map, one inch may stand for one mile. Here too, you choose how many drawing units stand for one dollar.</p></div>`,
  ateliers: [
    { id: 'points', type: 'javascript', titre: 'From prices to points', consigne: '<p>Complete <code>position</code>: it places a price on a sheet of height 100. The maximum price must be at the top (<code>0</code>), a price of zero at the bottom (<code>100</code>).</p>', indice: '<code>return 100 - (price / max) * 100;</code>', depart: 'function position(price, max) {\n  return price;\n}\n\nconst prices = [10, 20, 15, 40];\nconsole.log(prices.map(p => position(p, 40)));', solution: 'function position(price, max) {\n  return 100 - (price / max) * 100;\n}\n\nconst prices = [10, 20, 15, 40];\nconsole.log(prices.map(p => position(p, 40)));', attendu: { tests: [{ expression: 'position(40, 40)', vaut: 0, message: 'The maximum price should be at the very top, at 0.' }, { expression: 'position(0, 40)', vaut: 100, message: 'A price of zero should be at the very bottom, at 100.' }, { expression: 'position(10, 40)', vaut: 75, message: 'For 10 out of 40, the position should be 75.' }] } }
  ],
  pieges: String.raw`<ul><li><b>A misleading scale.</b> If the axis starts at 95 instead of 0, a small change looks huge. Always show the values.</li>
<li><b>Connecting missing measurements.</b> A line between two distant dates suggests you know the values in between.</li></ul>`,
  questions: [
    { id: 'agrandir', q: 'Why does an SVG stay sharp when you enlarge it?', choix: ['The browser redraws the shapes', 'It contains many pixels', 'It is always small'], bonne: 0, explication: 'It describes shapes, not pixels.' },
    { id: 'sens', q: 'In an SVG, where is a point whose second number is 0?', choix: ['At the bottom', 'At the top', 'In the middle'], bonne: 1, explication: 'The vertical axis goes down.' },
    { id: 'echelle', q: 'The height is 100, the maximum price 50. Where do you put a price of 25?', choix: ['At 25', 'At 50', 'At 75'], bonne: 1, explication: '<code>100 - (25 / 50) * 100</code> gives 50, in the middle.' }
  ],
  retenir: ['SVG describes shapes, always sharp.', 'The vertical axis goes down: you flip the values.', 'A clear scale avoids misleading the reader.']
});
