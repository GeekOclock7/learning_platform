/* Machine simulée pour les scénarios : services, journaux, site, disque et connexion à distance.
 * machine: {
 *   services: { site: { etat:'active'|'failed'|'inactive', port:3000, reponse:'…', journal:['…'],
 *                       si:{ fichier, contient }, panne:'ligne écrite si le démarrage échoue' } },
 *   disque: { base, fichiers }, distantes: { serveur: { fichiers, machine } }, modes: { 'cle.txt': '644' },
 *   processus: [{ pid: 4127, commande: 'bash boucle.sh', cpu: 98, tenace: true }] }
 * Un service actif apparaît aussi comme processus (pid, commande, utilisateur, relance : relancé par systemd après kill). */
(function (g) {
  'use strict';
  var C = g.COURS = g.COURS || {}, T = function () { return C.T.apply(C, arguments); };

  C.preparerMachine = function (t, m) {
    t.machine = { services: {}, disque: m.disque, distantes: m.distantes || {}, modes: {}, processus: (m.processus || []).map(function (p) { return Object.assign({}, p); }) };
    Object.keys(m.services || {}).forEach(function (n) { t.machine.services[n] = Object.assign({}, m.services[n], { journal: (m.services[n].journal || []).slice() }); });
    Object.keys(m.modes || {}).forEach(function (c) { t.machine.modes[t.afficher(t.resoudre(c, t.maison))] = m.modes[c]; });
  };
  C.modeFichier = function (t, segs, dossier) { return (t.machine && t.machine.modes[t.afficher(segs)]) || (dossier ? '755' : '644'); };
  C.modeEnLettres = function (m) { return m.split('').map(function (c) { return (c & 4 ? 'r' : '-') + (c & 2 ? 'w' : '-') + (c & 1 ? 'x' : '-'); }).join(''); };

  // disque : { base: 30, fichiers: { 'journaux/ancien.log': 60 } } ; supprimer ou vider le fichier libère sa part.
  C.disqueOccupe = function (t) {
    var d = (t.machine && t.machine.disque) || { base: 40 };
    return Object.keys(d.fichiers || {}).reduce(function (s, c) { return s + (t.lire(c) ? d.fichiers[c] : 0); }, d.base);
  };
  function service(x, nom) {
    var n = String(nom || '').replace(/\.service$/, ''), s = x.t.machine && x.t.machine.services;
    if (!n) { x.erreur(T('{0} : il manque le nom du service.', x.nom), T('Écris par exemple : systemctl status site')); return null; }
    if (!s || !Object.prototype.hasOwnProperty.call(s, n)) { x.erreur('Unit ' + n + '.service could not be found.', s && Object.keys(s).length ? T('Aucun service de ce nom sur cette machine. Ici, il y a : {0}.', Object.keys(s).join(', ')) : T('Aucun service de ce nom sur cette machine.')); return null; }
    return s[n];
  }
  // Les processus visibles : le système, le terminal, les services actifs et ceux du scénario.
  C.listeProcessus = function (t) {
    var m = t.machine || {}, s = m.services || {}, moi = C.sim().user;
    var l = [{ pid: 1, utilisateur: 'root', cpu: 0, commande: '/sbin/init' }, { pid: 900, utilisateur: moi, cpu: 0, commande: '-bash' }];
    Object.keys(s).forEach(function (n, i) {
      if (s[n].etat === 'active') l.push({ pid: s[n].pid || pidLibre(1000 + i * 7), utilisateur: s[n].utilisateur || 'site', cpu: s[n].cpu || 0.5, commande: s[n].commande || 'node ' + n, service: n });
    });
    function pidLibre(p) { while ((m.processus || []).some(function (q) { return q.pid === p; })) p++; return p; }
    (m.processus || []).forEach(function (p) { l.push({ pid: p.pid, utilisateur: p.utilisateur || moi, cpu: p.cpu || 0, commande: p.commande, brut: p }); });
    return l.sort(function (a, b) { return a.pid - b.pid; });
  };
  function tableau(l) {
    return 'USER       PID  %CPU COMMAND\n' + l.map(function (p) { return p.utilisateur.padEnd(8) + String(p.pid).padStart(6) + String(p.cpu.toFixed(1)).padStart(6) + ' ' + p.commande + '\n'; }).join('');
  }
  function peutDemarrer(t, s) { return !s.si || (s.si.disque ? C.disqueOccupe(t) < s.si.disque : (t.lire(s.si.fichier) || '').split('\n').some(function (l) { return l.trim() === s.si.contient; })); }

  C.commandesMachine = {
    systemctl: function (x, a) {
      var ordre = a[0], s;
      if (['status', 'start', 'stop', 'restart', 'enable', 'disable'].indexOf(ordre) < 0) { x.erreur(T('systemctl : le simulateur connaît status, start, stop, restart, enable et disable.'), T('Écris par exemple : systemctl status site')); return ''; }
      if (!(s = service(x, a[1]))) return '';
      var n = a[1].replace(/\.service$/, '');
      if (ordre === 'status') {
        x.note({ active: T('Le service fonctionne.'), failed: T('Le service a planté. Lis son journal : journalctl -u {0}', n), inactive: T('Le service est arrêté.') }[s.etat]);
        return (s.etat === 'active' ? '●' : s.etat === 'failed' ? '×' : '○') + ' ' + n + '.service\n     Active: ' + { active: 'active (running)', failed: 'failed', inactive: 'inactive (dead)' }[s.etat] + '\n' + s.journal.slice(-3).map(function (l) { return l + '\n'; }).join('');
      }
      if (!x.admin) { x.erreur('Failed to ' + ordre + ' ' + n + '.service: Access denied', T('Cette action demande les droits d’administrateur : ajoute sudo devant.')); return ''; }
      if (ordre === 'enable') { x.note(T('Le service démarrera à chaque allumage. Il n’a pas été lancé maintenant : pour cela, utilise start.')); return 'Created symlink multi-user.target.wants/' + n + '.service\n'; }
      if (ordre === 'disable') { x.note(T('Le service ne démarrera plus tout seul. S’il fonctionne, il continue pour l’instant.')); return 'Removed multi-user.target.wants/' + n + '.service\n'; }
      if (ordre === 'stop') { s.etat = 'inactive'; s.journal.push(T('Service arrêté')); return ''; }
      if (peutDemarrer(x.t, s)) { s.etat = 'active'; s.journal.push(T('Service démarré')); }
      else { s.etat = 'failed'; s.journal.push(s.panne); x.erreur('Job for ' + n + '.service failed.', T('Le service n’a pas démarré : la cause est toujours là. Elle est écrite à la fin de son journal.')); }
      return '';
    },
    ps: function (x) {
      x.note(T('Chaque ligne est un processus. Le PID est son numéro : c’est lui qu’on donne à kill.'));
      return tableau(C.listeProcessus(x.t));
    },
    top: function (x) {
      x.note(T('Le vrai top se met à jour en direct, et q le quitte. Ici, il montre un seul instant, trié par processeur utilisé.'));
      return 'top - ' + T('processus triés par processeur utilisé') + '\n' + tableau(C.listeProcessus(x.t).sort(function (a, b) { return b.cpu - a.cpu; }));
    },
    kill: function (x, a) {
      if (a[0] === '-l') { x.note(T('Les deux signaux à connaître : 15 (TERM), la demande polie envoyée par défaut, et 9 (KILL), le coup net.')); return 'HUP INT QUIT ILL TRAP ABRT BUS FPE KILL USR1 SEGV USR2 PIPE ALRM TERM\n'; }
      var si = a.indexOf('-s'); if (si >= 0) a = a.slice(0, si).concat(['-' + String(a[si + 1] || '').replace(/^SIG/, '')], a.slice(si + 2));
      var fort = a.some(function (m) { return m === '-9' || m === '-KILL' || m === '-SIGKILL'; }), pids = a.filter(function (m) { return m[0] !== '-'; });
      if (!pids.length) { x.erreur('kill: usage: kill [-9] pid', T('Donne le numéro du processus, son PID. La commande ps le montre.')); return ''; }
      pids.forEach(function (n) {
        var pid = Number(n), p = C.listeProcessus(x.t).find(function (q) { return q.pid === pid; });
        if (!/^\d+$/.test(n)) { x.erreur('kill: ' + n + ': arguments must be process or job IDs', T('Un PID est un nombre. La commande ps les montre.')); return; }
        if (!p) { x.erreur('kill: (' + n + ') - No such process', T('Aucun processus ne porte ce numéro. Regarde la liste avec ps.')); return; }
        if (pid === 1 || pid === 900) { x.erreur('kill: (' + n + ') - Operation not permitted', T('Le simulateur refuse : arrêter ce processus fermerait le système ou ton terminal.')); return; }
        if (p.utilisateur !== C.sim().user && !x.admin) { x.erreur('kill: (' + n + ') - Operation not permitted', T('Ce processus appartient à « {0} ». Il faut les droits d’administrateur : sudo kill {1}', p.utilisateur, n)); return; }
        if (p.brut) {
          if (p.brut.tenace && !fort) { x.note(T('Le programme ne répond pas au signal poli. S’il est vraiment bloqué, coupe-le net : kill -9 {0}', n)); return; }
          x.t.machine.processus.splice(x.t.machine.processus.indexOf(p.brut), 1);
          if (fort) x.note(T('Processus coupé net : il n’a pas pu ranger ses fichiers.'));
          return;
        }
        var s = x.t.machine.services[p.service];
        if (s.relance) { s.pid = pid + 1; s.journal.push(T('Arrêté par un signal, relancé par systemd')); x.note(T('systemd l’a relancé aussitôt : son réglage Restart le demande. Pour l’arrêter vraiment : sudo systemctl stop {0}', p.service)); return; }
        s.etat = fort ? 'failed' : 'inactive'; s.journal.push(fort ? T('Arrêté net par un signal') : T('Arrêté par un signal'));
      });
      return '';
    },
    journalctl: function (x, a) {
      var i = a.indexOf('-u'), n = a.indexOf('-n');
      if (i < 0) { x.erreur(T('journalctl : précise le service avec -u.'), T('Écris par exemple : journalctl -u site -n 20')); return ''; }
      var s = service(x, a[i + 1]); if (!s) return '';
      var nb = n < 0 ? 1000 : parseInt(a[n + 1], 10);
      if (!(nb > 0)) { x.erreur('Failed to parse lines \'' + (a[n + 1] || '') + '\'', T('Après -n, il faut un nombre entier.')); return ''; }
      return C.rendreLignes(s.journal.slice(-nb));
    },
    curl: function (x, a) {
      var u = a.filter(function (m) { return m[0] !== '-'; })[0], m = /^(?:https?:\/\/)?(localhost|127\.0\.0\.1)(?::(\d+))?(?:\/.*)?$/.exec(u || '');
      if (!u) { x.erreur("curl: try 'curl --help' for more information", T('Indique l’adresse à demander : curl http://localhost:3000')); return ''; }
      if (!m) { x.erreur(T('curl : le simulateur ne sort pas sur Internet.'), T('Ici, tu peux seulement interroger cette machine : http://localhost, suivi du port.')); return ''; }
      var port = Number(m[2] || 80), l = x.t.machine ? x.t.machine.services : {};
      var s = Object.keys(l).map(function (k) { return l[k]; }).find(function (k) { return k.port === port && k.etat === 'active'; });
      if (!s) { x.erreur('curl: (7) Failed to connect to localhost port ' + port + ': Connection refused', T('Aucun programme n’écoute sur le port {0} de cette machine.', port)); return ''; }
      return s.reponse + '\n';
    },
    df: function (x) {
      var p = C.disqueOccupe(x.t);
      return 'Filesystem      Size  Used Avail Use% Mounted on\n/dev/sda1        10G  ' + (p / 10).toFixed(1) + 'G  ' + ((100 - p) / 10).toFixed(1) + 'G  ' + p + '% /\n';
    },
    chmod: function (x, a) {
      a = a.filter(function (m) { return m !== '-R'; });
      if (a.length < 2) { x.erreur('chmod: missing operand', T('Donne les droits, puis le fichier : chmod 600 cle.txt')); return ''; }
      var m = a[0], lettres = m.split(',').map(function (p) { return /^([ugoa]*)([-+=])([rwx]+)$/.exec(p); });
      if (!/^0?[0-7]{3}$/.test(m) && !lettres.every(Boolean)) { x.erreur("chmod: invalid mode: '" + m + "'", T('Donne trois chiffres de 0 à 7, comme 600, ou des lettres, comme +x ou go-r.')); return ''; }
      a.slice(1).forEach(function (n) {
        var s = x.t.resoudre(n), d = x.f.noeud(s);
        if (!d) { x.erreur("chmod: cannot access '" + n + "': No such file or directory", T('Ce nom n’existe pas à cet endroit.')); return; }
        if (!x.t.machine) C.preparerMachine(x.t, {});
        var droits = C.modeFichier(x.t, s, d.enfants).split('').map(Number);
        if (/^\d/.test(m)) droits = m.slice(-3).split('').map(Number);
        else lettres.forEach(function (l) {
          var v = (l[3].indexOf('r') >= 0 ? 4 : 0) + (l[3].indexOf('w') >= 0 ? 2 : 0) + (l[3].indexOf('x') >= 0 ? 1 : 0), qui = l[1] && l[1] !== 'a' ? l[1] : 'ugo';
          droits = droits.map(function (c, i) { return qui.indexOf('ugo'[i]) < 0 ? c : l[2] === '+' ? c | v : l[2] === '-' ? c & ~v : v; });
        });
        x.t.machine.modes[x.t.afficher(s)] = droits.join('');
      });
      return '';
    },
    ssh: function (x, a) {
      var m = /^(?:[\w-]+@)?([\w.-]+)$/.exec(a[0] || ''), d = x.t.machine && x.t.machine.distantes;
      if (!m || a.length > 1) { x.erreur('usage: ssh destination', T('Écris : ssh utilisateur@machine, par exemple ssh {0}', C.sim().user + '@' + C.sim().serveur)); return ''; }
      if (!d || !Object.prototype.hasOwnProperty.call(d, m[1])) { x.erreur('ssh: Could not resolve hostname ' + m[1] + ': Name or service not known', T('Aucune machine de ce nom n’est joignable d’ici.')); return ''; }
      x.t.connecter(m[1], d[m[1]]);
      x.note(T('Tu es maintenant sur la machine « {0} ». Tes commandes s’exécutent là-bas. Tape exit pour revenir.', m[1]));
      return T('Bienvenue sur {0}', m[1]) + '\n';
    },
    exit: function (x) {
      if (!x.t.deconnecter()) { x.note(T('Un vrai terminal se fermerait. Ici, il reste ouvert.')); return ''; }
      return 'Connection closed.\n';
    }
  };
})(globalThis);
