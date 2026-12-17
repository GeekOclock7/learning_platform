const test = require('node:test'), assert = require('node:assert/strict');
for (const f of ['../langue', 'fichiers', 'analyse', 'git', 'machine', 'linux', 'terminal']) require('../assets/terminal/' + f + '.js');
const C = globalThis.COURS;
const nouveau = (fichiers = {}) => C.creerTerminal({ systeme: 'linux', fichiers: { 'journal.txt': 'ok\nErreur 1\n', 'mes photos/': null, ...fichiers } });

test('tube, redirection, espaces et complétion', () => {
  const t = nouveau();
  assert.equal(t.executer('cat journal.txt | grep Erreur').sortie, 'Erreur 1');
  t.executer('echo bonjour > "mes photos/note.txt"');
  assert.equal(t.lire('mes photos/note.txt'), 'bonjour\n');
  assert.equal(t.completer('cd mes').ligne, 'cd "mes photos/"');
  assert.equal(t.completer('cat "mes photos/"no').ligne, 'cat "mes photos/note.txt"');
  assert.equal(t.completer('cat mes\\ photos/no').ligne, 'cat "mes photos/note.txt"');
  assert.equal(t.completer('gre').ligne, 'grep ');
  t.executer('echo un > note.txt'); t.executer('echo deux >> note.txt');
  assert.equal(t.lire('note.txt'), 'un\ndeux\n');
  t.executer('echo trois > note.txt');
  assert.equal(t.lire('note.txt'), 'trois\n');
});
test('erreurs habituelles, expliquées en français', () => {
  const t = nouveau();
  const r = t.executer('cat absent.txt');
  assert.equal(r.erreur, 'cat: absent.txt: No such file or directory');
  assert.match(r.explication, /n’existe pas/);
  assert.match(t.executer('echo "abc').explication, /refermé/);
  assert.match(t.executer('ls -z').erreur, /pas prise en charge par le simulateur/);
  assert.match(t.executer('docker ps').erreur, /dans le simulateur/);
  assert.match(t.executer('Get-Content a').explication, /cat/);
  assert.match(t.executer('cd mes photos').explication, /guillemets/);
  for (const l of ['|', 'ls |', 'echo a >', 'ls && pwd', 'echo $HOME', 'constructor', '__proto__']) assert.ok(t.executer(l).erreur, l);
  assert.equal(t.executer('   ').erreur, null);
});
test('se déplacer', () => {
  const t = nouveau();
  assert.equal(t.invite(), 'eleve@cours:~$ ');
  t.executer('cd "mes photos"'); assert.equal(t.invite(), 'eleve@cours:~/mes photos$ ');
  t.executer('cd /'); t.executer('cd ..'); assert.equal(t.dossierCourant(), '/');
  t.executer('cd'); assert.equal(t.dossierCourant(), '/home/eleve');
});
test('supprimer sans casser le terminal', () => {
  const t = nouveau({ 'a/b/c.txt': 'x' });
  assert.ok(t.executer('rm a').erreur); assert.ok(t.existe('a'));
  t.executer('cd a/b');
  assert.match(t.executer('rm -r .').erreur, /refusing/);
  assert.match(t.executer('rm -r ..').erreur, /refusing/);
  assert.match(t.executer('rm -rf /').erreur, /dangerous/);
  assert.match(t.executer('rm -r /home/eleve/a').explication, /cd ~/);
  assert.ok(t.executer('ls').erreur);
  t.executer('cd ~'); assert.equal(t.executer('ls').erreur, null); assert.equal(t.existe('a'), false);
});
test('copier, déplacer, jokers, chercher', () => {
  const t = nouveau({ 'a.txt': 'A', 'b.txt': 'B', 'd/x.md': 'X', '.cache': '' });
  t.executer('mkdir textes'); t.executer('cp *.txt textes');
  assert.equal(t.executer('ls textes').sortie, 'a.txt  b.txt  journal.txt');
  assert.ok(t.executer('cp d e').erreur); t.executer('cp -r d e'); assert.equal(t.lire('e/x.md'), 'X');
  t.executer('mv a.txt c.txt'); assert.equal(t.lire('c.txt'), 'A'); assert.equal(t.existe('a.txt'), false);
  for (const l of ['mv d d/z', 'cp b.txt absent/', 'cp b.txt b.txt', 'mkdir z/y']) assert.ok(t.executer(l).erreur, l);
  assert.equal(t.executer('find . -name "*.md"').sortie, './d/x.md\n./e/x.md');
  assert.ok(!t.executer('ls').sortie.includes('.cache')); assert.ok(t.executer('ls -a').sortie.includes('.cache'));
  assert.equal(t.executer('ls textes | grep b').sortie, 'b.txt');
  assert.equal(t.executer('head -n 1 journal.txt').sortie, 'ok'); assert.equal(t.executer('tail -1 journal.txt').sortie, 'Erreur 1');
  t.executer('mkdir -p p/q/r'); assert.ok(t.existe('p/q/r'));
  assert.equal(nouveau().existe('textes'), false);
});
test('points relevés à la relecture', () => {
  const t = nouveau({ 'l.txt': '1\n2\n3\n4\n' });
  assert.equal(t.executer('tail -n +2 l.txt').sortie, '2\n3\n4');
  assert.equal(t.executer('echo ~').sortie, '/home/eleve');
  assert.equal(t.executer('echo "~"').sortie, '~');
  assert.match(t.executer('ls -l').sortie, /^total \d+\n/);
  assert.ok(!/^total/.test(t.executer('ls -l l.txt').sortie));
  assert.match(t.executer('cd -').erreur, /simulateur/);
  assert.match(t.executer('echo -e a').erreur, /simulateur/);
  const r = t.executer('rm -rf ~');
  assert.match(r.explication, /Recommencer/); assert.doesNotMatch(r.explication, /cd ~/);
});
