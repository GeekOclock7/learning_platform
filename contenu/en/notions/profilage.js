COURS.registre.notion({
  id: 'profilage', titre: 'Finding what slows things down', synonymes: ['profiling', 'profiler', 'performance', 'console.time'],
  theme: 'programmation', niveau: 'avancé', duree: '7 min', avant: ['fils-travail', 'depannage'],
  resume: 'You’ll be able to measure where a program spends its time, instead of guessing.',
  html: String.raw`
<p>A program is slow. Are you sure it’s the complicated calculation? Often, it’s something else: a wait, a forgotten loop. The golden rule: <b>measure before fixing</b>.</p>
<h2>Timing</h2>
<pre>console.time("calc");
doTheCalculation();
console.timeEnd("calc");   // calc: 812 ms</pre>
<p>Simple, and often enough to know which step is slow.</p>
<h2>Profiling</h2>
<p>A <b>profiler</b> notes hundreds of times per second what the program is doing. At the end, it shows where the time went, function by function. Browsers have one in their tools (F12, “Performance” tab), and so does Node.js.</p>
<div class="analogie"><p>To find out why you’re late in the morning, you note the time at each step. You discover it isn’t the shower, but looking for your keys.</p></div>
<h2>Reading a surprising result</h2>
<p>If the profile shows the program was hardly calculating anything during a slowdown, it was <b>waiting</b>: a slow disk, a network, a busy database. Then you have to look outside, not in the code.</p>
<p>Profiling costs a little power. You turn it on while searching, then turn it off.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Optimizing at random.</b> You may spend a day speeding up a part that didn’t matter.</li>
<li><b>Measuring only once.</b> A single result can mislead. Repeat the measurement.</li></ul>`,
  questions: [
    { id: 'mesurer', q: 'What do you do before optimizing?', choix: ['Measure where the time goes', 'Rewrite all the code', 'Buy a computer'], bonne: 0, explication: 'Otherwise, you may fix the wrong place.' },
    { id: 'vide', q: 'An almost empty profile during a slowdown means…', choix: ['the code calculates too much', 'the program was waiting for something', 'the profiler is broken'], bonne: 1, explication: 'Disk, network or database: the cause is outside.' },
    { id: 'permanent', q: 'You leave a profiler running all the time, just in case.', vf: false, explication: 'It costs power. You turn it on to search.' }
  ],
  retenir: ['Measure before fixing.', 'A profiler shows where the time went.', 'Little calculation during a slowdown: the program was waiting.']
});
