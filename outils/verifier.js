/* Contrôle du contenu, pour l'auteur.
 *   node outils/verifier.js                       tout : les deux langues, l'interface, le miroir FR/EN
 *   node outils/verifier.js --langue en --fichier contenu/en/notions/port.js [autre.js …]
 *                                                 seulement ces fichiers (contrôlés et joués), sans exiger les autres
 * Un fichier anglais est comparé à son équivalent français (contenu/en/X.js ↔ contenu/X.js) : mêmes identifiants,
 * mêmes bonnes réponses, mêmes drapeaux, pas de contenu coupé, pas de français oublié. */
'use strict';
const fs = require('fs'), path = require('path');
const racine = path.join(__dirname, '..');

const MOTIFS = [
  ['adresse IP', /\b(?!127\.0\.0\.1\b)(?!192\.0\.2\.)\d{1,3}(?:\.\d{1,3}){3}\b/g],
  ['nom de machine locale', /\b[\w-]+\.local\b/gi],
  ['nom privé', /geekoclock/gi],
  ['clé privée', /-----BEGIN [A-Z ]*PRIVATE KEY-----/g],
  ['jeton ou mot de passe', /\b(?:token|secret|password|api_?key)\b\s*[=:]\s*["']?[A-Za-z0-9_\-.]{12,}/gi],
  ['adresse e-mail', /\b[\w.+-]+@(?!exemple\.|example\.)[\w-]+\.[a-z]{2,}\b/gi]
];
function chercherSensible(texte) {
  return MOTIFS.flatMap(([nom, re]) => (texte.match(re) || []).map(m => nom + ' : ' + m));
}
function fichiers(dossier) {
  return fs.readdirSync(dossier, { withFileTypes: true }).flatMap(e =>
    e.isDirectory() ? fichiers(path.join(dossier, e.name)) : [path.join(dossier, e.name)]);
}

/* ---------- Le français oublié dans un texte anglais ---------- */
const MOTS_FRANCAIS = new Set(['le', 'la', 'les', 'une', 'des', 'du', 'est', 'sont', 'pas', 'dans', 'avec', 'tu', 'ton', 'tes', 'qui', 'que', 'mais', 'donc', 'nous', 'vous', 'cette', 'ces', 'très', 'aussi', 'où', 'ça', 'sur', 'votre', 'peut', 'faire', 'fichier', 'dossier', 'notion']);
const EXCEPTIONS = /Pok[ée]mon|Pok[ée]Bot|Pokémon|café|résumé|naïve|cliché|façade|<span lang="fr">[\s\S]*?<\/span>/gi;
// Renvoie la raison pour laquelle le texte ressemble à du français, ou null.
function francais(texte) {
  const s = String(texte).replace(EXCEPTIONS, ' ').replace(/<[^>]*>/g, ' ');
  if (/[«»]/.test(s)) return 'guillemets « »';
  const accent = /[àâçéèêëîïôöùûüÿœÀÂÇÉÈÊËÎÏÔÙÛÜŒ]/.exec(s);
  if (accent) return 'lettre accentuée « ' + accent[0] + ' » dans « ' + s.slice(Math.max(0, accent.index - 25), accent.index + 25).replace(/\s+/g, ' ').trim() + ' »';
  const vus = new Set((s.toLowerCase().match(/[a-zéèêàç]+/g) || []).filter(m => MOTS_FRANCAIS.has(m)));
  if (vus.size >= 2) return 'mots français : ' + [...vus].join(', ');
  return null;
}
const NOMS_DE_LANGUE = new Set(['Français', 'English']);
const IDENTIQUES = new Set(['Menu', 'Solution', 'Table {0}']);
const SANS_CONTROLE = new Set(['id', 'projet', 'theme', 'type', 'systeme', 'section', 'niveau', 'notion', 'notions', 'avant', 'chapitres', 'parcours', 'projets']);
function textes(o, chemin, sortie) {
  if (typeof o === 'string') sortie.push([chemin, o]);
  else if (Array.isArray(o)) o.forEach((x, i) => textes(x, chemin + '[' + i + ']', sortie));
  else if (o && typeof o === 'object') Object.keys(o).forEach(k => { if (!SANS_CONTROLE.has(k)) textes(o[k], chemin + '.' + k, sortie); });
  return sortie;
}

/* ---------- Le miroir : un fichier anglais ressemble à son français ---------- */
const NIVEAUX = { débutant: 'beginner', intermédiaire: 'intermediate', avancé: 'advanced' };
function compter(html, re) { return (String(html || '').match(re) || []).length; }
function longueurTexte(html) { return String(html || '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim().length; }
function memes(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
function comparerPage(ou, fr, en, pb) {
  const diff = (nom, a, b) => { if (!memes(a, b)) pb.push(ou + ' : ' + nom + ' différent (fr ' + JSON.stringify(a) + ', en ' + JSON.stringify(b) + ')'); };
  diff('id', fr.id, en.id); diff('theme', fr.theme, en.theme); diff('avant', fr.avant || [], en.avant || []); diff('notions', fr.notions || [], en.notions || []);
  diff('duree', fr.duree, en.duree); diff('projet', fr.projet, en.projet);
  if (fr.niveau !== undefined && en.niveau !== fr.niveau && en.niveau !== NIVEAUX[fr.niveau]) pb.push(ou + ' : niveau « ' + en.niveau + ' » (français : « ' + fr.niveau + ' »)');
  diff('nombre de points à retenir', (fr.retenir || []).length, (en.retenir || []).length);
  diff('exemples (notions citées)', Object.keys(fr.exemples || {}).sort(), Object.keys(en.exemples || {}).sort());
  diff('questions (identifiants)', (fr.questions || []).map(q => q.id), (en.questions || []).map(q => q.id));
  (fr.questions || []).forEach((q, i) => {
    const e = (en.questions || [])[i]; if (!e) return;
    diff('question ' + q.id + ' : bonne', q.bonne, e.bonne); diff('question ' + q.id + ' : vf', q.vf, e.vf);
    diff('question ' + q.id + ' : nombre de choix', (q.choix || []).length, (e.choix || []).length);
  });
  diff('ateliers (identifiants)', (fr.ateliers || []).map(a => a.id), (en.ateliers || []).map(a => a.id));
  (fr.ateliers || []).forEach((a, i) => {
    const e = (en.ateliers || [])[i]; if (!e) return;
    const o = ou + '/' + a.id;
    diff(o + ' : type', a.type, e.type); diff(o + ' : systeme', a.systeme, e.systeme);
    for (const d of ['sansFin', 'peutEchouer', 'schema']) diff(o + ' : ' + d, !!a[d], !!e[d]);
    for (const d of ['git', 'machine']) diff(o + ' : ' + d + ' présent', !!a[d], !!e[d]);
    if (a.type === 'terminal') diff(o + ' : nombre de conditions attendues', (a.attendu || []).length, (e.attendu || []).length);
    if (a.type === 'javascript' && a.attendu && a.attendu.tests) diff(o + ' : nombre de tests', a.attendu.tests.length, ((e.attendu || {}).tests || []).length);
    if (a.type === 'page') diff(o + ' : nombre de tests', a.attendu.tests.length, ((e.attendu || {}).tests || []).length);
    if (a.type === 'sql' && a.attendu && a.attendu.etat) diff(o + ' : nombre de vérifications', a.attendu.etat.length, ((e.attendu || {}).etat || []).length);
  });
  // Pas de contenu coupé : la structure du texte et sa longueur doivent rester proches.
  const f = String(fr.html || '') + String(fr.pieges || ''), n = String(en.html || '') + String(en.pieges || '');
  for (const [nom, re] of [['titres h2', /<h2>/g], ['blocs de code', /<pre>/g], ['tableaux', /<table>/g], ['listes', /<[uo]l>/g], ['encadrés', /class="(?:analogie|note|attention)"/g]]) diff(nom, compter(f, re), compter(n, re));
  const pf = compter(f, /<(?:p|li)[ >]/g), pn = compter(n, /<(?:p|li)[ >]/g);
  if (Math.abs(pf - pn) > Math.max(2, pf * 0.12)) pb.push(ou + ' : ' + pn + ' paragraphes et points de liste en anglais, ' + pf + ' en français (contenu coupé ou ajouté ?)');
  const lf = longueurTexte(f), ln = longueurTexte(n);
  if (lf > 200 && (ln < lf * 0.5 || ln > lf * 1.6)) pb.push(ou + ' : texte de ' + ln + ' signes en anglais pour ' + lf + ' en français');
}

/* ---------- Chargement d'une langue ---------- */
let C;
function charger(langue, liste) {
  C.registre = C.creerRegistre(); C.choisirLangue(langue);
  liste.forEach(f => { delete require.cache[f]; require(f); });
  return C.registre;
}
const dossierLangue = l => path.join(racine, 'contenu', l === 'fr' ? '' : l);
const contenuJs = l => fichiers(dossierLangue(l)).filter(f => f.endsWith('.js') && (l !== 'fr' || !path.relative(dossierLangue('fr'), f).startsWith('en' + path.sep)));
const relatif = (f, l) => path.relative(dossierLangue(l), f).split(path.sep).join('/');

/* ---------- L'interface : tout texte français du code est dans le dictionnaire ---------- */
function clesDuCode() {
  const cles = new Map(), pb = [], litteral = /('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*")/;
  const evaluer = l => { try { return new Function('return ' + l)(); } catch (e) { return null; } };
  const dossiers = fichiers(path.join(racine, 'assets')).filter(f => f.endsWith('.js') && !/[\\/](sqlite|langues)[\\/]/.test(f) && path.basename(f) !== 'registre.js');   // registre.js : messages pour l'auteur, en français
  const lignesSource = f => fs.readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, ' ')).split('\n');
  dossiers.forEach(f => {
    const src = lignesSource(f).join('\n'), nom = path.relative(racine, f);
    for (const re of [/\b(?:T|K)\(\s*('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*")/g, /\bTP\(\s*[^,]+,\s*('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*")\s*,\s*('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*")/g]) {
      let m; while ((m = re.exec(src))) for (const l of m.slice(1)) { const k = evaluer(l); if (k !== null) { if (!cles.has(k)) cles.set(k, new Set()); cles.get(k).add(nom); } }
    }
  });
  dossiers.forEach(f => {
    const nom = path.relative(racine, f);
    lignesSource(f).forEach((ligne, i) => {
      const t = ligne.trim(); if (t.startsWith('//')) return;
      const code = ligne.replace(/(^|\s)\/\/.*$/, '$1');
      const re = new RegExp(litteral.source, 'g'); let m;
      while ((m = re.exec(code))) {
        const v = evaluer(m[1]); if (typeof v !== 'string' || cles.has(v) || NOMS_DE_LANGUE.has(v)) continue;
        const r = francais(v); if (r) pb.push(nom + ':' + (i + 1) + ' : texte français hors dictionnaire (' + r + ') ' + m[1].slice(0, 60));
      }
    });
  });
  return { cles, pb };
}
function controlerInterface() {
  C = C || globalThis.COURS;
  const pb = [], { cles, pb: horsDico } = clesDuCode(), en = C.dico.en;
  horsDico.forEach(p => pb.push(p));
  cles.forEach((fichiersCles, k) => {
    if (en[k] === undefined) pb.push('dictionnaire anglais : traduction absente pour « ' + k.slice(0, 70) + ' » (' + [...fichiersCles].join(', ') + ')');
  });
  Object.keys(en).forEach(k => {
    if (!cles.has(k)) pb.push('dictionnaire anglais : clé jamais utilisée « ' + k.slice(0, 70) + ' »');
    const a = (k.match(/\{\d\}/g) || []).sort().join(), b = (en[k].match(/\{\d\}/g) || []).sort().join();
    if (a !== b) pb.push('dictionnaire anglais : paramètres différents pour « ' + k.slice(0, 70) + ' » (' + a + ' / ' + b + ')');
    const r = francais(en[k].replace(/Français/g, 'French'));
    if (r) pb.push('dictionnaire anglais : français dans la traduction de « ' + k.slice(0, 50) + ' » (' + r + ')');
    if (en[k] === k && !IDENTIQUES.has(k) && /[a-zA-Z]{4}/.test(k.replace(/\{\d\}/g, ''))) pb.push('dictionnaire anglais : traduction identique au français « ' + k.slice(0, 70) + ' »');
  });
  // Textes ajoutés par la feuille de style : chacun a sa version anglaise.
  const css = fs.readFileSync(path.join(racine, 'assets', 'style.css'), 'utf8');
  (css.match(/content:"[^"]*[A-Za-zÀ-ÿ][^"]*"/g) || []).filter(c => !/lang=en/.test(css.slice(css.indexOf(c) - 120, css.indexOf(c)))).forEach(c => {
    if (!css.includes('html[lang=en]') || !new RegExp('lang=en\\][^{]*::before\\{content:"').test(css)) pb.push('style.css : texte sans version anglaise : ' + c);
  });
  const html = fs.readFileSync(path.join(racine, 'index.html'), 'utf8');
  if (!/<html lang="fr">/.test(html)) pb.push('index.html : <html lang="fr"> attendu comme valeur de départ');
  if (!/id="btn-langue"/.test(html)) pb.push('index.html : bouton de langue absent');
  return pb;
}

/* ---------- Un contenu chargé : contrôles généraux, puis ateliers joués ---------- */
async function controlerContenu(langue, reg, SQL, pb, complet) {
  C.choisirLangue(langue);
  const prefixe = langue === 'fr' ? '' : '[' + langue + '] ';
  const probleme = (ou, m) => pb.push(prefixe + ou + ' : ' + m);
  reg.controler().forEach(p => {
    if (!complet && (p.ou === 'plan' || /préalable absente|notion absente|projet absent|chapitre absent|sans thème/.test(p.message))) return;
    if (!complet && /^lien cassé : #\/(notion|projet|glossaire)/.test(p.message)) return;   // les liens se contrôlent avec le français, plus bas
    probleme(p.ou, p.message);
  });
  let ateliers = 0; const attente = [];
  reg.notions().concat(reg.chapitres()).forEach(page => (page.ateliers || []).forEach(a => attente.push((async () => {
    ateliers++;
    const ou = page.id + '/' + a.id, p = m => probleme(ou, m);
    if (!a.consigne || !a.indice || !a.solution) p('consigne, indice ou solution manquante');
    if (a.type === 'terminal') {
      C.choisirLangue(langue);
      const t = C.creerTerminal(a);
      if (C.corrigerTerminal(t, a.attendu).reussi) p('réussi sans rien faire');
      a.solution.forEach(l => { const s = t.executer(l); if (s.erreur && !a.peutEchouer) p(l + ' -> ' + s.erreur); });
      const c = C.corrigerTerminal(t, a.attendu);
      if (!c.reussi) p('la solution échoue : ' + c.manque.join(' '));
    } else if (a.type === 'javascript') {
      const executer = async code => {
        const lignes = [];
        const console = { log: (...x) => lignes.push(x.map(v => C.enTexte(v)).join(' ')) };
        const valeurs = (a.attendu.tests || []).map(x => x.expression);
        let res = [];
        try { res = await new (Object.getPrototypeOf(async function () {}).constructor)('console', code + '\n;return [' + valeurs.map(v => '(' + v + ')').join(',') + '];')(console); }
        catch (e) { return false; }
        return a.attendu.tests ? a.attendu.tests.every((x, i) => JSON.stringify(res[i]) === JSON.stringify(x.vaut))
          : C.comparerSortie(lignes, a.attendu.sortie);
      };
      if (!await executer(a.solution)) p('la solution échoue');
      if (!a.sansFin && await executer(a.depart)) p('réussi sans rien faire');
    } else if (a.type === 'sql') {
      C.choisirLangue(langue);
      const r = C.executerSql(SQL, a, a.solution);
      if (!r.reussi) p('la solution échoue : ' + (r.erreur || r.manque.join(' ')) + ' ' + JSON.stringify(r.resultats));
      if (a.depart && C.executerSql(SQL, a, a.depart).reussi) p('réussi sans rien faire');
    } else if (a.type === 'page') {
      if (!a.attendu.tests.length) p('aucun test');   // joués dans le navigateur par outils/essai.mjs
    } else p('type inconnu ' + a.type);
  })())));
  await Promise.all(attente);
  return ateliers;
}

async function principal(argv) {
  const SQL = await require('../assets/sqlite/sql-asm.js')();
  ['langue.js', 'langues/en.js', 'langues/en-terminal.js', 'registre.js', 'terminal/fichiers.js', 'terminal/analyse.js', 'terminal/git.js', 'terminal/machine.js', 'terminal/linux.js', 'terminal/powershell.js',
    'terminal/terminal.js', 'terminal/correction.js', 'recherche.js'].forEach(f => require(path.join(racine, 'assets', f)));
  require('../assets/ateliers/javascript.js'); require('../assets/ateliers/sql.js');
  C = globalThis.COURS;

  // Options
  let langues = ['fr', 'en'], liste = null;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--langue') langues = [argv[++i]];
    else if (argv[i] === '--fichier') { liste = liste || []; while (argv[i + 1] && !argv[i + 1].startsWith('--')) liste.push(path.resolve(argv[++i])); }
    else { console.log('Option inconnue : ' + argv[i]); process.exit(2); }
  }
  const complet = !liste, pb = [];
  if (liste) {
    if (langues.length !== 1) { console.log('Avec --fichier, indique --langue fr ou --langue en.'); process.exit(2); }
    liste.forEach(f => { if (!fs.existsSync(f)) pb.push(path.relative(racine, f) + ' : fichier introuvable'); else if (path.relative(dossierLangue(langues[0]), f).startsWith('..')) pb.push(path.relative(racine, f) + ' : ce fichier n’est pas dans contenu/' + (langues[0] === 'fr' ? '' : langues[0] + '/')); });
  }
  const sensibles = f => chercherSensible(fs.readFileSync(f, 'utf8')).forEach(m => pb.push(path.relative(racine, f) + ' : ' + m));

  // Le français sert de référence, même quand on ne contrôle que de l'anglais
  const frTous = contenuJs('fr'), frReg = charger('fr', frTous);
  const enExiste = fs.existsSync(dossierLangue('en'));
  let total = 0;
  const bilan = [];

  for (const langue of langues) {
    const tous = langue === 'fr' ? frTous : (enExiste ? contenuJs('en') : []);
    const choisis = liste ? liste.filter(f => fs.existsSync(f)) : tous;
    let reg;
    if (langue === 'fr') reg = liste ? charger('fr', choisis) : frReg;
    else {
      // En contrôle partiel, le plan et le glossaire anglais, s'ils existent, servent seulement à valider les liens.
      const aide = liste ? tous.filter(f => /[\\/]en[\\/](plan|glossaire)\.js$/.test(f) && !choisis.includes(f)) : [];
      reg = charger('en', aide.concat(choisis));
    }
    total += await controlerContenu(langue, reg, SQL, pb, complet);
    choisis.forEach(f => sensibles(f));

    if (langue === 'en') {
      choisis.forEach(f => {
        const rel = relatif(f, 'en'), fr = path.join(dossierLangue('fr'), rel);
        if (!fs.existsSync(fr)) { pb.push('contenu/en/' + rel + ' : pas d’équivalent français (contenu/' + rel + ')'); return; }
        // Texte français oublié, champ par champ
        const donnees = [];
        if (/^notions\//.test(rel)) donnees.push(reg.uneNotion(path.basename(rel, '.js')));
        else if (/^projets\/[^/]+\/projet\.js$/.test(rel)) donnees.push(reg.unProjet(rel.split('/')[1]));
        else if (/^projets\//.test(rel)) donnees.push(reg.unChapitre(rel.split('/')[1], path.basename(rel, '.js')));
        else if (rel === 'glossaire.js') donnees.push({ mots: reg.mots() });
        else if (rel === 'plan.js') donnees.push(reg.plan());
        if (!donnees[0]) { pb.push('contenu/en/' + rel + ' : rien n’a été enregistré (identifiant différent du nom du fichier ?)'); return; }
        // Un nom propre ou un vrai message du projet peut rester en français : « // francais-permis: Amélie | Accès refusé » dans le fichier.
        const permis = ((fs.readFileSync(f, 'utf8').match(/francais-permis:([^\n]*)/) || [, ''])[1]).split('|').map(x => x.replace(/\*\/\s*$/, '').trim()).filter(Boolean);
        const sans = t => permis.reduce((acc, x) => acc.split(x).join(' '), t);
        textes(donnees[0], '', []).forEach(([c, t]) => { const r = francais(sans(t)); if (r) pb.push('contenu/en/' + rel + c + ' : français oublié (' + r + ')'); });
        // Miroir
        const frData = rel === 'glossaire.js' ? { mots: frReg.mots() } : rel === 'plan.js' ? frReg.plan()
          : /^notions\//.test(rel) ? frReg.uneNotion(path.basename(rel, '.js'))
            : /projet\.js$/.test(rel) ? frReg.unProjet(rel.split('/')[1]) : frReg.unChapitre(rel.split('/')[1], path.basename(rel, '.js'));
        if (!frData) { pb.push('contenu/en/' + rel + ' : le fichier français correspondant n’enregistre pas cet identifiant'); return; }
        if (rel === 'plan.js') { if (!memes(JSON.stringify(frData.themes.map(t => [t.id, t.notions])), JSON.stringify(donnees[0].themes.map(t => [t.id, t.notions]))) || !memes(frData.parcours, donnees[0].parcours) || !memes(frData.projets, donnees[0].projets)) pb.push('contenu/en/plan.js : thèmes, notions, parcours ou projets différents du français'); }
        else if (rel === 'glossaire.js') {
          const nf = frData.mots.map(m => m.notion || '').sort(), ne = donnees[0].mots.map(m => m.notion || '').sort();
          if (frData.mots.length !== ne.length) pb.push('contenu/en/glossaire.js : ' + ne.length + ' mots en anglais, ' + frData.mots.length + ' en français');
          else if (!memes(nf, ne)) pb.push('contenu/en/glossaire.js : les liens vers les notions ne correspondent pas à ceux du français');
        } else if (/projet\.js$/.test(rel)) {
          if (!memes(frData.chapitres, donnees[0].chapitres)) pb.push('contenu/en/' + rel + ' : liste de chapitres différente');
          if (!memes(frData.competences.map(k => k.notions), donnees[0].competences.map(k => k.notions))) pb.push('contenu/en/' + rel + ' : notions des compétences différentes');
        } else comparerPage('contenu/en/' + rel, frData, donnees[0], pb);
      });
      // Liens vers des notions et projets : mêmes identifiants qu'en français
      reg.notions().concat(reg.chapitres()).filter(p => !liste || liste.some(f => { const r = relatif(f, 'en'); return r === 'notions/' + p.id + '.js' || r === 'projets/' + p.projet + '/' + p.id + '.js'; })).forEach(p => {
        const textesLiens = textes(p, '', []).map(x => x[1]).join(' ');
        const re = /href="#\/([^"]*)"/g; let m;
        while ((m = re.exec(textesLiens))) {
          const s = m[1].split('/');
          if (s[0] === 'notion' && !frReg.uneNotion(s[1])) pb.push((p.projet ? p.projet + '/' : '') + p.id + ' : lien cassé #/' + m[1]);
          if (s[0] === 'projet' && (s[2] ? !frReg.unChapitre(s[1], s[2]) : !frReg.unProjet(s[1]))) pb.push((p.projet ? p.projet + '/' : '') + p.id + ' : lien cassé #/' + m[1]);
        }
      });
    }
    bilan.push(langue + ' : ' + reg.notions().length + ' notions, ' + reg.chapitres().length + ' chapitres, ' + reg.mots().length + ' mots');
  }

  if (complet) {
    pb.push(...controlerInterface());
    // Chaque fichier a son équivalent dans l'autre langue (contenu/LICENSE.md et les autres fichiers non .js sont ignorés).
    const fr = new Set(frTous.map(f => relatif(f, 'fr'))), en = new Set(enExiste ? contenuJs('en').map(f => relatif(f, 'en')) : []);
    fr.forEach(f => { if (!en.has(f)) pb.push('contenu/en/' + f + ' : fichier absent (existe en français)'); });
    en.forEach(f => { if (!fr.has(f)) pb.push('contenu/en/' + f + ' : fichier sans équivalent français'); });
    // README, docs : données privées
    ['README.md', 'README.en.md'].map(f => path.join(racine, f)).filter(f => fs.existsSync(f)).forEach(sensibles);
    // Les deux README se renvoient l'un à l'autre
    if (!fs.existsSync(path.join(racine, 'README.en.md'))) pb.push('README.en.md : absent');
  }

  pb.forEach(p => console.log('ERREUR  ' + p));
  console.log(bilan.join(' ; ') + ' ; ' + total + ' ateliers joués ; ' + pb.length + ' erreur(s).');
  process.exitCode = pb.length ? 1 : 0;
}
module.exports = { chercherSensible, francais, controlerInterface };
if (require.main === module) principal(process.argv.slice(2));
