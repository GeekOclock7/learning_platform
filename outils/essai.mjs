/* Essai complet du site, pour l'auteur : node outils/essai.mjs
 * Copie le site dans un dossier au nom difficile, l'ouvre en file:// dans Edge (ou Chrome) et Firefox, dans les deux langues,
 * puis joue chaque exercice avec sa solution et répond à chaque question. Essaie aussi le bouton de langue :
 * même page gardée, progression conservée, choix retenu après rechargement, bouton utilisable sans stockage et à 375 px.
 * Captures dans .essai/ (dossier à supprimer ensuite). */
import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const racine = path.join(import.meta.dirname, '..'), tmp = path.join(racine, '.essai'), site = path.join(tmp, 'Cours téléchargés é');
const dort = ms => new Promise(r => setTimeout(r, ms));
// Profils neufs à chaque fois : d'anciennes réponses rendraient les boutons inactifs.
['Cours téléchargés é', 'profil', 'profil-firefox'].forEach(d => fs.rmSync(path.join(tmp, d), { recursive: true, force: true }));
execFileSync('git', ['ls-files', '-co', '--exclude-standard', '-z'], { cwd: racine, encoding: 'utf8' }).split('\0').filter(Boolean)
  .filter(f => fs.existsSync(path.join(racine, f))).forEach(f => fs.cpSync(path.join(racine, f), path.join(site, f)));
const adresse = pathToFileURL(path.join(site, 'index.html')).href;

const edgeCore = 'C:/Program Files (x86)/Microsoft/EdgeCore';
const chromium = [...['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/chromium', '/usr/bin/google-chrome'],
  ...(fs.existsSync(edgeCore) ? fs.readdirSync(edgeCore).map(v => edgeCore + '/' + v + '/msedge.exe').reverse() : [])].find(f => fs.existsSync(f));
const firefox = ['C:/Program Files/Mozilla Firefox/firefox.exe', '/usr/bin/firefox'].find(f => fs.existsSync(f));

