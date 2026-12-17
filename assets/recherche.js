/* Recherche dans les notions, les chapitres et le glossaire. */
(function (g) {
  'use strict';
  var C = g.COURS = g.COURS || {};
  C.texteBrut = function (html) {
    return String(html || '').replace(/<[^>]*>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
      .replace(/&#96;/g, '`').replace(/&#36;/g, '$').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  };
  C.chercher = function (registre, texte) {
    var q = C.norm(texte), mots = q.split(/\s+/).filter(Boolean), out = [];
    if (q.length < 2) return [];
    function essayer(type, id, titre, synonymes, corps) {
      var t = C.norm([titre].concat(synonymes).join(' ')), c = C.norm(corps), score = 0;
      if (!mots.every(function (m) { return t.indexOf(m) >= 0 || c.indexOf(m) >= 0; })) return;
      mots.forEach(function (m) { if (t.indexOf(m) >= 0) score += 10; if (c.indexOf(m) >= 0) score += 1; });
      if ([titre].concat(synonymes).map(C.norm).indexOf(q) >= 0) score += 100;
      if (type === 'notion') score += 2;
      var pos = Math.max(0, c.indexOf(mots[0]) - 40);
      out.push({ type: type, id: id, titre: titre, extrait: (pos ? '… ' : '') + corps.slice(pos, pos + 140) + (pos + 140 < corps.length ? ' …' : ''), score: score });
    }
    registre.notions().forEach(function (n) { essayer('notion', 'notion/' + n.id, n.titre, n.synonymes || [], n.resume + ' ' + C.texteBrut(n.html) + ' ' + C.texteBrut(n.pieges)); });
    registre.chapitres().forEach(function (c) { essayer('chapitre', 'projet/' + c.projet + '/' + c.id, c.titre, [], c.resume + ' ' + C.texteBrut(c.html)); });
    registre.mots().forEach(function (m) { essayer('mot', 'glossaire/' + C.slug(m.mot), m.mot, [], C.texteBrut(m.definition)); });
    return out.sort(function (a, b) { return b.score - a.score; }).slice(0, 12);
  };
})(globalThis);
