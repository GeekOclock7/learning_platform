const test = require('node:test'), assert = require('node:assert/strict');
for (const f of ['../langue', 'fichiers', 'analyse', 'git', 'machine', 'linux', 'powershell', 'terminal']) require('../assets/terminal/' + f + '.js');
const C = globalThis.COURS;
const nouveau = () => C.creerTerminal({ systeme: 'powershell', fichiers: { 'Documents/photo.txt': 'mer', 'journal.txt': 'ok\nErreur 1\n' } });

test('casse et séparateurs', () => {
  for (const l of ['cd documents', 'cd ./Documents', 'Set-Location .\\DOCUMENTS', 'cd C:\\users\\eleve\\documents']) {
    const t = nouveau(); t.executer(l);
    assert.equal(t.invite(), 'PS C:\\Users\\eleve\\Documents> ', l);
  }
  const t = nouveau(); t.executer('cd C:\\'); t.executer('cd ..');
  assert.equal(t.dossierCourant(), 'C:\\');
  assert.equal(nouveau().completer('cd doc').ligne, 'cd Documents\\');
});
test('lire et chercher', () => {
  const t = nouveau();
  assert.equal(t.executer('GET-CONTENT journal.txt -Tail 1').sortie, 'Erreur 1');
  assert.equal(t.executer('cat journal.txt | Select-String erreur').sortie, 'Erreur 1');
  assert.equal(t.executer('Select-String erreur journal.txt').sortie, 'journal.txt:2:Erreur 1');
  assert.equal(t.executer('Select-String -Path journal.txt -Pattern erreur').sortie, 'journal.txt:2:Erreur 1');
  // Comme en vrai, ls transmet des fichiers : la recherche porte sur leur contenu.
  assert.equal(t.executer('ls | Select-String erreur').sortie, 'journal.txt:2:Erreur 1');
  assert.match(t.executer('grep a b').explication, /Select-String/);
  assert.match(t.executer('cat absent.txt').erreur, /n’existe pas/);
});
test('créer, copier, déplacer, supprimer', () => {
  const t = nouveau();
  t.executer('New-Item note.txt -ItemType File'); assert.equal(t.lire('note.txt'), '');
  t.executer('mkdir a\\b'); assert.ok(t.existe('a/b'));
  t.executer('cp *.txt a'); assert.ok(t.existe('a/journal.txt'));
  t.executer('mv note.txt fin.txt'); assert.ok(t.existe('fin.txt') && !t.existe('note.txt'));
  assert.ok(t.executer('rm a').erreur); t.executer('rm a -Recurse'); assert.equal(t.existe('a'), false);
  t.executer('cd Documents'); assert.ok(t.executer('rm C:\\Users\\eleve -Recurse').erreur);
  t.executer('echo salut > ..\\s.txt'); assert.equal(t.lire('s.txt'), 'salut\n');
});
test('mv -Force remplace un fichier', () => {
  const t = nouveau(); t.executer('echo neuf > n.txt');
  assert.ok(t.executer('mv n.txt journal.txt').erreur);
  t.executer('mv n.txt journal.txt -Force'); assert.equal(t.lire('journal.txt'), 'neuf\n');
});