// Exécuté dans la page. « large » vérifie qu'aucune page ne déborde à la largeur actuelle.
const tour = `
  const R = COURS.registre, pb = [], at = ms => new Promise(r => setTimeout(r, ms)); let joues = 0, questions = 0;
  const jusqua = async f => { for (let i = 0; i < 120 && !f(); i++) await at(50); return f(); };
  const texte = (el, s) => (el.querySelector(s) || {}).textContent || '';
  const langue = document.documentElement.lang, arret = /ne s’arrête pas|never stops/;
  if (!R.notions().length) pb.push('aucune notion chargée');
  for (const [id, p] of R.notions().map(n => ['notion/' + n.id, n]).concat(R.chapitres().map(c => ['projet/' + c.projet + '/' + c.id, c]))) {
    location.hash = '#/' + id; await at(90);
    const els = [...document.querySelectorAll('.atelier')];
    if (els.length !== p.ateliers.length) pb.push(id + ' : ateliers absents');
    for (let i = 0; i < els.length; i++) {
      const a = p.ateliers[i], el = els[i], reussi = () => /^(Réussi|Done)\\./.test(texte(el, '.reussite')), ou = id + '/' + a.id; joues++;
      if (a.type === 'terminal') for (const l of a.solution) { el.querySelector('input').value = l; el.querySelector('form').requestSubmit(); }
      else {
        if (a.type === 'sql') await jusqua(() => !el.querySelector('.principal').disabled);
        if (a.type === 'page') { el.querySelector('.principal').click(); await jusqua(() => texte(el, '.retours')); if (reussi()) pb.push(ou + ' : réussi sans rien faire'); }
        el.querySelector('textarea').value = a.solution; el.querySelector('.principal').click();
      }
      if (!await jusqua(reussi)) pb.push(ou + ' : ' + texte(el, '.retours') + texte(el, '.sortie') + texte(el, '.sortie-sql'));
    }
    p.questions.forEach((q, k) => { questions++; document.querySelector('.question[data-q="' + k + '"] .opt[data-i="' + (q.vf === undefined ? q.bonne : q.vf ? 0 : 1) + '"]').click(); });
    if (COURS.creerProgression(localStorage).etat(id, p) !== 'acquis') pb.push(id + ' : non acquis');
    if (document.documentElement.scrollWidth > innerWidth) pb.push(id + ' : déborde');
    for (const x of R.exemples(p.id)) { location.hash = '#/projet/' + x.projet + '/' + x.chapitre + '/' + x.section + '/' + p.id; await at(40); if (!document.querySelector('.retour')) pb.push(id + ' : exemple introuvable ' + x.section); }
  }
  const b = await COURS.executerJs('while(true){}', null); if (!arret.test(b.explication)) pb.push('boucle infinie');
  if (!(await COURS.executerJs('localStorage.clear()', null)).erreur) pb.push('isolation');
  const tard = await COURS.executerJs('setTimeout(() => console.log("tard"), 200); Promise.resolve(1).then(console.log)', null); if (tard.lignes.join() !== '1,tard') pb.push('affichage différé : ' + tard.lignes);
  location.hash = '#/notion/evenement'; await at(120);
  const z = document.querySelector('.atelier'); z.querySelector('textarea').value = '<script>let n = 0; while (true) n++;</scr' + 'ipt>'; z.querySelector('.principal').click();
  if (!await jusqua(() => arret.test(texte(z, '.retours')))) pb.push('boucle sans accolades dans une page : ' + texte(z, '.retours'));
  // Le texte visible ne doit pas mélanger les langues : un mot français dans la page anglaise, ou l'inverse
  const mots = langue === 'en' ? /\\b(Notions|Projets|Accueil|Glossaire|Vérifie-toi|Recommencer|Indice)\\b/ : /\\b(Concepts|Projects|Home|Glossary|Check yourself|Start over|Hint)\\b/;
  for (const h of ['', 'notions', 'projets', 'glossaire', 'progression', 'notion/terminal', 'projet/pokebot', 'projet/pokebot/base']) {
    location.hash = '#/' + h; await at(80);
    const t = document.querySelector('.topbar').innerText + ' ' + document.querySelector('#sommaire').innerText;
    if (mots.test(t)) pb.push('langue mélangée dans #/' + h + ' : ' + mots.exec(t)[0]);
    if (document.documentElement.lang !== langue) pb.push('attribut lang');
  }
  return JSON.stringify({ langue, joues, questions, pb });`;
const largeur = `const pb = [], at = ms => new Promise(r => setTimeout(r, ms)), R = COURS.registre;
  for (const p of ['', 'notions', 'projets', 'glossaire', 'progression'].concat(R.notions().map(n => 'notion/' + n.id), R.chapitres().map(c => 'projet/' + c.projet + '/' + c.id))) { location.hash = '#/' + p; await at(40); if (document.documentElement.scrollWidth > innerWidth || /not found|introuvable/i.test(document.title)) pb.push(p); }
  const b = document.querySelector('#btn-langue').getBoundingClientRect(), t = document.querySelector('#btn-theme').getBoundingClientRect();
  if (!(b.width > 20 && b.left >= 0 && b.right <= innerWidth && b.right <= innerWidth - 0 && b.left >= t.right - 1)) pb.push('bouton de langue mal placé : ' + JSON.stringify([b.left, b.right, t.right, innerWidth]));
  return JSON.stringify({ largeur: innerWidth, langue: document.documentElement.lang, bouton: document.querySelector('#btn-langue').innerText, pb });`;

// Le bouton de langue, depuis une page neuve : « go » charge une adresse et attend que le contenu soit là.
const bouton = `const pb = [], at = ms => new Promise(r => setTimeout(r, ms)); const log = [];
  const ls = k => { try { return localStorage.getItem(k); } catch (e) { return 'refusé'; } };
  const info = () => ({ search: location.search, hash: location.hash, lang: document.documentElement.lang, h1: (document.querySelector('h1') || {}).textContent, stocke: ls('plateforme-cours-langue'), prog: ls('plateforme-cours-progression') });
  return JSON.stringify(info());`;

