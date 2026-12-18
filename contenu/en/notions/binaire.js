COURS.registre.notion({
  id: 'binaire', titre: 'Binary: counting with 0 and 1', synonymes: ['binary', 'bit', 'byte', 'base 2', 'kilobyte'],
  theme: 'debuter', niveau: 'débutant', duree: '8 min', avant: ['materiel'],
  resume: 'You’ll know why a computer only knows 0 and 1, and what bit, byte and MB mean.',
  html: String.raw`
<p>In a computer, each tiny memory cell is either off or on. We write that as <b>0</b> or <b>1</b>. A cell is called a <b>bit</b>. Everything else, texts, images, programs, is written with these two digits.</p>
<h2>Counting in base 2</h2>
<p>We count in base 10: when we reach 9, we move to the next column. In binary, you move to the next column as soon as you pass 1. Each column is worth twice the one to its right:</p>
<table><tr><th>128</th><th>64</th><th>32</th><th>16</th><th>8</th><th>4</th><th>2</th><th>1</th></tr><tr><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td></tr></table>
<p>So <code>00001101</code> is 8 + 4 + 1 = <b>13</b>.</p>
<div class="analogie"><p>Picture a row of switches, each with a label: 1, 2, 4, 8… To write a number, you turn on the ones that add up to it.</p></div>
<h2>The byte and its multiples</h2>
<p>Eight bits make a <b>byte</b>: from 0 to 255, so 256 values. It’s the unit of file sizes.</p>
<table><tr><th>Unit</th><th>About</th><th>Example</th></tr><tr><td>1 KB (kilobyte)</td><td>a thousand bytes</td><td>a short text</td></tr><tr><td>1 MB (megabyte)</td><td>a million</td><td>a photo</td></tr><tr><td>1 GB (gigabyte)</td><td>a billion</td><td>a movie</td></tr></table>
<p>Watch out for speeds: a “100 Mb/s” connection counts in <b>bits</b> (lowercase b). So it downloads about 12 MB per second.</p>
<h2>Numbers with a decimal point</h2>
<p>Some decimal numbers can’t be written exactly in binary, like 1/3 in base 10. That’s why <code>0.1 + 0.2</code> gives <code>0.30000000000000004</code> in JavaScript. For money, people often count in cents, with whole numbers.</p>`,
  ateliers: [
    { id: 'convertir', type: 'javascript', titre: 'Converting to binary', consigne: '<p>In JavaScript, <code>n.toString(2)</code> writes a number in binary, and <code>parseInt(text, 2)</code> does the reverse. Complete both functions.</p>', indice: '<code>return n.toString(2);</code> and <code>return parseInt(text, 2);</code>', depart: 'function toBinary(n) {\n  return "";\n}\n\nfunction fromBinary(text) {\n  return 0;\n}\n\nconsole.log(toBinary(13), fromBinary("101"));', solution: 'function toBinary(n) {\n  return n.toString(2);\n}\n\nfunction fromBinary(text) {\n  return parseInt(text, 2);\n}\n\nconsole.log(toBinary(13), fromBinary("101"));', attendu: { tests: [{ expression: 'toBinary(13)', vaut: '1101', message: '13 is written 1101 in binary.' }, { expression: 'fromBinary("101")', vaut: 5, message: '101 in binary is 5.' }, { expression: 'fromBinary("11111111")', vaut: 255, message: 'Eight 1s make 255, the largest byte.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Confusing bit and byte.</b> A byte is 8 bits. “Mb” and “MB” are not the same thing.</li>
<li><b>Comparing two decimal numbers with <code>===</code>.</b> <code>0.1 + 0.2 === 0.3</code> gives <code>false</code>. Round first, or count in whole numbers.</li></ul>`,
  questions: [
    { id: 'bit', q: 'What is a bit?', choix: ['A file', 'A cell worth 0 or 1', 'A program'], bonne: 1, explication: 'It’s the smallest unit of information.' },
    { id: 'octet', q: 'How many bits in a byte?', choix: ['2', '4', '8'], bonne: 2, explication: 'A byte goes from 0 to 255.' },
    { id: 'calcul', q: 'What is <code>101</code> in binary?', choix: ['5', '101', '3'], bonne: 0, explication: '4 + 0 + 1 = 5.' }
  ],
  retenir: ['A computer writes everything with 0s and 1s, the bits.', 'Eight bits make a byte.', 'Each binary column is worth twice the previous one.']
});
