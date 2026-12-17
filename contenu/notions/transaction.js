COURS.registre.notion({
  id: 'transaction', titre: 'Les transactions', synonymes: ['commit sql', 'rollback'],
  theme: 'donnees', niveau: 'intermédiaire', duree: '7 min', avant: ['sql-modifier'],
  resume: 'Tu sauras regrouper plusieurs changements pour qu’ils réussissent tous, ou pas du tout.',
  html: String.raw`
<p>Léa donne 20 euros à Noé. Il faut deux changements : retirer 20 à Léa, puis ajouter 20 à Noé. Si le courant se coupe entre les deux, les 20 euros ont disparu.</p>
<p>Une <b>transaction</b> regroupe les deux changements. La base promet : <b>tout, ou rien</b>.</p>
<pre>BEGIN;
UPDATE comptes SET solde = solde - 20 WHERE nom = 'Léa';
UPDATE comptes SET solde = solde + 20 WHERE nom = 'Noé';
COMMIT;</pre>
<ul><li><code>BEGIN</code> ouvre la transaction ;</li><li><code>COMMIT</code> la valide : les changements deviennent définitifs ;</li><li><code>ROLLBACK</code>, à la place, l’annule : tout redevient comme avant.</li></ul>
<div class="analogie"><p>Tu remplis un formulaire au crayon. Tant que tu n’as pas signé, tu peux le jeter. <code>COMMIT</code> est la signature, <code>ROLLBACK</code> la corbeille.</p></div>
<p>Si l’ordinateur s’arrête avant le <code>COMMIT</code>, la base annule elle-même les changements inachevés quand on la rouvre.</p>`,
  ateliers: [{ id: 'virement', type: 'sql', titre: 'Annuler à temps', consigne: '<p>Cette commande va retirer 500 euros par erreur. Garde les deux premières lignes, et remplace la dernière pour <b>annuler</b> au lieu de valider.</p>',
    indice: 'Le contraire de <code>COMMIT</code> est <code>ROLLBACK</code>. Le <code>SELECT</code> final te montre les soldes après l’annulation.',
    base: "CREATE TABLE comptes (nom TEXT, solde INTEGER); INSERT INTO comptes VALUES ('Léa',100),('Noé',50);",
    depart: "BEGIN;\nUPDATE comptes SET solde = solde - 500 WHERE nom = 'Léa';\nCOMMIT;\nSELECT * FROM comptes;", solution: "BEGIN;\nUPDATE comptes SET solde = solde - 500 WHERE nom = 'Léa';\nROLLBACK;\nSELECT * FROM comptes;",
    attendu: { resultat: [['Léa', 100], ['Noé', 50]] }, bravo: 'Le retrait n’a laissé aucune trace.' }],
  pieges: String.raw`<ul><li><b>Laisser une transaction ouverte.</b> Elle peut empêcher les autres d’écrire. On la garde courte.</li>
<li><b>Après <code>COMMIT</code>, <code>ROLLBACK</code> ne sert plus à rien.</b> Il faut une nouvelle commande, ou une sauvegarde.</li></ul>`,
  questions: [
    { id: 'coupure', q: 'Le courant se coupe au milieu d’une transaction. Que trouve-t-on au redémarrage ?', choix: ['La moitié des changements', 'L’état d’avant la transaction', 'Une base vide'], bonne: 1, explication: 'Sans <code>COMMIT</code>, les changements inachevés sont annulés.' },
    { id: 'valider', q: 'Quel mot rend les changements définitifs ?', choix: ['<code>BEGIN</code>', '<code>COMMIT</code>', '<code>ROLLBACK</code>'], bonne: 1, explication: '<code>BEGIN</code> commence, <code>ROLLBACK</code> annule.' },
    { id: 'usage', q: 'Quand une transaction est-elle utile ?', choix: ['Quand plusieurs changements vont ensemble', 'Pour lire plus vite', 'Pour trier'], bonne: 0, explication: 'Elle évite de laisser les données à moitié modifiées.' }
  ],
  retenir: ['Une transaction : tout réussit, ou rien ne change.', '<code>BEGIN</code> ouvre, <code>COMMIT</code> valide, <code>ROLLBACK</code> annule.', 'Elle protège les données en cas d’erreur ou de coupure.']
});