async function canal(url) {
  let ws; for (let i = 0; i < 80 && !ws; i++) { await dort(250); const u = await url().catch(() => null); if (u) ws = await new Promise(r => { const w = new WebSocket(u); w.onopen = () => r(w); w.onerror = () => r(null); }); }
  if (!ws) throw new Error('navigateur injoignable');
  let n = 0; const att = {}, evenements = [];
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) att[m.id](m); else evenements.push(m); };
  return { evenements, cmd: (method, params = {}) => new Promise((r, x) => { att[++n] = m => m.error ? x(new Error(m.message || m.error.message)) : r(m.result); ws.send(JSON.stringify({ id: n, method, params })); }) };
}
let rates = 0;
const dire = (nom, r) => { const o = typeof r === 'string' ? JSON.parse(r) : r; if (o.pb && o.pb.length) rates++; console.log(nom, JSON.stringify(o, null, o.pb && o.pb.length ? 1 : 0)); };
const attendre = async (js, test) => { for (let i = 0; i < 60; i++) { try { const v = JSON.parse(await js('return JSON.stringify((' + test + ')())')); if (v) return true; } catch (e) { /* page en cours de chargement */ } await dort(250); } return false; };
const pret = 'function(){return !!document.querySelector("h1") && !!window.COURS && COURS.registre.notions().length > 0}';

