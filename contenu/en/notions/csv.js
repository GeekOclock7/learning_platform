COURS.registre.notion({
  id: 'csv', titre: 'The CSV format', synonymes: ['csv', 'spreadsheet', 'comma-separated values'],
  theme: 'donnees', niveau: 'débutant', duree: '7 min', avant: ['fichier-dossier', 'texte'],
  resume: 'You’ll be able to read and write a table in plain text, which any spreadsheet can open.',
  html: String.raw`
<p>A spreadsheet stores data in rows and columns. To exchange it between programs, the simplest format is <b>CSV</b>: text, one line per row, and a separator between the cells.</p>
<pre>name,price,quantity
Lamp,30,2
Chair,45,4</pre>
<p>The first line often gives the column names. Excel, LibreOffice or Google Sheets open this file directly.</p>
<h2>Two well-known traps</h2>
<ul><li><b>The separator.</b> In many countries, the comma is used for decimal numbers. Spreadsheets there often expect a semicolon instead.</li><li><b>A cell containing the separator.</b> You put it in quotes: <code>"Lamp, blue",30</code>. A quote inside is written twice: <code>""</code>.</li></ul>
<div class="analogie"><p>It’s a shopping list where a comma separates each item. If an item contains a comma itself, you have to put it in quotation marks so nothing gets mixed up.</p></div>
<h2>Accents</h2>
<p>If accents display badly, the file wasn’t read with the right encoding. Write in UTF-8, sometimes with a special mark at the start for some spreadsheets.</p>`,
  ateliers: [
    { id: 'exporter', type: 'javascript', titre: 'Write a CSV', consigne: '<p>Complete <code>toCsv</code>: a header line <code>name;price</code>, then one line per item, separated by <code>\\n</code>.</p>', indice: '<code>return ["name;price", ...items.map(a =&gt; a.name + ";" + a.price)].join("\\n");</code>', depart: 'function toCsv(items) {\n  return "";\n}\n\nconsole.log(toCsv([{ name: "Lamp", price: 30 }, { name: "Chair", price: 45 }]));', solution: 'function toCsv(items) {\n  return ["name;price", ...items.map(a => a.name + ";" + a.price)].join("\\n");\n}\n\nconsole.log(toCsv([{ name: "Lamp", price: 30 }, { name: "Chair", price: 45 }]));', attendu: { tests: [{ expression: 'toCsv([{ name: "Lamp", price: 30 }, { name: "Chair", price: 45 }])', vaut: 'name;price\nLamp;30\nChair;45', message: 'Expected: the header, then one line per item.' }, { expression: 'toCsv([])', vaut: 'name;price', message: 'Without items, the header remains.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Splitting each line at every comma.</b> A cell in quotes can contain some. Use a library, or handle the quotes.</li>
<li><b>Opening and saving again without thinking.</b> A spreadsheet may change “06” into “6”, or a date into a number.</li></ul>`,
  questions: [
    { id: 'tableur', q: 'What does a CSV file contain?', choix: ['Text, one line per row', 'An image', 'A program'], bonne: 0, explication: 'That’s why so many programs read it.' },
    { id: 'virgule', q: 'How do you write a cell that contains a comma?', choix: ['You delete it', 'In quotes', 'In capitals'], bonne: 1, explication: 'The separator inside no longer counts.' },
    { id: 'guillemets', q: 'Where the comma is a decimal sign, spreadsheets often expect a semicolon as the separator.', vf: true, explication: 'The comma is already used for decimal numbers.' }
  ],
  retenir: ['A CSV is a table in plain text.', 'A cell containing the separator goes in quotes.', 'Watch the separator and the encoding.']
});
