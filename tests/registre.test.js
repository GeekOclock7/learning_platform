const test = require('node:test'), assert = require('node:assert/strict');
require('../assets/registre.js');
const { chercherSensible } = require('../outils/verifier.js');
const C = globalThis.COURS;
const notion = o => ({ titre: o.id, synonymes: [], avant: [], html: '', questions: [], ateliers: [], retenir: ['x'], ...o });
const messages = r => r.controler().map(p => p.message).join('\n');

test('un synonyme déjà pris est une erreur', () => {
  const r = C.creerRegistre();
  r.notion(notion({ id: 'nodejs', titre: 'Node.js', synonymes: ['node'] }));
  r.notion(notion({ id: 'node' }));
  assert.match(messages(r), /« node » désigne déjà/);
});
test('trouver ignore la casse et les accents', () => {
  const r = C.creerRegistre();
  r.notion(notion({ id: 'bdd', titre: 'Base de données', synonymes: ['Donnée'] }));
  assert.equal(r.trouver('BASE DE DONNEES').id, 'bdd');
  assert.equal(r.trouver('rien'), null);
});
test('utiliseDans est déduit des chapitres', () => {
  const r = C.creerRegistre();
  r.chapitre({ id: 'serveur', projet: 'pokebot', notions: ['nodejs'], html: '' });
  assert.deepEqual(r.utiliseDans('nodejs'), [{ projet: 'pokebot', chapitre: 'serveur' }]);
});
test('les défauts de contenu sont signalés', () => {
  const r = C.creerRegistre();
  r.notion(notion({ id: 'a', avant: ['absente'], retenir: ['1', '2', '3', '4'], html: '<a href="#/notion/fantome">x</a>',
    questions: [{ id: 'q', vf: true }, { id: 'q', choix: ['x'], bonne: 1, explication: 'e' }] }));
  r.notion(notion({ id: 'a' , titre: 'a' }));
  const r2 = C.creerRegistre();
  r2.notion(notion({ id: 'a', avant: ['absente'], retenir: ['1', '2', '3', '4'], html: '<a href="#/notion/fantome">x</a>',
    questions: [{ id: 'q', vf: true }, { id: 'q', choix: ['x'], bonne: 1, explication: 'e' }] }));
  assert.match(messages(r), /identifiant en double : a/);
  for (const m of [/préalable absente/, /plus de 3/, /lien cassé/, /sans explication/, /en double : q/, /hors des choix/]) assert.match(messages(r2), m);
});
test('les données sensibles sont repérées, pas les exemples', () => {
  for (const s of ['192.168.4.20', 'machine.local', '-----BEGIN PRIVATE KEY-----']) assert.equal(chercherSensible(s).length, 1, s);
  for (const s of ['192.0.2.10', 'exemple.fr', 'localhost', '127.0.0.1', 'eleve@exemple.fr']) assert.equal(chercherSensible(s).length, 0, s);
});
test('exemples concrets : texte et passage obligatoires', () => {
  const r = C.creerRegistre(), html = '<h2>Le bon passage</h2>';
  r.chapitre({ id: 'c', projet: 'p', notions: ['port', 'http'], html, exemples: { port: { texte: 't', section: 'le-bon-passage' } } });
  assert.deepEqual(r.exemples('port'), [{ projet: 'p', chapitre: 'c', texte: 't', section: 'le-bon-passage' }]);
  assert.match(messages(r), /notion sans exemple : http/); assert.doesNotMatch(messages(r), /section absente/);
  r.chapitre({ id: 'd', projet: 'p', notions: ['port'], html, exemples: { port: { texte: '', section: 'fantome' } } });
  assert.match(messages(r), /section absente : fantome/); assert.match(messages(r), /exemple sans texte/);
});
