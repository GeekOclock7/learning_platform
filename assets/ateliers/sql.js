/* Atelier SQL : un vrai moteur SQLite (sql.js) tourne dans la page.
 * La base est recréée à chaque exécution : une erreur ne laisse jamais de trace.
 * attendu : { resultat: [[…]] } compare le dernier tableau affiché ;
 *           { etat: [{ requete, vaut: [[…]], message }] } regarde la base après la commande. */
(function (g) {
  'use strict';
  var C = g.COURS = g.COURS || {}, moteur = null, T = function () { return C.T.apply(C, arguments); };

  C.expliquerErreurSql = function (m) {
    var x;
    if ((x = /no such table: (\S+)/.exec(m))) return T('La table « {0} » n’existe pas. Regarde les noms des tables affichées au-dessus.', x[1]);
    if ((x = /no such column: (\S+)/.exec(m))) return T('La colonne « {0} » n’existe pas. Vérifie l’orthographe. Si c’est un texte, mets-le entre apostrophes : \'{0}\'.', x[1]);
    if (/incomplete input/.test(m)) return T('La commande n’est pas finie : il manque une valeur, une parenthèse ou un mot à la fin.');
    if ((x = /near "([^"]*)"/.exec(m))) return T('La commande est mal écrite, juste avant ou sur « {0} ». Cherche un mot oublié, une virgule en trop ou un mot mal orthographié.', x[1]);
    if (/unrecognized token/.test(m)) return T('Une apostrophe n’est pas refermée, ou un signe n’a rien à faire là.');
    if (/UNIQUE/.test(m)) return T('Cette valeur existe déjà, et la table interdit les doublons.');
    if (/NOT NULL/.test(m)) return T('Une colonne obligatoire est restée vide.');
    if (/values for|has \d+ columns/.test(m)) return T('Il n’y a pas autant de valeurs que de colonnes.');
    if (/cannot start a transaction|no transaction/.test(m)) return T('BEGIN ouvre une transaction, COMMIT ou ROLLBACK la ferme : il en manque un, ou il y en a un en trop.');
    return T('SQLite n’a pas pu exécuter la commande. Relis-la mot par mot.');
  };
  function tables(db) {
    var l = db.exec("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY rowid");
    return (l[0] ? l[0].values : []).map(function (v) {
      var nom = '"' + v[0].replace(/"/g, '""') + '"', cols = db.exec('SELECT name FROM pragma_table_info(\'' + v[0].replace(/'/g, "''") + '\')');
      var r = db.exec('SELECT * FROM ' + nom + ' LIMIT 20');
      return { nom: v[0], columns: cols[0].values.map(function (c) { return c[0]; }), values: r[0] ? r[0].values : [] };
    });
  }
  C.tablesSql = function (SQL, a) { var db = new SQL.Database(); db.run(a.base); var t = tables(db); db.close(); return t; };
  C.executerSql = function (SQL, a, code) {
    var db = new SQL.Database(), r = { resultats: [], erreur: null, explication: null, manque: [], reussi: false, tables: [], change: false };
    db.run(a.base);
    var plan = function () { return JSON.stringify(db.exec('SELECT type, name, sql FROM sqlite_master')); };
    var avant = JSON.stringify(tables(db)), planAvant = plan();
    try { r.resultats = db.exec(code); } catch (e) { r.erreur = e.message; r.explication = C.expliquerErreurSql(e.message); }
    r.tables = tables(db); r.change = JSON.stringify(r.tables) !== avant; r.structure = plan() !== planAvant;
    if (!r.erreur) {
      if (a.attendu.resultat) {
        var d = r.resultats[r.resultats.length - 1];
        if (!d) r.manque.push(T('Ta commande n’affiche rien : aucune ligne ne correspond, ou il manque un SELECT.'));
        else if (JSON.stringify(d.values) !== JSON.stringify(a.attendu.resultat)) r.manque.push(T('Ce n’est pas encore le tableau demandé. Compare les colonnes, les lignes et leur ordre avec la consigne.'));
      }
      (a.attendu.etat || []).forEach(function (t) {
        var v; try { v = db.exec(t.requete); } catch (e) { v = null; }
        if (!v || JSON.stringify(v[0] ? v[0].values : []) !== JSON.stringify(t.vaut)) r.manque.push(t.message);
      });
      r.reussi = !r.manque.length;
    }
    db.close();
    return r;
  };

  function charger() {
    if (!moteur) moteur = new Promise(function (ok, non) {
      var s = document.createElement('script'); s.src = 'assets/sqlite/sql-asm.js';
      s.onload = function () { g.initSqlJs().then(ok, non); }; s.onerror = non;
      document.head.appendChild(s);
    });
    return moteur;
  }
  function tableau(t) {
    var el = document.createElement('table');
    if (t.nom) { var cap = document.createElement('caption'); cap.textContent = t.values.length ? T('Table {0}', t.nom) : T('Table {0} (vide)', t.nom); el.appendChild(cap); }
    function rang(vals, type) { var tr = document.createElement('tr'); vals.forEach(function (v) { var c = document.createElement(type); c.textContent = v === null ? 'NULL' : v; tr.appendChild(c); }); el.appendChild(tr); }
    rang(t.columns, 'th'); t.values.forEach(function (v) { rang(v, 'td'); });
    return el;
  }
  function monter(el, a, surReussite) {
    el.innerHTML = '<div class="tables"><p class="mute">' + T('Chargement de la base…') + '</p></div><label class="code-zone"><span>' + T('Ta commande SQL') + '</span><textarea spellcheck="false" autocapitalize="off" autocomplete="off"></textarea></label>' +
      '<p class="barre-code"><button type="button" class="btn principal" disabled>' + T('Exécuter') + '</button> <small>' + T('ou Ctrl+Entrée. La base repart de zéro à chaque fois.') + '</small></p><div class="sortie-sql" aria-live="polite" tabindex="0"></div>';
    var zone = el.querySelector('textarea'), bouton = el.querySelector('button'), sortie = el.querySelector('.sortie-sql'), haut = el.querySelector('.tables'), SQL = null;
    zone.value = a.depart || ''; zone.rows = Math.max(3, zone.value.split('\n').length + 1);
    charger().then(function (S) {
      SQL = S; haut.textContent = ''; C.tablesSql(S, a).forEach(function (t) { haut.appendChild(tableau(t)); }); bouton.disabled = false;
    }, function () { haut.innerHTML = '<p class="err">' + T('Le moteur de base de données n’a pas pu être chargé. Vérifie que le dossier des cours est complet.') + '</p>'; });
    function dire(texte, classe) { var p = document.createElement('p'); p.className = classe; p.textContent = texte; sortie.appendChild(p); }
    function lancer() {
      if (!SQL) return;
      sortie.textContent = '';
      var r = C.executerSql(SQL, a, zone.value);
      r.resultats.forEach(function (x) { sortie.appendChild(tableau(x)); });
      if (r.change) { dire(T('La base après ta commande :'), 'mute'); r.tables.forEach(function (t) { sortie.appendChild(tableau(t)); }); }
      else if (r.structure) dire(T('La commande a fonctionné. Les lignes n’ont pas changé, mais l’organisation de la base, si.'), 'mute');
      else if (!r.erreur && !r.resultats.length) dire(T('La commande a fonctionné, mais elle n’a rien affiché ni modifié.'), 'mute');
      if (r.erreur) { dire(r.erreur, 'err'); dire(r.explication, 'expl'); }
      r.manque.forEach(function (m) { dire(m, 'expl'); });
      if (r.reussi) surReussite();
    }
    bouton.addEventListener('click', lancer);
    zone.addEventListener('keydown', function (e) { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); lancer(); } });
  }
  if (C.typeAtelier) C.typeAtelier('sql', { nature: 'reel', monter: monter });
})(globalThis);
