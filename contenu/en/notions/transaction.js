COURS.registre.notion({
  id: 'transaction', titre: 'Transactions', synonymes: ['sql commit', 'rollback'],
  theme: 'donnees', niveau: 'intermédiaire', duree: '7 min', avant: ['sql-modifier'],
  resume: 'You’ll be able to group several changes so that they either all succeed, or none does.',
  html: String.raw`
<p>Emma gives 20 dollars to Noah. That takes two changes: take 20 from Emma, then add 20 to Noah. If the power goes out between the two, the 20 dollars have vanished.</p>
<p>A <b>transaction</b> groups the two changes. The database promises: <b>all or nothing</b>.</p>
<pre>BEGIN;
UPDATE accounts SET balance = balance - 20 WHERE name = 'Emma';
UPDATE accounts SET balance = balance + 20 WHERE name = 'Noah';
COMMIT;</pre>
<ul><li><code>BEGIN</code> opens the transaction;</li><li><code>COMMIT</code> confirms it: the changes become permanent;</li><li><code>ROLLBACK</code>, instead, cancels it: everything goes back to how it was.</li></ul>
<div class="analogie"><p>You fill in a form in pencil. As long as you haven’t signed, you can throw it away. <code>COMMIT</code> is the signature, <code>ROLLBACK</code> is the wastebasket.</p></div>
<p>If the computer stops before the <code>COMMIT</code>, the database cancels the unfinished changes by itself when it’s reopened.</p>`,
  ateliers: [{ id: 'virement', type: 'sql', titre: 'Cancel in time', consigne: '<p>This command is going to take 500 dollars by mistake. Keep the first two lines, and replace the last one to <b>cancel</b> instead of confirming.</p>',
    indice: 'The opposite of <code>COMMIT</code> is <code>ROLLBACK</code>. The final <code>SELECT</code> shows you the balances after the cancellation.',
    base: "CREATE TABLE accounts (name TEXT, balance INTEGER); INSERT INTO accounts VALUES ('Emma',100),('Noah',50);",
    depart: "BEGIN;\nUPDATE accounts SET balance = balance - 500 WHERE name = 'Emma';\nCOMMIT;\nSELECT * FROM accounts;", solution: "BEGIN;\nUPDATE accounts SET balance = balance - 500 WHERE name = 'Emma';\nROLLBACK;\nSELECT * FROM accounts;",
    attendu: { resultat: [['Emma', 100], ['Noah', 50]] }, bravo: 'The withdrawal left no trace.' }],
  pieges: String.raw`<ul><li><b>Leaving a transaction open.</b> It can stop others from writing. Keep it short.</li>
<li><b>After <code>COMMIT</code>, <code>ROLLBACK</code> is no use anymore.</b> You need a new command, or a backup.</li></ul>`,
  questions: [
    { id: 'coupure', q: 'The power goes out in the middle of a transaction. What do you find on restart?', choix: ['Half of the changes', 'The state from before the transaction', 'An empty database'], bonne: 1, explication: 'Without <code>COMMIT</code>, the unfinished changes are canceled.' },
    { id: 'valider', q: 'Which word makes the changes permanent?', choix: ['<code>BEGIN</code>', '<code>COMMIT</code>', '<code>ROLLBACK</code>'], bonne: 1, explication: '<code>BEGIN</code> starts, <code>ROLLBACK</code> cancels.' },
    { id: 'usage', q: 'When is a transaction useful?', choix: ['When several changes go together', 'To read faster', 'To sort'], bonne: 0, explication: 'It avoids leaving the data half-modified.' }
  ],
  retenir: ['A transaction: everything succeeds, or nothing changes.', '<code>BEGIN</code> opens, <code>COMMIT</code> confirms, <code>ROLLBACK</code> cancels.', 'It protects the data in case of an error or an outage.']
});
