/* Atelier JavaScript : le code de l'élève tourne dans un « Worker », un fil séparé
 * sans accès à la page ni à la progression, qu'on peut arrêter s'il ne finit pas. */
(function (g) {
  'use strict';
  var C = g.COURS = g.COURS || {}, T = function () { return C.T.apply(C, arguments); };
  var MAX_LIGNES = 500, MAX_SIGNES = 20000;

  // « et » : les deux mots d'étiquette, passés au Worker qui n'a pas accès à COURS.
  C.etiquettesJs = function () { return { fonction: T('[fonction]'), promesse: T('[promesse : le résultat n’est pas encore arrivé]') }; };
  C.enTexte = function (v, et) {
    if (!et || typeof et !== 'object') et = C.etiquettesJs();
    if (typeof v === 'string') return v;
    if (typeof v === 'function') return et.fonction;
    if (v instanceof Error) return v.name + ': ' + v.message;
    if (typeof Promise !== 'undefined' && v instanceof Promise) return et.promesse;
    if (v !== null && typeof v === 'object') { try { return JSON.stringify(v); } catch (e) { return String(v); } }
    return String(v);
  };
  C.comparerSortie = function (lignes, sortie) {
    var net = function (s) { return s.split('\n').map(function (l) { return l.replace(/\s+$/, ''); }).join('\n').replace(/\n+$/, ''); };
    return net(lignes.join('\n')) === net(sortie);
  };
  C.expliquerErreurJs = function (e) {
    var m = e.message || '', nom = /^(\S+) is not defined/.exec(m);
    if (e.name === 'ReferenceError' && nom) return T('Le nom « {0} » n’existe pas. Vérifie l’orthographe et les majuscules. Si c’est un texte, mets-le entre guillemets.', nom[1]);
    if (e.name === 'ReferenceError') return T('Un nom est utilisé avant d’avoir été créé, ou il est mal écrit.');
    if (e.name === 'SyntaxError') return T('Le code est mal écrit : JavaScript n’arrive pas à le lire. Cherche un guillemet, une parenthèse ou une accolade oubliés.');
    if (e.name === 'TypeError' && /\bconst|read-?\s?only/i.test(m)) return T('Une boîte créée avec const ne peut pas changer de valeur. Utilise let si elle doit changer.');
    if (e.name === 'TypeError' && /not a function/.test(m)) return T('Tu appelles comme une fonction quelque chose qui n’en est pas une. Vérifie le nom placé avant les parenthèses.');
    if (e.name === 'TypeError') return T('Cette opération n’est pas possible sur ce type de valeur, par exemple lire une information dans une boîte vide.');
    return T('Le programme s’est arrêté à cause d’une erreur. Relis le message et la dernière ligne modifiée.');
  };

  // Ce programme s'exécute dans le Worker.
  // Il attend aussi la fin des setTimeout lancés par l'élève, sinon leur affichage serait perdu.
  var SOURCE = 'var vraiSt=setTimeout,vraiCt=clearTimeout,attente=new Set();self.setTimeout=function(f,d){var a=[].slice.call(arguments,2);var id=vraiSt(function(){attente.delete(id);f.apply(null,a)},d);attente.add(id);return id};' +
    'self.clearTimeout=function(id){attente.delete(id);vraiCt(id)};var enTexte=' + C.enTexte.toString() + ';onmessage=async function(ev){' +
    'var d=ev.data,n=0,t=0,coupe=false;' +
    'function log(){if(coupe)return;var s=Array.prototype.map.call(arguments,function(v){return enTexte(v,d.et)}).join(" ");n++;t+=s.length;' +
    'if(n>d.maxL||t>d.maxS){coupe=true;postMessage({coupe:true});return;}postMessage({ligne:s});}' +
    'var console={log:log,info:log,warn:log,error:log},v=null;' +
    'try{var F=Object.getPrototypeOf(async function(){}).constructor;v=await (new F("console",d.code+"\\n;return ["+d.expr.map(function(e){return "(function(){try{return JSON.stringify("+e+")}catch(e){return undefined}})()"}).join(",")+"];"))(console);' +
    'while(attente.size)await new Promise(function(r){vraiSt(r,10)});await new Promise(function(r){vraiSt(r,0)});postMessage({fin:true,valeurs:v});}catch(e){postMessage({fin:true,erreur:{name:String(e&&e.name),message:String(e&&e.message!==undefined?e.message:e)}});}};';

  C.executerJs = function (code, attendu, o) {
    var tests = (attendu && attendu.tests) || [];
    return new Promise(function (resolve) {
      var r = { lignes: [], erreur: null, explication: null, reussi: false, manque: [] };
      var url = URL.createObjectURL(new Blob([SOURCE], { type: 'text/javascript' })), w = new Worker(url), fini = false;
      function terminer() { if (fini) return; fini = true; clearTimeout(minuteur); w.terminate(); URL.revokeObjectURL(url); resolve(r); }
      var minuteur = setTimeout(function () {
        r.erreur = T('Programme arrêté après {0} secondes.', ((o && o.delai) || 3000) / 1000);
        r.explication = T('Ton programme ne s’arrête pas : vérifie ta boucle.');
        terminer();
      }, (o && o.delai) || 3000);
      w.onerror = function (e) { r.erreur = e.message || T('Erreur'); r.explication = C.expliquerErreurJs({ name: '', message: '' }); terminer(); };
      w.onmessage = function (ev) {
        var m = ev.data;
        if (m.ligne !== undefined) r.lignes.push(m.ligne);
        else if (m.coupe) r.lignes.push(T('Affichage coupé : ton programme affiche trop de texte.'));
        else if (m.fin) {
          if (m.erreur) { r.erreur = m.erreur.name + ': ' + m.erreur.message; r.explication = C.expliquerErreurJs(m.erreur); }
          else if (tests.length) tests.forEach(function (t, i) { if (m.valeurs[i] !== JSON.stringify(t.vaut)) r.manque.push(t.message); });
          else if (attendu && !C.comparerSortie(r.lignes, attendu.sortie)) r.manque.push(r.lignes.length ? T('Ton programme fonctionne, mais il n’affiche pas encore le texte demandé.') : T('Ton programme n’affiche rien : utilise console.log(…).'));
          r.reussi = !!attendu && !r.erreur && !r.manque.length;
          terminer();
        }
      };
      w.postMessage({ code: code, expr: tests.map(function (t) { return t.expression; }), maxL: MAX_LIGNES, maxS: MAX_SIGNES, et: C.etiquettesJs() });
    });
  };

  function monter(el, a, surReussite) {
    el.innerHTML = '<label class="code-zone"><span>' + T('Ton code') + '</span><textarea spellcheck="false" autocapitalize="off" autocomplete="off"></textarea></label>' +
      '<p class="barre-code"><button type="button" class="btn principal">' + T('Exécuter') + '</button> <small>' + T('ou Ctrl+Entrée. Échap puis Tab pour quitter la zone.') + '</small></p>' +
      '<pre class="sortie" aria-live="polite" tabindex="0"><span class="mute">' + T('Le résultat s’affichera ici.') + '</span></pre>';
    var zone = el.querySelector('textarea'), bouton = el.querySelector('button'), sortie = el.querySelector('.sortie'), libre = false;
    zone.value = a.depart; zone.rows = Math.max(4, a.depart.split('\n').length + 1);
    function ligne(texte, classe) { var d = document.createElement('div'); d.className = classe || ''; d.textContent = texte; sortie.appendChild(d); }
    function lancer() {
      if (bouton.disabled) return;
      bouton.disabled = true; sortie.textContent = T('En cours…');
      C.executerJs(zone.value, a.attendu).then(function (r) {
        bouton.disabled = false; sortie.textContent = '';
        ligne(r.lignes.join('\n'));
        if (r.erreur) { ligne(r.erreur, 'err'); ligne(r.explication, 'expl'); }
        r.manque.forEach(function (m) { ligne(m, 'expl'); });
        if (r.reussi) surReussite();
      });
    }
    bouton.addEventListener('click', lancer);
    zone.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); lancer(); }
      else if (e.key === 'Escape') libre = true;
      else if (e.key === 'Tab' && !libre && !e.shiftKey) { e.preventDefault(); zone.setRangeText('  ', zone.selectionStart, zone.selectionEnd, 'end'); }
      else if (e.key !== 'Tab' && e.key !== 'Shift') libre = false;
    });
  }
  if (C.typeAtelier) C.typeAtelier('javascript', { nature: 'reel', monter: monter });
})(globalThis);
