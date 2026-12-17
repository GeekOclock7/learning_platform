/* Atelier « page web » : le HTML de l'élève s'affiche dans un cadre isolé, sans accès au cours.
 * attendu : { tests: [{ expression, vaut, message }] }, évalués dans une deuxième copie cachée. */
(function (g) {
  'use strict';
  var C = g.COURS = g.COURS || {}, numero = 0, T = function () { return C.T.apply(C, arguments); };

  // Arrête les boucles sans fin dans les <script> de l'élève, qui bloqueraient la page :
  // un compteur est ajouté dans la condition de chaque « while » et de chaque « for (…;…;…) ».
  C.protegerBoucles = function (html) {
    return html.replace(/(<script[^>]*>)([\s\S]*?)(<\/script>|$)/gi, function (_, debut, code, fin) {
      var out = '', re = /\b(while|for)\s*\(/g, m, pos = 0;
      while ((m = re.exec(code))) {
        var i = re.lastIndex, niveau = 0;
        if (m[1] === 'while') { out += code.slice(pos, i) + '__tour(),'; pos = i; continue; }
        while (i < code.length && !(code[i] === ';' && !niveau)) { if (/[([{]/.test(code[i])) niveau++; else if (/[)\]}]/.test(code[i]) && --niveau < 0) break; i++; }
        if (code[i] !== ';') continue;   // for … of : s'arrête à la fin de la liste
        out += code.slice(pos, i + 1) + (/^\s*;/.test(code.slice(i + 1)) ? '__tour()||true' : '__tour(),'); pos = i + 1;
      }
      return debut + out + code.slice(pos) + fin;
    });
  };
  // Le message de l'erreur est choisi au moment de l'essai, dans la langue du moment.
  function compteur() { return '<script>var __tours=0;function __tour(){if(++__tours>200000)throw new Error(' + JSON.stringify(T('boucle sans fin')).replace(/</g, '\\u003c') + ')}</scr' + 'ipt>'; }
  function cadre(html, titre) {
    var f = document.createElement('iframe');
    f.setAttribute('sandbox', 'allow-scripts'); f.title = titre; f.srcdoc = '<!DOCTYPE html><html lang="' + C.langue + '"><body style="font-family:sans-serif">' + compteur() + html;
    return f;
  }
  function monter(el, a, surReussite) {
    el.innerHTML = '<label class="code-zone"><span>' + T('Ton code') + '</span><textarea spellcheck="false" autocapitalize="off" autocomplete="off"></textarea></label>' +
      '<p class="barre-code"><button type="button" class="btn principal">' + T('Afficher la page') + '</button> <small>' + T('ou Ctrl+Entrée') + '</small></p><div class="apercu"></div><div class="retours" aria-live="polite"></div>';
    var zone = el.querySelector('textarea'), apercu = el.querySelector('.apercu'), retours = el.querySelector('.retours');
    zone.value = a.depart; zone.rows = Math.max(5, a.depart.split('\n').length + 1);
    function dire(m, classe) { var p = document.createElement('p'); p.className = classe; p.textContent = m; retours.appendChild(p); }
    function dessiner() { apercu.textContent = ''; apercu.appendChild(cadre(C.protegerBoucles(zone.value), T('Aperçu de ta page'))); }
    function lancer() {
      dessiner(); retours.textContent = '';
      var cle = 'page-' + (++numero), fini = false, tests = a.attendu.tests;
      // La fermeture évite qu'une balise oubliée par l'élève avale le script de vérification.
      var sonde = '</textarea></title></style></script><script>(function(){var cle=' + JSON.stringify(cle) + ',t=' + JSON.stringify(tests.map(function (t) { return t.expression; })).replace(/</g, '\\u003c') +
        ';setTimeout(function(){var v=t.map(function(e){try{return JSON.stringify((0,eval)(e))}catch(x){return null}});parent.postMessage({cle:cle,valeurs:v,erreur:window.__erreur||null},"*")},60)})()</scr' + 'ipt>';
      var essai = cadre('<script>window.onerror=function(m){window.__erreur=String(m)}</scr' + 'ipt>' + C.protegerBoucles(zone.value) + sonde, T('Vérification'));
      essai.className = 'hors-ecran'; essai.tabIndex = -1; essai.setAttribute('aria-hidden', 'true');
      function fermer() { fini = true; clearTimeout(minuteur); g.removeEventListener('message', recu); essai.remove(); }
      function recu(ev) {
        if (fini || ev.source !== essai.contentWindow || !ev.data || ev.data.cle !== cle) return;
        fermer();
        if (ev.data.erreur) { dire(ev.data.erreur, 'err'); dire(ev.data.erreur.indexOf(T('boucle sans fin')) >= 0 ? T('Ta boucle ne s’arrête pas : vérifie sa condition.') : T('Le JavaScript de la page contient une erreur. Relis la dernière ligne modifiée.'), 'expl'); }
        var rates = tests.filter(function (t, i) { return ev.data.valeurs[i] !== JSON.stringify(t.vaut); });
        rates.forEach(function (t) { dire(t.message, 'expl'); });
        if (!rates.length && !ev.data.erreur) surReussite();
      }
      var minuteur = setTimeout(function () { if (!fini) { fermer(); dire(T('La vérification n’a pas abouti. Vérifie que chaque balise ouverte est bien refermée.'), 'expl'); } }, 4000);
      g.addEventListener('message', recu);
      el.appendChild(essai);
    }
    el.querySelector('button').addEventListener('click', lancer);
    zone.addEventListener('keydown', function (e) { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); lancer(); } });
    dessiner();
  }
  if (C.typeAtelier) C.typeAtelier('page', { nature: 'reel', monter: monter });
})(globalThis);