// Les mêmes scénarios pour tous les navigateurs : « b » sait aller à une adresse et exécuter du JavaScript dans la page.
async function jouer(nom, b) {
  const go = async url => { await b.aller(url); if (!await attendre(b.js, pret)) throw new Error('page non chargée : ' + url); };
  const etat = async () => JSON.parse(await b.js(bouton));
  for (const lg of ['fr', 'en']) {
    await go(adresse + '?lang=' + lg + '#/'); await b.js('localStorage.clear()'); await go(adresse + '?lang=' + lg + '&neuf=' + lg + '#/');
    dire(nom + ', tout jouer en ' + lg + ' :', await b.js(tour));
  }
  // Le bouton : même page, progression gardée, choix retenu
  const pb = [], attendu = (cond, msg) => { if (!cond) pb.push(msg); };
  await go(adresse + '?lang=fr#/notion/terminal'); await b.js('localStorage.clear()'); await go(adresse + '?lang=fr&b=1#/notion/terminal');
  await b.js('document.querySelector(".question[data-q=\\"0\\"] .opt").click()');
  const avant = await etat();
  attendu(avant.lang === 'fr' && avant.h1 === 'Le terminal', 'départ en français : ' + JSON.stringify(avant));
  attendu(avant.prog && avant.prog.includes('terminal'), 'progression non enregistrée');
  await b.js('document.querySelector("#btn-langue").click()');
  attendu(await attendre(b.js, 'function(){return document.documentElement.lang==="en" && !!document.querySelector("h1") && !!window.COURS && COURS.registre.notions().length>0}'), 'le bouton n’a pas changé la langue');
  let e = await etat();
  attendu(e.search === '?lang=en' && e.hash === '#/notion/terminal' && e.h1 === 'The terminal', 'même page attendue en anglais : ' + JSON.stringify(e));
  attendu(e.prog === avant.prog, 'progression changée par le changement de langue'); attendu(e.stocke === 'en', 'choix non gardé');
  attendu(await b.js('return document.querySelector(".question[data-q=\\"0\\"] .correction") ? "oui" : "non"') === 'oui', 'la réponse déjà donnée a disparu en anglais');
  attendu(await b.js('return document.querySelector("#btn-langue").innerText') === 'Français', 'le bouton devrait nommer « Français »');
  // Rechargement sans paramètre : le choix gardé s'applique
  await go(adresse + '#/notion/terminal');
  e = await etat(); attendu(e.lang === 'en' && e.h1 === 'The terminal', 'choix perdu après rechargement : ' + JSON.stringify(e));
  // Retour au français
  await b.js('document.querySelector("#btn-langue").click()');
  attendu(await attendre(b.js, 'function(){return document.documentElement.lang==="fr" && !!document.querySelector("h1") && !!window.COURS && COURS.registre.notions().length>0}'), 'retour au français impossible');
  e = await etat(); attendu(e.h1 === 'Le terminal' && e.hash === '#/notion/terminal' && e.stocke === 'fr' && e.prog === avant.prog, 'retour au français : ' + JSON.stringify(e));
  // Des cibles qui n'existent pas dans l'autre langue : arrivée propre, sans erreur
  for (const h of ['#/glossaire/adresse-ip', '#/projet/pokebot/base/les-tables/port', '#/projet/pokebot/base/section-inconnue/port', '#/notion/inconnue']) {
    await go(adresse + '?lang=en' + h);
    const t = JSON.parse(await b.js('return JSON.stringify({ h1: document.querySelector("h1").textContent, vise: !!document.querySelector(".vise"), err: !!window.__erreurs })'));
    attendu(t.h1 && !t.vise, 'cible absente en anglais mal gérée : ' + h + ' ' + JSON.stringify(t));
  }
  // Première visite : langue du navigateur
  if (b.langueNavigateur) {
    for (const [nav, voulu] of [['fr-FR', 'fr'], ['en-US', 'en'], ['de-DE', 'en']]) {
      await b.langueNavigateur(nav); await go(adresse + '?x=' + nav + '#/'); await b.js('localStorage.clear()'); await go(adresse + '?y=' + nav + '#/');
      const l = await b.js('return document.documentElement.lang'); attendu(l === voulu, 'langue du navigateur ' + nav + ' : ' + l + ' au lieu de ' + voulu);
    }
    await b.langueNavigateur('en-US');
  }
  if (b.sansStockage) {
    // Stockage refusé : le bouton marche quand même, avec le paramètre d'adresse
    const id = await b.sansStockage(true);
    await go(adresse + '?lang=en#/notions');
    await b.js('document.querySelector("#btn-langue").click()');
    attendu(await attendre(b.js, 'function(){return document.documentElement.lang==="fr" && !!document.querySelector("h1") && !!window.COURS && COURS.registre.notions().length>0}'), 'bouton inutilisable sans stockage');
    e = await etat(); attendu(e.search === '?lang=fr' && e.hash === '#/notions' && e.h1 === 'Notions', 'sans stockage : ' + JSON.stringify(e));
    await b.sansStockage(false, id);
  }
  dire(nom + ', bouton de langue :', { pb });
}

