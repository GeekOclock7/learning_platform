const test = require('node:test'), assert = require('node:assert/strict');
for (const f of ['langue', 'langues/en', 'langues/en-terminal', 'registre', 'terminal/fichiers', 'terminal/analyse', 'terminal/git', 'terminal/machine', 'terminal/linux', 'terminal/powershell',
  'terminal/terminal', 'terminal/correction', 'ateliers/javascript', 'ateliers/sql']) require('../assets/' + f + '.js');
const { francais, controlerInterface } = require('../outils/verifier.js');
const C = globalThis.COURS;
const en = (fn) => { C.choisirLangue('en'); try { return fn(); } finally { C.choisirLangue('fr'); } };

test('choix de la langue : adresse, choix gardé, navigateur', () => {
  const d = C.detecterLangue;
  assert.equal(d({ navigateur: 'fr-FR' }), 'fr'); assert.equal(d({ navigateur: 'fr' }), 'fr'); assert.equal(d({ navigateur: 'FR-ca' }), 'fr');
  assert.equal(d({ navigateur: 'en-US' }), 'en'); assert.equal(d({ navigateur: 'de-DE' }), 'en'); assert.equal(d({}), 'en'); assert.equal(d(), 'en');
  assert.equal(d({ navigateur: 'fr-FR', stocke: 'en' }), 'en'); assert.equal(d({ navigateur: 'en', stocke: 'fr' }), 'fr');
  assert.equal(d({ navigateur: 'en', stocke: 'klingon' }), 'en');
  assert.equal(d({ navigateur: 'en', stocke: 'en', recherche: '?lang=fr' }), 'fr');
  assert.equal(d({ navigateur: 'fr', stocke: 'fr', recherche: '?x=1&lang=en' }), 'en');
  assert.equal(d({ navigateur: 'fr', recherche: '?lang=english' }), 'fr');
  assert.equal(C.autreLangue('fr'), 'en'); assert.equal(C.autreLangue('en'), 'fr');
  assert.equal(C.choisirLangue('xx'), 'fr');
});
test('traduction : paramètres, pluriels, repli sur le français', () => {
  assert.equal(C.T('Bonne réponse.'), 'Bonne réponse.');
  assert.equal(C.T('« {0} » n’existe pas encore.', 'a.txt'), '« a.txt » n’existe pas encore.');
  en(() => {
    assert.equal(C.T('Bonne réponse.'), 'Correct.');
    assert.equal(C.T('« {0} » n’existe pas encore.', 'a.txt'), '“a.txt” does not exist yet.');
    assert.equal(C.T('phrase inconnue du dictionnaire {0}', 'x'), 'phrase inconnue du dictionnaire x');
    assert.equal(C.TP(0, '{0} chapitre', '{0} chapitres', 0), '0 chapters'); assert.equal(C.TP(1, '{0} chapitre', '{0} chapitres', 1), '1 chapter');
  });
  assert.equal(C.TP(0, '{0} chapitre', '{0} chapitres', 0), '0 chapitre'); assert.equal(C.TP(2, '{0} chapitre', '{0} chapitres', 2), '2 chapitres');
  assert.equal(C.langue, 'fr');
});
test('le dictionnaire anglais couvre le code et ne contient pas de français', () => {
  assert.deepEqual(controlerInterface(), []);
  assert.equal(francais('Hello, this is fine.'), null);
  assert.ok(francais('Le fichier est dans le dossier')); assert.ok(francais('été ouvert')); assert.equal(francais('Pokémon cards'), null);
  assert.ok(francais('dis « bonjour »')); assert.equal(francais('Voir <span lang="fr">été</span>'), null);
});
test('terminal en anglais : invite, dossiers, erreurs et corrections', () => {
  en(() => {
    const t = C.creerTerminal({ systeme: 'linux', fichiers: { 'log.txt': 'ok\nError 1\n' } });
    assert.equal(t.invite(), 'student@course:~$ '); assert.equal(t.executer('pwd').sortie, '/home/student');
    assert.match(t.executer('ls -l').sortie, / 1 student student /);
    const r = t.executer('cat nothing.txt');
    assert.equal(r.erreur, 'cat: nothing.txt: No such file or directory'); assert.match(r.explication, /does not exist here/);
    assert.match(t.executer('docker ps').erreur, /does not exist in the simulator/);
    assert.match(t.executer('echo "abc').explication, /closed/);
    assert.match(t.executer('help').sortie, /^Simulator commands:/);
    assert.match(t.executer('cp a').erreur, /missing operand/); assert.match(t.executer('cp a').explication, /missing after cp/);
    t.executer('git init'); t.executer('git add .'); t.executer('git commit -m "First"');
    assert.match(t.executer('git log').sortie, /Author: student <student@example\.com>/);
    assert.match(t.executer('git commit -m "again"').explication, /Nothing is ready/);
    const c = C.corrigerTerminal(t, [{ existe: 'nope.txt' }, { contient: ['log.txt', 'zzz'] }, { branche: 'dev' }]);
    assert.deepEqual(c.manque, ['“nope.txt” does not exist yet.', '“log.txt” does not contain “zzz” yet.', 'You are not on the right branch.']);
    const p = C.creerTerminal({ systeme: 'powershell', fichiers: { 'Documents/a.txt': 'x' } });
    assert.equal(p.invite(), 'PS C:\\Users\\student> ');
    assert.match(p.executer('ls').sortie, /Directory: C:\\Users\\student/); assert.match(p.executer('ls').sortie, /12\/16\/2026/);
    assert.match(p.executer('cat none.txt').erreur, /Cannot find path 'C:\\Users\\student\\none\.txt' because it does not exist\./);
    assert.match(p.executer('grep a b').explication, /Select-String/);
    const m = C.creerTerminal({ systeme: 'linux', machine: { services: { site: { etat: 'inactive', port: 3000, reponse: 'ok', journal: [] } }, distantes: { server: { fichiers: {} } } } });
    assert.match(m.executer('ssh student@server').sortie, /Welcome to server/); assert.equal(m.invite(), 'student@server:~$ ');
    assert.match(m.executer('ssh nobody').erreur, /Could not resolve/);
  });
});
test('terminal en français inchangé', () => {
  const t = C.creerTerminal({ systeme: 'linux', fichiers: {} });
  assert.equal(t.invite(), 'eleve@cours:~$ '); assert.match(t.executer('cat x').explication, /n’existe pas/);
});
test('JavaScript, SQL et tri selon la langue', () => {
  en(() => {
    assert.match(C.expliquerErreurJs({ name: 'ReferenceError', message: 'price is not defined' }), /“price”/);
    assert.match(C.expliquerErreurJs({ name: 'SyntaxError', message: 'x' }), /not written correctly/);
    assert.equal(C.enTexte(function () {}), '[function]');
    assert.match(C.expliquerErreurSql('no such table: films'), /“films” does not exist/);
    const r = C.creerRegistre(); r.glossaire([{ mot: 'Zebra' }, { mot: 'apple' }, { mot: 'Banana' }]);
    assert.deepEqual(r.mots().map(m => m.mot), ['apple', 'Banana', 'Zebra']);
  });
  assert.equal(C.enTexte(function () {}), '[fonction]');
});
test('la progression est commune aux deux langues', () => {
  assert.equal(require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'assets', 'progression.js'), 'utf8').includes("'plateforme-cours-progression'"), true);
  assert.notEqual(C.CLE_LANGUE, 'plateforme-cours-progression');
});
