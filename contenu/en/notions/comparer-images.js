COURS.registre.notion({
  id: 'comparer-images', titre: 'Comparing two images', synonymes: ['computer vision', 'pixel', 'opencv', 'key points', 'ORB'],
  theme: 'services', niveau: 'avancé', duree: '9 min', avant: ['fils-travail', 'bibliotheque'],
  resume: 'You’ll know why comparing two photos is hard, and the idea that makes it possible.',
  html: String.raw`
<p>To a computer, an image is a table of <b>pixels</b>, small colored squares. Each color is made of three numbers: red, green, blue.</p>
<h2>First idea: compare pixel by pixel</h2>
<p>It works for two copies of the same file. But move the camera half an inch, and almost every pixel changes. To the computer, the two photos then have nothing in common.</p>
<h2>Better idea: key points</h2>
<ol><li><b>Spot</b> recognizable details in each image: a corner, a stain, a letter. These are the <b>key points</b>;</li><li><b>describe</b> each one with numbers that barely change if the image turns or grows;</li><li><b>match</b> the points that look alike;</li><li><b>check</b> that they have all moved in the same way.</li></ol>
<div class="analogie"><p>You recognize a city in two photos by its steeple, its bridge and its tower. If all three are arranged the same way, it’s the same city.</p></div>
<p>The last step is the decisive one. Two different images always have a few details that look alike by chance, but not in the same arrangement. <b>ORB</b> is a well-known method for spotting and describing these points, and <b>OpenCV</b> is a library that includes it.</p>
<h2>Choosing a threshold</h2>
<p>The result is a score, not a “yes” or a “no”. From which score do you say “it’s the same”? You try real pairs, good and bad, and choose the limit that separates them best. Mistakes will remain: a score is a <b>clue</b>, to combine with others.</p>`,
  ateliers: [
    { id: 'pixels', type: 'javascript', titre: 'See the failure yourself', consigne: '<p>Complete <code>similarity</code>: it returns the <b>percentage</b> of identical cells between two lists of the same length. Then look at the score of the same image shifted by one cell.</p>', indice: 'Count the equal cells with <code>a.filter((v, i) =&gt; v === b[i]).length</code>, divide by <code>a.length</code>, then multiply by 100.', depart: 'function similarity(a, b) {\n  return 0;\n}\n\nconst image   = [0, 1, 0, 1, 0, 1, 0, 1];\nconst shifted = [1, 0, 1, 0, 1, 0, 1, 0];\nconsole.log("Same image:", similarity(image, image));\nconsole.log("Shifted by one cell:", similarity(image, shifted));', solution: 'function similarity(a, b) {\n  return a.filter((v, i) => v === b[i]).length / a.length * 100;\n}\n\nconst image   = [0, 1, 0, 1, 0, 1, 0, 1];\nconst shifted = [1, 0, 1, 0, 1, 0, 1, 0];\nconsole.log("Same image:", similarity(image, image));\nconsole.log("Shifted by one cell:", similarity(image, shifted));', attendu: { tests: [{ expression: 'similarity([1, 2, 3, 4], [1, 2, 3, 4])', vaut: 100, message: 'Two identical lists should give 100.' }, { expression: 'similarity([1, 2, 3, 4], [1, 2, 0, 0])', vaut: 50, message: 'Two cells out of four should give 50.' }] }, bravo: 'The pattern is the same, and yet the score drops to zero. That’s why you compare details, not cells.' }
  ],
  pieges: String.raw`<ul><li><b>Setting the threshold with two examples.</b> You need many pairs, including hard cases: glare, blur, framing.</li>
<li><b>Mixing up 0 and “I don’t know”.</b> An unreadable image is not a different image.</li></ul>`,
  questions: [
    { id: 'pixel', q: 'Why does comparing pixel by pixel fail between two photos of the same object?', choix: ['The photos are too small', 'A slight change of framing alters almost every pixel', 'The colors are secret'], bonne: 1, explication: 'The object is the same, but it’s no longer in the same place.' },
    { id: 'geometrie', q: 'Why check that the points have moved in the same way?', choix: ['To rule out matches due to chance', 'To save memory', 'To color the image'], bonne: 0, explication: 'A real match is consistent as a whole.' },
    { id: 'inconnu', q: 'If an image is unreadable, answering “I don’t know” is better than “different”.', vf: true, explication: 'Otherwise, you make a decision without any evidence.' }
  ],
  retenir: ['Comparing pixels fails as soon as the framing changes.', 'You match key points, then check their arrangement.', 'A score is a clue, with a threshold chosen from real examples.']
});