if (chromium) {
  const nav = spawn(chromium, ['--headless=new', '--remote-debugging-port=9377', '--user-data-dir=' + path.join(tmp, 'profil'), '--no-first-run', 'about:blank'], { stdio: 'ignore' });
  try {
    const c = await canal(async () => (await (await fetch('http://127.0.0.1:9377/json')).json()).find(x => x.type === 'page').webSocketDebuggerUrl);
    const js = async code => { const r = await c.cmd('Runtime.evaluate', { expression: '(async()=>{' + code + '})()', awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception.description); return r.result.value; };
    const taille = (width, height) => c.cmd('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 600 });
    const photo = async (nom, hash, cible) => { await js(`location.hash=${JSON.stringify(hash)}`); await dort(700); if (cible) await js(cible); await dort(400); fs.writeFileSync(path.join(tmp, nom + '.png'), Buffer.from((await c.cmd('Page.captureScreenshot')).data, 'base64')); };
    for (const d of ['Runtime', 'Page', 'Network']) await c.cmd(d + '.enable');
    let ua = ''; await taille(1280, 860);
    const aller = async url => { await c.cmd('Page.navigate', { url }); await dort(1200); };
    await aller('about:blank'); ua = await js('return navigator.userAgent');
    await jouer('Edge/Chrome', {
      js, aller,
      langueNavigateur: async l => c.cmd('Emulation.setUserAgentOverride', { userAgent: ua, acceptLanguage: l }),
      sansStockage: async (on, id) => on ? (await c.cmd('Page.addScriptToEvaluateOnNewDocument', { source: 'Object.defineProperty(window, "localStorage", { get() { throw new DOMException("refusé", "SecurityError"); } })' })).identifier : c.cmd('Page.removeScriptToEvaluateOnNewDocument', { identifier: id })
    });
    // Captures en anglais
    await aller(adresse + '?lang=en#/'); await dort(1500); await js('localStorage.clear()');
    await photo('en-accueil', '#/');
    await photo('en-terminal', '#/notion/branche', 'const e=document.querySelectorAll(".atelier")[1];COURS.registre.uneNotion("branche").ateliers[1].solution.forEach(l=>{e.querySelector("input").value=l;e.querySelector("form").requestSubmit()});e.scrollIntoView()');
    await photo('en-sql', '#/notion/sql-trier', 'const e=document.querySelector(".atelier");for(let i=0;i<60&&e.querySelector(".principal").disabled;i++)await new Promise(r=>setTimeout(r,50));e.querySelector(".principal").click();e.scrollIntoView()');
    await photo('en-page', '#/notion/mise-en-forme-css', 'document.querySelector(".atelier").scrollIntoView()');
    await photo('en-chapitre', '#/projet/pokebot/cote');
    await taille(375, 800);
    for (const lg of ['fr', 'en']) { await aller(adresse + '?lang=' + lg + '#/'); await dort(1500); dire('Edge/Chrome, téléphone, ' + lg + ' :', await js(largeur)); }
    await aller(adresse + '?lang=en#/'); await dort(1500);
    await photo('en-mobile-accueil', '#/'); await photo('en-mobile-notion', '#/notion/terminal');
    const erreurs = c.evenements.filter(e => e.method === 'Runtime.exceptionThrown').map(e => e.params.exceptionDetails.exception?.description || e.params.exceptionDetails.text);
    const externes = c.evenements.filter(e => e.method === 'Network.requestWillBeSent' && /^https?:/.test(e.params.request.url)).map(e => e.params.request.url);
    dire('Edge/Chrome, erreurs et requêtes externes :', { pb: erreurs.concat(externes) });
    await c.cmd('Browser.close').catch(() => {});
  } catch (e) { rates++; console.log('Edge/Chrome, arrêt :', e.message); }
  nav.kill();
} else console.log('Edge ou Chrome introuvable : non testé.');

if (firefox) {
  const profil = path.join(tmp, 'profil-firefox'); fs.mkdirSync(profil, { recursive: true });
  const nav = spawn(firefox, ['--headless', '--no-remote', '--profile', profil, '--remote-debugging-port', '9378'], { stdio: 'ignore' });
  try {
    const c = await canal(async () => 'ws://127.0.0.1:9378/session');
    await c.cmd('session.new', { capabilities: {} });
    const context = (await c.cmd('browsingContext.getTree')).contexts[0].context;
    const js = async code => {
      const r = await c.cmd('script.evaluate', { target: { context }, awaitPromise: true, expression: '(async()=>{' + code + '})()' });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.text);
      return r.result.value;
    };
    const aller = async url => { await c.cmd('browsingContext.navigate', { context, url, wait: 'complete' }); await dort(800); };
    await jouer('Firefox', { js, aller });
    await c.cmd('browser.close').catch(() => {});
  } catch (e) { rates++; console.log('Firefox, arrêt :', e.message); }
  nav.kill();
} else console.log('Firefox introuvable : non testé.');
console.log(rates ? rates + ' problème(s)' : 'TOUT EST BON');
process.exit(rates ? 1 : 0);
