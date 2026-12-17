const test = require('node:test'), assert = require('node:assert/strict');
for (const f of ['langue', 'registre', 'progression', 'recherche', 'terminal/fichiers', 'terminal/analyse', 'terminal/git', 'terminal/machine', 'terminal/linux', 'terminal/powershell',
  'terminal/terminal', 'terminal/correction', 'ateliers/javascript']) require('../assets/' + f + '.js');
const C = globalThis.COURS;
const memoire = () => { const d = {}; return { getItem: k => k in d ? d[k] : null, setItem: (k, v) => { d[k] = v; }, removeItem: k => { delete d[k]; } }; };
const questions = ['a', 'b', 'c', 'd', 'e'].map(id => ({ id, choix: ['x', 'y'], bonne: 0 }));
const repondre = (p, bonnes) => questions.forEach((q, i) => p.repondre('notion/x', q.id, i < bonnes ? 0 : 1, questions));

test('seuil de 80 % et ateliers', () => {
  const s = memoire(), p = C.creerProgression(s);
  assert.equal(p.etat('notion/x', { questions }), 'vide');
  repondre(p, 3); assert.equal(p.etat('notion/x', { questions }), 'encours');
  p.recommencer('notion/x'); repondre(p, 4); assert.equal(p.etat('notion/x', { questions }), 'acquis');
  p.recommencer('notion/x'); assert.equal(p.etat('notion/x', { questions }), 'acquis');
  const contenu = { questions, ateliers: [{ id: 't' }] };
  assert.equal(p.etat('notion/x', contenu), 'encours');
  p.reussirAtelier('notion/x', 't'); assert.equal(p.etat('notion/x', contenu), 'acquis');
  assert.equal(C.creerProgression(s).etat('notion/x', contenu), 'acquis');
});
test('une question insérée ne déplace pas les réponses', () => {
  const p = C.creerProgression(memoire()); repondre(p, 4);
  assert.deepEqual(p.score('notion/x', [{ id: 'neuve', vf: true }, ...questions]), { faites: 5, bonnes: 4 });
});
test('export, import et contenus abîmés', () => {
  const p = C.creerProgression(memoire()); repondre(p, 4);
  const q = C.creerProgression(memoire()); assert.ok(q.importer(p.exporter()).ok); assert.equal(q.exporter(), p.exporter());
  for (const mauvais of ['{{', 'null', '[]', '{"version":1,"pages":[]}', '{"version":9,"pages":{}}']) assert.equal(q.importer(mauvais).ok, false, mauvais);
  assert.equal(q.exporter(), p.exporter());
  assert.ok(q.importer('{"version":1,"pages":{"z":null,"y":{"rep":5,"best":"x"}}}').ok); q.etat('y', { questions });
  const abime = memoire(); abime.setItem('plateforme-cours-progression', '{{'); assert.equal(C.creerProgression(abime).disponible, true);
  const bloque = { getItem() { throw new Error(); }, setItem() { throw new Error(); }, removeItem() {} };
  const b = C.creerProgression(bloque); assert.equal(b.disponible, false); repondre(b, 5);
  assert.equal(C.creerProgression(undefined).disponible, false);
});
test('recherche', () => {
  const r = C.creerRegistre();
  r.notion({ id: 'nodejs', titre: 'Node.js', synonymes: ['node'], resume: '', html: '<p>Un programme.</p>' });
  r.notion({ id: 'http', titre: 'HTTP', resume: 'Une requête', html: '<p>node</p>' });
  assert.equal(C.chercher(r, 'node')[0].titre, 'Node.js');
  assert.equal(C.chercher(r, 'requete')[0].titre, 'HTTP');
  assert.equal(C.chercher(r, 'n').length, 0);
});
test('correction du terminal sur le résultat', () => {
  const essai = (lignes, attendu) => {
    const t = C.creerTerminal({ systeme: 'linux', fichiers: { 'a.txt': 'salut', 'vieux.txt': '' } });
    lignes.forEach(l => t.executer(l)); return C.corrigerTerminal(t, attendu).reussi;
  };
  assert.ok(essai(['mkdir d'], [{ existe: 'd' }]) && essai(['mkdir -p d/e'], [{ existe: 'd' }]) && !essai([], [{ existe: 'd' }]));
  assert.ok(essai(['rm vieux.txt'], [{ absent: 'vieux.txt' }]) && !essai([], [{ absent: 'vieux.txt' }]));
  assert.ok(essai(['echo oui > b'], [{ contient: ['b', 'oui'] }]) && !essai(['touch b'], [{ contient: ['b', 'oui'] }]));
  assert.ok(essai(['cd /home'], [{ dossier: '/home' }]) && !essai([], [{ dossier: '/home' }]));
  assert.ok(essai(['cat a.txt'], [{ affiche: 'salut' }]) && !essai(['cat salut'], [{ affiche: 'salut' }]));
});
test('JavaScript : erreurs expliquées et comparaison', () => {
  assert.match(C.expliquerErreurJs({ name: 'ReferenceError', message: 'prix is not defined' }), /« prix »/);
  assert.match(C.expliquerErreurJs({ name: 'SyntaxError', message: 'x' }), /mal écrit/);
  assert.match(C.expliquerErreurJs({ name: 'TypeError', message: 'Assignment to constant variable.' }), /let/);
  assert.match(C.expliquerErreurJs({ name: 'TypeError', message: "invalid assignment to const 'a'" }), /let/);
  assert.match(C.expliquerErreurJs({ name: 'Bizarre', message: '' }), /erreur/);
  assert.ok(C.comparerSortie(['a  ', 'b'], 'a\nb\n')); assert.ok(!C.comparerSortie(['a'], 'b'));
});
