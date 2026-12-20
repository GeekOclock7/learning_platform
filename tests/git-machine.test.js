const test = require('node:test'), assert = require('node:assert/strict');
for (const f of ['langue', 'terminal/fichiers', 'terminal/analyse', 'terminal/git', 'terminal/machine', 'terminal/linux', 'terminal/terminal', 'terminal/correction', 'ateliers/sql', 'ateliers/page']) require('../assets/' + f + '.js');
const C = globalThis.COURS;
const faire = (o, lignes) => { const t = C.creerTerminal({ systeme: 'linux', ...o }); t.rs = lignes.map(l => t.executer(l)); return t; };
const bon = (t, attendu) => C.corrigerTerminal(t, attendu).reussi;

test('premier dépôt, .gitignore', () => {
  const t = faire({ fichiers: { 'a.txt': 'A\n', 'secret.env': 'x' } }, ['git status', 'git init', 'echo "*.env" > .gitignore', 'git add .', 'git commit -m "Début"', 'git add secret.env', 'git status']);
  assert.match(t.rs[0].erreur, /not a git repository/);
  assert.match(t.rs[5].erreur, /ignored/); assert.match(t.rs[6].sortie, /clean/);
  assert.ok(bon(t, [{ commits: 1 }, { propre: true }, { suivi: 'a.txt' }, { nonSuivi: 'secret.env' }]));
  assert.ok(t.executer('git commit -m "vide"').erreur);
  t.executer('echo B >> a.txt'); assert.match(t.executer('git diff').sortie, /\+B/);
  t.executer('git restore a.txt'); assert.equal(t.lire('a.txt'), 'A\n');
});
test('branches, fusion, conflit', () => {
  const base = { git: { commits: [{ message: 'Début', fichiers: { 'a.txt': '1\n' } }] } };
  let t = faire(base, ['git switch -c essai', 'echo 2 > b.txt', 'git add .', 'git commit -m "b"', 'git switch main']);
  assert.equal(t.existe('b.txt'), false); assert.ok(!bon(t, [{ fusionnee: 'essai' }]));
  assert.match(t.executer('git merge essai').sortie, /Fast-forward/); assert.ok(t.existe('b.txt') && bon(t, [{ fusionnee: 'essai' }]));
  t = faire(base, ['git switch -c essai', 'echo E > a.txt', 'git commit -am "E"', 'git switch main', 'echo M > a.txt', 'git commit -am "M"', 'git merge essai']);
  assert.match(t.rs[6].sortie, /CONFLICT/); assert.match(t.lire('a.txt'), /<<<<<<< HEAD\nM\n=======\nE\n>>>>>>> essai/);
  assert.ok(t.executer('git commit -m "x"').erreur);
  t.executer('echo EM > a.txt'); assert.ok(t.executer('git commit -m "x"').erreur);
  t.executer('git add a.txt'); assert.equal(t.executer('git commit -m "Fusion"').erreur, null);
  assert.ok(bon(t, [{ fusionnee: 'essai' }, { propre: true }])); assert.equal(C.historiqueGit(t).length, 4);
  t.executer('echo Z > a.txt'); assert.match(t.executer('git switch essai').erreur, /overwritten/);
});
test('en ligne et retour en arrière', () => {
  const t = faire({ git: { distant: true, commits: [{ message: 'Un', fichiers: { 'a.txt': '1\n' } }], avance: { message: 'Léa', fichiers: { 'lea.txt': 'x' } } } }, ['echo 2 > b.txt', 'git add .', 'git commit -m "Deux"', 'git push', 'git pull', 'git push']);
  assert.match(t.rs[3].erreur, /rejected/); assert.equal(t.rs[5].erreur, null); assert.ok(t.existe('lea.txt') && bon(t, [{ envoye: true }]));
  const v = faire({ git: { commits: [{ message: 'Un', fichiers: { 'a.txt': '1\n' } }, { message: 'Panne', fichiers: { 'a.txt': '2\n' } }] } }, ['git revert HEAD']);
  assert.equal(v.lire('a.txt'), '1\n'); assert.equal(C.nombreCommits(v), 3);
  v.executer('rm -rf .git'); assert.match(v.executer('git log').erreur, /not a git/);
});
test('services, disque, ssh, droits, scripts', () => {
  const machine = { services: { site: { etat: 'failed', port: 3000, reponse: 'Bienvenue', journal: ['Erreur : disque plein'], si: { disque: 90 }, panne: 'Erreur : disque plein' } }, disque: { base: 30, fichiers: { 'vieux.log': 69 } } };
  const t = faire({ machine: { distantes: { serveur: { fichiers: { 'vieux.log': 'x' }, machine } } } }, ['ssh serveur', 'curl http://localhost:3000', 'systemctl restart site', 'sudo systemctl restart site', 'df -h', 'rm vieux.log', 'sudo systemctl restart site', 'curl localhost:3000', 'exit']);
  assert.match(t.rs[1].erreur, /refused/); assert.match(t.rs[2].explication, /sudo/); assert.ok(t.rs[3].erreur); assert.match(t.rs[4].sortie, /99%/);
  assert.equal(t.rs[7].sortie, 'Bienvenue'); assert.equal(t.hote(), 'cours');
  assert.ok(bon(t, [{ sur: 'serveur', service: ['site', 'active'] }, { hote: 'cours' }])); assert.ok(!bon(t, [{ sur: 'serveur', service: ['site', 'failed'] }]));
  assert.equal(faire({ machine: { distantes: { serveur: { machine } } } }, []).sur('serveur', () => true), false);
  const s = faire({ fichiers: { 'go.sh': 'echo un\nmkdir d\n' } }, ['./go.sh', 'chmod +x go.sh', './go.sh', 'ls -l go.sh']);
  assert.match(s.rs[0].erreur, /Permission denied/); assert.equal(s.rs[2].sortie, 'un'); assert.ok(s.existe('d')); assert.match(s.rs[3].sortie, /^-rwxr-xr-x/);
  assert.ok(faire({ fichiers: { 'b.sh': 'bash b.sh\n' } }, ['bash b.sh']).rs[0].erreur);
});
test('SQL et protection des boucles', async () => {
  const SQL = await require('../assets/sqlite/sql-asm.js')();
  const a = { base: "CREATE TABLE t(nom TEXT, prix REAL); INSERT INTO t VALUES('a',1),('b',2);", attendu: { resultat: [['b']] } };
  assert.ok(C.executerSql(SQL, a, 'SELECT nom FROM t WHERE prix > 1').reussi); assert.ok(!C.executerSql(SQL, a, 'SELECT nom FROM t').reussi);
  assert.match(C.executerSql(SQL, a, 'SELECT * FROM x').explication, /table « x »/); assert.match(C.executerSql(SQL, a, 'SELEC').explication, /SELEC/);
  const e = { ...a, attendu: { etat: [{ requete: 'SELECT COUNT(*) FROM t', vaut: [[1]], message: 'm' }] } };
  const r = C.executerSql(SQL, e, "DELETE FROM t WHERE nom='a'"); assert.ok(r.reussi && r.change); assert.ok(!C.executerSql(SQL, e, '').reussi);
  assert.equal(C.protegerBoucles('<p>for (;;)</p>'), '<p>for (;;)</p>');
  const script = code => C.protegerBoucles('<script>' + code + '</script>').slice(8, -9);
  const jouer = code => { let n = 0; return new Function('__tour', script(code) + ';return typeof r === "undefined" ? null : r;')(() => { if (++n > 1000) throw new Error('sans fin'); }); };
  for (const l of ['while(true){}', 'var n=0;while(true) n++;', 'for(;;);', 'do {} while (true)', 'for (var i = 0; i >= 0; i++) {}', 'for (;true;) ;']) assert.throws(() => jouer(l), /sans fin/, l);
  assert.equal(jouer('var r=0;for(let i=0;i<4;i++)r+=i;for(const x of [1,2])r+=x;for(const f of [(a,b)=>{return a;}])r+=f(1,2);while(r<20)r++;'), 20);
});
test('points relevés à la deuxième relecture', () => {
  const base = { git: { commits: [{ message: 'Un', fichiers: { 'a.txt': '1\n2\n' } }] } };
  let t = faire(base, ['echo 3 >> a.txt', 'git commit -a -m "Deux" -m "détail"']); assert.equal(C.nombreCommits(t), 2); assert.match(t.executer('git log').sortie, /Deux\n\ndétail/);
  t.executer('echo 4 >> a.txt'); t.executer('git commit -am"Trois"'); t.executer('echo 5 >> a.txt'); t.executer('git add .'); t.executer('git commit --message=Quatre');
  assert.deepEqual(C.historiqueGit(t).map(c => c.message.split('\n')[0]), ['Quatre', 'Trois', 'Deux', 'Un']);
  // Un fichier non suivi ne bloque une fusion que s'il serait écrasé.
  t = faire(base, ['git switch -c x', 'echo b > b.txt', 'git add .', 'git commit -m b', 'git switch main', 'echo note > note.txt']);
  assert.equal(t.executer('git merge x').erreur, null); assert.ok(t.existe('note.txt') && t.existe('b.txt'));
  t = faire(base, ['git switch -c x', 'echo b > b.txt', 'git add .', 'git commit -m b', 'git switch main', 'echo moi > b.txt']);
  assert.ok(t.executer('git merge x').erreur); assert.equal(t.lire('b.txt'), 'moi\n');
  // Conflit : état affiché, puis annulation.
  t = faire(base, ['git switch -c x', 'echo X > a.txt', 'git commit -am X', 'git switch main', 'echo M > a.txt', 'git commit -am M', 'git merge x']);
  assert.match(t.executer('git status').sortie, /Unmerged paths:\n\tboth modified: {3}a.txt/); assert.doesNotMatch(t.executer('git status').sortie, /to be committed/);
  t.executer('git merge --abort'); assert.equal(t.lire('a.txt'), 'M\n'); assert.ok(bon(t, [{ propre: true }]));
  t.executer('git branch -M tronc'); assert.ok(bon(t, [{ branche: 'tronc' }]));
  // Comparaison : ordre et lignes doublées.
  t = faire(base, ['echo 2 > a.txt', 'echo 1 >> a.txt']); assert.match(t.executer('git diff').sortie, /\n[-+]/);
  // Nouvelle branche en ligne, .gitignore avec exception.
  t = faire({ git: { ...base.git, distant: true } }, ['git switch -c y', 'git push']); assert.match(t.rs[1].explication, /git push -u origin y/); assert.equal(t.executer('git push -u origin y').erreur, null);
  t = faire({ fichiers: { '.env': 'x', '.env.vieux': 'x', '.env.example': 'x', 'dist/a.js': 'x', 'src/dist.txt': 'x', '.gitignore': '.env\n.env.*\n!.env.example\n/dist\n' } }, ['git init', 'git add .', 'git commit -m a']);
  assert.ok(bon(t, [{ suivi: '.env.example' }, { suivi: 'src/dist.txt' }, { nonSuivi: '.env' }, { nonSuivi: '.env.vieux' }, { nonSuivi: 'dist/a.js' }]));
  // Vider un fichier libère le disque ; droits en lettres.
  const disque = { fichiers: { 'v.log': 'x' }, machine: { disque: { base: 30, fichiers: { 'v.log': 60 } } } };
  t = faire(disque, ['> v.log', 'df']); assert.equal(t.rs[0].erreur, null); assert.match(t.rs[1].sortie, / 30% /);
  for (const m of ['go-r', 'go=', '0600', 'u=rw,go-rwx']) { const c = faire({ fichiers: { c: 'x' } }, ['chmod ' + m + ' c']); if (m !== 'go=') assert.ok(bon(c, [{ mode: ['c', '600'] }]), m); else assert.ok(c.rs[0].erreur); }
});
test('processus : ps, top, kill', () => {
  const machine = { services: { site: { etat: 'active', port: 3000, reponse: 'ok', journal: [], relance: true, pid: 2000 }, robot: { etat: 'active', port: 4000, reponse: 'r', journal: [], pid: 2100 } }, processus: [{ pid: 4127, commande: 'bash boucle.sh', cpu: 98, tenace: true }, { pid: 4200, commande: 'node essai.js', cpu: 3 }] };
  const t = faire({ machine }, ['ps aux', 'top', 'ps aux | grep boucle', 'kill 4127', 'kill 4200', 'kill -9 4127', 'kill 2000', 'sudo kill 2000', 'sudo kill 2100', 'kill 99']);
  assert.match(t.rs[0].sortie, /4127/); assert.match(t.rs[1].sortie.split('\n')[2], /boucle/);
  assert.match(t.rs[2].sortie, /boucle/); assert.doesNotMatch(t.rs[2].sortie, /essai/);
  assert.match(t.rs[3].explication, /kill -9/);
  assert.match(t.rs[6].erreur, /not permitted/);
  assert.equal(t.machine.services.site.etat, 'active'); assert.equal(t.machine.services.robot.etat, 'inactive');
  assert.match(t.rs[9].erreur, /No such process/);
  assert.ok(bon(t, [{ processus: ['boucle', false] }, { processus: ['essai', false] }, { processus: ['node site', true] }]));
  const u = faire({ machine }, ['kill 4127']); assert.ok(!bon(u, [{ processus: ['boucle', false] }]));
});
test('kill : options et cas limites', () => {
  const t = faire({ machine: { processus: [{ pid: 4127, commande: 'bash boucle.sh', tenace: true }] } }, ['kill -l', 'kill abc', 'kill 1', 'kill -s KILL 4127', 'ps aux | grep -v bash']);
  assert.match(t.rs[0].sortie, /KILL/); assert.match(t.rs[1].erreur, /process or job IDs/);
  assert.match(t.rs[2].erreur, /not permitted/); assert.doesNotMatch(t.rs[2].explication || '', /sudo/);
  assert.ok(bon(t, [{ processus: ['boucle', false] }])); assert.doesNotMatch(t.rs[4].sortie, /bash/);
});
