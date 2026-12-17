/* Navigation et pages. L'adresse après # choisit la page : #/notion/http, #/projet/pokebot…
 * La langue vient de l'adresse (?lang=en), du choix gardé ou du navigateur ; changer de langue recharge la même page. */
(function () {
  'use strict';
  var C = globalThis.COURS, R, plan;
  var T = function () { return C.T.apply(C, arguments); }, K = C.K;
  var NIVEAUX = [K('débutant'), K('intermédiaire'), K('avancé')];   // valeurs de « niveau » : traduites à l'affichage
  var $ = function (s) { return document.querySelector(s); };
  var contenu = $('#contenu'), sommaire = $('#sommaire'), onglets = $('#onglets'), champ = $('#recherche'), boite = $('#resultats'), boutonLangue = $('#btn-langue');
  var stockage; try { stockage = window.localStorage; } catch (e) { stockage = undefined; }
  var prog = C.creerProgression(stockage);

  // Langue : l'adresse l'emporte, puis le choix gardé, puis le navigateur. Le stockage peut être refusé : on s'en passe.
  var gardee = null; try { gardee = stockage.getItem(C.CLE_LANGUE); } catch (e) { /* choix non lisible */ }
  C.choisirLangue(C.detecterLangue({ recherche: location.search, stocke: gardee, navigateur: navigator.language || (navigator.languages || [])[0] }));

  function etats() { return { vide: T('À découvrir'), encours: T('En cours'), acquis: T('Acquis') }; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function route() {
    var brut = location.hash.replace(/^#\/?/, '');
    try { brut = decodeURIComponent(brut); } catch (e) { /* adresse mal formée : on la garde telle quelle */ }
    return brut.split('/');
  }
  function parcours() { return plan.parcours.map(R.uneNotion).filter(Boolean); }
  function etatNotion(n) { return prog.etat('notion/' + n.id, n); }
  function etatChapitre(c) { return prog.etat('projet/' + c.projet + '/' + c.id, c); }
  function puce(etat) { var e = etats()[etat]; return '<span class="puce ' + etat + '" title="' + e + '"><span class="cache">' + e + '</span></span>'; }
  function lienNotion(id) { var n = R.uneNotion(id); return n ? '<a href="#/notion/' + id + '">' + esc(n.titre) + '</a>' : ''; }

  /* ---------- Textes fixes de index.html ---------- */
  function traduirePage() {
    document.documentElement.lang = C.langue;
    $('.evitement').textContent = T('Aller au contenu');
    $('#btn-menu').textContent = T('Menu');
    $('.marque').textContent = T('Cours');
    onglets.setAttribute('aria-label', T('Onglets'));
    champ.setAttribute('placeholder', T('Rechercher'));
    champ.setAttribute('aria-label', T('Rechercher dans les cours'));
    $('#btn-theme').textContent = T('Thème');
    sommaire.setAttribute('aria-label', T('Sommaire'));
    var autre = C.autreLangue(C.langue), ancien = C.langue === 'fr' ? K('Afficher le site en anglais') : K('Afficher le site en français');
    boutonLangue.setAttribute('lang', autre);
    boutonLangue.setAttribute('aria-label', T(ancien)); boutonLangue.title = T(ancien);
    boutonLangue.innerHTML = '<span class="long" aria-hidden="true">' + (autre === 'en' ? 'English' : 'Français') + '</span><span class="court" aria-hidden="true">' + autre.toUpperCase() + '</span>';
    contenu.innerHTML = '<p>' + T('Chargement des cours…') + '</p>';
  }

  /* ---------- Barre du haut et sommaire ---------- */
  function dessinerOnglets(r) {
    var liste = [['', T('Accueil'), ['']], ['notions', T('Notions'), ['notions', 'notion']], ['projets', T('Projets'), ['projets', 'projet']],
      ['glossaire', T('Glossaire'), ['glossaire']], ['progression', T('Ma progression'), ['progression']]];
    onglets.innerHTML = liste.map(function (o) {
      var actif = o[2].indexOf(r[0]) >= 0;
      return '<a href="#/' + o[0] + '"' + (actif ? ' aria-current="page"' : '') + '>' + esc(o[1]) + '</a>';
    }).join('');
  }
  function dessinerSommaire(r) {
    var h = '', haut = sommaire.scrollTop;
    function ligne(adresse, titre, etat) {
      return '<li><a href="#/' + adresse + '"' + (r.slice(0, r[0] === 'projet' ? 3 : 2).join('/') === adresse ? ' aria-current="page"' : '') + '>' + (etat ? puce(etat) : '') + '<span>' + esc(titre) + '</span></a></li>';
    }
    if (r[0] === 'projets' || r[0] === 'projet') {
      h = '<ul>' + ligne('projets', T('Tous les projets')) + '</ul>' + plan.projets.map(R.unProjet).filter(Boolean).map(function (p) {
        // Seul le projet ouvert montre ses chapitres : la liste reste courte quand il y a beaucoup de projets.
        if (r[1] !== p.id) return '<ul>' + ligne('projet/' + p.id, p.titre) + '</ul>';
        return '<p class="groupe">' + esc(p.titre) + '</p><ul>' + ligne('projet/' + p.id, T('Présentation')) + p.chapitres.map(function (id) {
          var c = R.unChapitre(p.id, id); return c ? ligne('projet/' + p.id + '/' + id, c.titre, etatChapitre(c)) : '';
        }).join('') + '</ul>';
      }).join('');
    } else plan.themes.forEach(function (t) {
      h += '<p class="groupe">' + esc(t.titre) + '</p><ul>' + t.notions.map(R.uneNotion).filter(Boolean).map(function (n) { return ligne('notion/' + n.id, n.titre, etatNotion(n)); }).join('') + '</ul>';
    });
    sommaire.innerHTML = '<div class="onglets-mobile">' + onglets.innerHTML + '</div>' + (r[0] ? h : '');
    sommaire.scrollTop = haut;
    // Garde la leçon ouverte visible dans un sommaire long.
    var ici = sommaire.querySelector('li a[aria-current]');
    if (ici) {
      var y = ici.getBoundingClientRect().top - sommaire.getBoundingClientRect().top;
      if (y < 0 || y > sommaire.clientHeight - 40) sommaire.scrollTop += y - sommaire.clientHeight / 2;
    }
  }

  /* ---------- Pages ---------- */
  function prochaine() { return parcours().find(function (n) { return etatNotion(n) !== 'acquis'; }); }
  function pageAccueil() {
    var l = parcours(), acquis = l.filter(function (n) { return etatNotion(n) === 'acquis'; }).length, suite = prochaine();
    var commence = l.some(function (n) { return etatNotion(n) !== 'vide'; });
    function entree(adresse, titre, texte) { return '<li><a href="#/' + adresse + '"><span><b>' + titre + '</b><small>' + texte + '</small></span></a></li>'; }
    return '<h1>' + T('Comprendre l’informatique à partir de vrais projets') + '</h1>' +
      '<p class="chapo">' + T('Ce site t’apprend ce qui se cache derrière un site web ou un programme. Il part de zéro : aucune connaissance n’est nécessaire, et chaque mot technique est expliqué.') + '</p>' +
      (suite ? '<p><a class="btn principal" href="#/notion/' + suite.id + '">' + (commence ? T('Reprendre : {0}', esc(suite.titre)) : T('Commencer : {0}', esc(suite.titre))) + '</a></p>' : '') +
      (commence ? '<p class="mute">' + (suite ? C.TP(acquis, '{0} notion acquise sur {1}.', '{0} notions acquises sur {1}.', acquis, l.length) : T('Tu as acquis toutes les notions. Va voir à quoi elles servent dans les projets.')) + '</p>' : '') +
      '<h2>' + T('Ce que tu trouveras ici') + '</h2><ul class="liste">' +
      entree('notions', T('Notions'), T('Les idées à connaître, expliquées une par une, sans parler d’un projet en particulier. C’est ici qu’on commence.')) +
      entree('projets', T('Projets'), T('De vrais projets expliqués de l’intérieur. Tu y retrouves les notions en action.')) +
      entree('glossaire', T('Glossaire'), T('La définition courte de chaque mot technique, pour vérifier un mot en passant.')) +
      entree('progression', T('Ma progression'), T('Ce que tu as acquis et ce qu’il te reste à découvrir.')) + '</ul>' +
      '<h2>' + T('Comment se passe une leçon') + '</h2><ol><li>' + T('<b>Tu lis</b> une explication courte, avec une image du quotidien et un exemple.') + '</li>' +
      '<li>' + T('<b>Tu essaies</b>, quand la leçon a des exercices. Ils se font dans la page, avec un indice et une solution si tu bloques.') + '</li>' +
      '<li>' + T('<b>Tu réponds</b> à quelques questions. La correction s’affiche tout de suite.') + '</li><li>' + T('<b>Tu retiens</b> l’essentiel, résumé en trois points maximum.') + '</li></ol>' +
      '<p>' + T('Dans les exercices de terminal, les fichiers sont faux : tu peux te tromper, ton ordinateur ne risque rien.') + '</p>' +
      '<h2>' + T('Les repères') + '</h2><ul class="reperes"><li>' + puce('vide') + T('Leçon à découvrir') + '</li><li>' + puce('encours') + T('Leçon en cours') + '</li>' +
      '<li>' + puce('acquis') + T('Leçon acquise : 80 % de bonnes réponses et tous les exercices réussis') + '</li></ul>' +
      '<p>' + T('Un mot <span class="mot">souligné en pointillé</span> mène à sa définition.') + '</p>' +
      '<h2>' + T('Bon à savoir') + '</h2><ul><li>' + T('Il n’y a rien à installer ni de compte à créer, et le site marche sans connexion.') + '</li>' +
      '<li>' + T('Ta progression reste dans ce navigateur. Tu peux l’exporter depuis <a href="#/progression">Ma progression</a>.') + '</li></ul>';
  }
  function carte(n) { return '<a href="#/notion/' + n.id + '">' + puce(etatNotion(n)) + '<span><b>' + esc(n.titre) + '</b><small>' + esc(n.resume) + '</small></span></a>'; }
  function pageNotions() {
    return '<h1>' + T('Notions') + '</h1><p class="chapo">' + T('Toutes les notions, rangées par thème. Si tu débutes, suis-les dans l’ordre, de haut en bas.') + '</p>' + plan.themes.map(function (t) {
      return '<h2>' + esc(t.titre) + '</h2><ul class="liste">' + t.notions.map(R.uneNotion).filter(Boolean).map(function (n) { return '<li>' + carte(n) + '</li>'; }).join('') + '</ul>';
    }).join('');
  }
  function pageNotion(n) {
    var avant = (n.avant || []).map(lienNotion).filter(Boolean), l = parcours(), i = l.indexOf(n);
    var suiv = i >= 0 && l[i + 1], prec = i > 0 && l[i - 1];
    return '<p class="fil"><a href="#/notions">' + T('Notions') + '</a></p><h1>' + esc(n.titre) + '</h1><p class="meta">' + T('Niveau {0}, environ {1}', esc(NIVEAUX.indexOf(n.niveau) >= 0 ? T(n.niveau) : n.niveau), esc(n.duree)) + '</p>' +
      '<p class="chapo">' + esc(n.resume) + '</p>' + (avant.length ? '<p class="avant">' + T('À connaître avant : {0}', avant.join(', ')) + '</p>' : '') +
      '<div class="texte">' + n.html + '</div>' + zones(n) + voirEnVrai(n) + (n.pieges ? '<h2>' + T('Pièges fréquents') + '</h2>' + n.pieges : '') + '<div class="quiz"></div>' +
      '<h2>' + T('À retenir') + '</h2><ul class="retenir">' + n.retenir.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
      voisins(prec && ['notion/' + prec.id, prec.titre], suiv && ['notion/' + suiv.id, suiv.titre]);
  }
  function voirEnVrai(n) {
    var l = R.exemples(n.id); if (!l.length) return '';
    return '<section class="voir" id="voir"><h2>' + T('Voir en vrai') + '</h2><ul>' + l.map(function (x) {
      var p = R.unProjet(x.projet), nom = esc(p ? p.titre : x.projet);
      return '<li>' + T('{0} : {1}', '<b>' + nom + '</b>', x.texte) + ' <a href="#/projet/' + [x.projet, x.chapitre, x.section, n.id].join('/') + '">' + T('Voir l’exemple') + '<span class="cache"> ' + T('dans {0}', nom) + '</span></a></li>';
    }).join('') + '</ul></section>';
  }
  function zones(p) { return (p.ateliers || []).length ? '<h2>' + T('Essaie') + '</h2>' + p.ateliers.map(function () { return '<section class="a-monter"></section>'; }).join('') : ''; }
  function voisins(a, b) {
    return '<nav class="voisins" aria-label="' + T('Page précédente et suivante') + '">' + (a ? '<a href="#/' + a[0] + '"><small>' + T('Précédent') + '</small>' + esc(a[1]) + '</a>' : '<span></span>') +
      (b ? '<a href="#/' + b[0] + '"><small>' + T('Suivant') + '</small>' + esc(b[1]) + '</a>' : '') + '</nav>';
  }
  function pageProjets() {
    return '<h1>' + T('Projets') + '</h1><p class="chapo">' + T('Choisis un projet réel pour voir à quoi servent les notions, et comment elles y travaillent ensemble.') + '</p><ul class="liste">' +
      plan.projets.map(R.unProjet).filter(Boolean).map(function (p) {
        var n = p.chapitres.length;
        return '<li><a href="#/projet/' + p.id + '"><span><b>' + esc(p.titre) + '</b><small>' + esc(p.resume) + '</small><small>' + C.TP(n, '{0} chapitre', '{0} chapitres', n) + '</small></span></a></li>';
      }).join('') + '</ul>';
  }
  function pageProjet(p) {
    return '<p class="fil"><a href="#/projets">' + T('Projets') + '</a></p><h1>' + esc(p.titre) + '</h1><p class="chapo">' + esc(p.resume) + '</p><div class="texte">' + p.html + '</div>' +
      '<h2>' + T('Chapitres') + '</h2><ol class="liste">' + p.chapitres.map(function (id) {
        var c = R.unChapitre(p.id, id); if (!c) return '';
        return '<li><a href="#/projet/' + p.id + '/' + id + '">' + puce(etatChapitre(c)) + '<span><b>' + esc(c.titre) + '</b><small>' + esc(c.resume) + '</small></span></a></li>';
      }).join('') + '</ol>' +
      '<h2>' + T('Ce que tu sauras faire') + '</h2><ul>' + p.competences.map(function (k) { return '<li>' + esc(k.texte) + '<br><small class="mute">' + T('Notions : {0}', k.notions.map(lienNotion).filter(Boolean).join(', ')) + '</small></li>'; }).join('') + '</ul>';
  }
  function pageChapitre(p, c) {
    var i = p.chapitres.indexOf(c.id), voisin = function (k) { var v = R.unChapitre(p.id, p.chapitres[k]); return v && ['projet/' + p.id + '/' + v.id, v.titre]; };
    return '<p class="fil"><a href="#/projets">' + T('Projets') + '</a> / <a href="#/projet/' + p.id + '">' + esc(p.titre) + '</a></p><h1>' + esc(c.titre) + '</h1><p class="chapo">' + esc(c.resume) + '</p>' +
      '<p class="avant">' + T('Notions utilisées : {0}', c.notions.map(lienNotion).filter(Boolean).join(', ')) + '</p><div class="texte">' + c.html + '</div>' + zones(c) + '<div class="quiz"></div>' +
      voisins(voisin(i - 1) || ['projet/' + p.id, T('Présentation')], voisin(i + 1));
  }
  function pageGlossaire() {
    return '<h1>' + T('Glossaire') + '</h1><p class="chapo">' + T('Une définition courte pour chaque mot technique.') + '</p><dl class="glossaire">' + R.mots().map(function (m) {
      return '<div id="mot-' + C.slug(m.mot) + '"><dt>' + esc(m.mot) + '</dt><dd>' + m.definition + (m.notion && R.uneNotion(m.notion) ? ' <a href="#/notion/' + m.notion + '">' + T('Voir la notion') + '</a>' : '') + '</dd></div>';
    }).join('') + '</dl>';
  }
  function pageProgression() {
    function table(titre, lignes) { return '<h2>' + esc(titre) + '</h2><table><tbody>' + lignes.join('') + '</tbody></table>'; }
    function rang(adresse, titre, etat, page, p) {
      var b = prog.meilleur(page), faits = (p.ateliers || []).filter(function (a) { return prog.ateliers(page)[a.id]; }).length;
      return '<tr><td><a href="#/' + adresse + '">' + esc(titre) + '</a></td><td>' + puce(etat) + etats()[etat] + '</td><td>' + (b === undefined ? '' : T('Questions : {0} %', Math.round(b * 100))) + '</td><td>' +
        ((p.ateliers || []).length ? T('Exercices : {0} sur {1}', faits, p.ateliers.length) : '') + '</td></tr>';
    }
    return '<h1>' + T('Ma progression') + '</h1>' + (prog.disponible ? '<p class="chapo">' + T('Elle est gardée dans ce navigateur, sur cet appareil. Rien n’est envoyé.') + '</p>'
      : '<p class="attention">' + T('Ton navigateur bloque l’enregistrement. Tu peux suivre les cours, mais ta progression sera perdue en fermant la page. Exporte-la si tu veux la garder.') + '</p>') +
      '<p class="actions"><button type="button" class="btn" id="exporter">' + T('Exporter') + '</button> <label class="btn">' + T('Importer') + '<input type="file" id="importer" accept=".json,application/json" class="cache"></label> <button type="button" class="btn" id="effacer">' + T('Effacer') + '</button></p>' +
      '<p id="retour" role="status" class="mute">' + T('Exporte ta progression avant de télécharger une nouvelle version des cours, puis importe-la dans la nouvelle.') + '</p>' +
      plan.themes.map(function (t) { return table(t.titre, t.notions.map(R.uneNotion).filter(Boolean).map(function (n) { return rang('notion/' + n.id, n.titre, etatNotion(n), 'notion/' + n.id, n); })); }).join('') +
      plan.projets.map(R.unProjet).filter(Boolean).map(function (p) {
        return table(p.titre, p.chapitres.map(function (id) { return R.unChapitre(p.id, id); }).filter(Boolean).map(function (c) { var a = 'projet/' + p.id + '/' + c.id; return rang(a, c.titre, etatChapitre(c), a, c); }));
      }).join('');
  }
  function brancherProgression() {
    var retour = $('#retour'), effacer = $('#effacer');
    $('#exporter').addEventListener('click', function () {
      var a = document.createElement('a'), url = URL.createObjectURL(new Blob([prog.exporter()], { type: 'application/json' }));
      a.href = url; a.download = T('ma-progression.json'); document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      retour.textContent = T('Fichier « {0} » créé dans tes téléchargements.', T('ma-progression.json'));
    });
    $('#importer').addEventListener('change', function () {
      var f = this.files[0]; if (!f) return;
      f.text().then(function (t) {
        var r = prog.importer(t);
        if (r.ok) { afficher(); $('#retour').textContent = T('Progression importée.'); } else retour.textContent = r.erreur;
      }, function () { retour.textContent = T('Ce fichier n’a pas pu être lu.'); });
    });
    effacer.addEventListener('click', function () {
      if (!effacer.dataset.sur) { effacer.dataset.sur = '1'; effacer.textContent = T('Confirmer : tout effacer'); return; }
      prog.effacer(); afficher(); $('#retour').textContent = T('Progression effacée.');
    });
  }

  // Ponctuation française : une espace insécable évite qu'un « ; » se retrouve seul en début de ligne.
  function espaces(el) {
    var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) if (!n.parentElement.closest('pre, code, textarea')) {
      var t = n.data.replace(/ ([;:?!»%])/g, '\u00a0$1').replace(/(«) /g, '$1\u00a0');
      if (t !== n.data) n.data = t;
    }
  }
  function afficher() {
    var r = route(), h, titre, page = null, donnees = null, p, c, n;
    if (!r[0]) { h = pageAccueil(); titre = T('Accueil'); }
    else if (r[0] === 'notions') { h = pageNotions(); titre = T('Notions'); }
    else if (r[0] === 'projets') { h = pageProjets(); titre = T('Projets'); }
    else if (r[0] === 'notion' && (n = R.uneNotion(r[1]))) { h = pageNotion(n); titre = n.titre; page = 'notion/' + n.id; donnees = n; }
    else if (r[0] === 'projet' && (p = R.unProjet(r[1])) && !r[2]) { h = pageProjet(p); titre = p.titre; }
    else if (p && (c = R.unChapitre(r[1], r[2]))) { h = pageChapitre(p, c); titre = c.titre; page = 'projet/' + p.id + '/' + c.id; donnees = c; }
    else if (r[0] === 'glossaire') { h = pageGlossaire(); titre = T('Glossaire'); }
    else if (r[0] === 'progression') { h = pageProgression(); titre = T('Ma progression'); }
    else { h = '<h1>' + T('Cette page n’est pas disponible') + '</h1><p>' + T('Le lien est peut-être ancien, ou un fichier manque dans le dossier des cours.') + '</p><p><a href="#/">' + T('Retour à l’accueil') + '</a></p>'; titre = T('Page introuvable'); }
    contenu.innerHTML = '<div class="page">' + h + '</div>';
    if (C.langue === 'fr') espaces(contenu);
    document.title = titre + ' · ' + T('Cours');
    document.body.classList.toggle('accueil', !r[0]);
    dessinerOnglets(r); dessinerSommaire(r); fermerMenu();
    if (donnees) {
      var change = function () { dessinerSommaire(route()); };
      contenu.querySelectorAll('.a-monter').forEach(function (s, i) { C.monterAtelier(s, page, donnees.ateliers[i], prog, change); });
      if ((donnees.questions || []).length) C.monterQuiz(contenu.querySelector('.quiz'), page, donnees.questions, prog, change);
    }
    if (r[0] === 'progression') brancherProgression();
    var mots = R.mots();
    contenu.querySelectorAll('a[href^="#/glossaire/"]').forEach(function (a) {
      var s = a.getAttribute('href').split('/')[2], m = mots.find(function (x) { return C.slug(x.mot) === s; });
      a.classList.add('mot'); if (m) a.title = C.texteBrut(m.definition);
    });
    window.scrollTo(0, 0);
    contenu.querySelectorAll('.texte h2').forEach(function (t) { t.id = C.slug(t.textContent); });
    // #/projet/<projet>/<chapitre>/<passage>/<notion d'où l'on vient>, et #/notion/<id>/voir pour le retour.
    // Un passage ou un mot qui n'existe pas dans cette langue est simplement ignoré : on arrive en haut de la page.
    var passage = c && r[3] ? document.getElementById(r[3]) : n && r[2] === 'voir' ? document.getElementById('voir') : null;
    var venue = passage && c && R.uneNotion(r[4]);
    if (venue) passage.insertAdjacentHTML('beforebegin', '<p class="retour"><a href="#/notion/' + venue.id + '/voir">' + T('Retour à la notion : {0}', esc(venue.titre)) + '</a></p>');
    if (passage) (venue ? passage.previousElementSibling : passage).scrollIntoView();
    var cible = r[0] === 'glossaire' && r[1] && document.getElementById('mot-' + r[1]);
    if (cible) { cible.classList.add('vise'); cible.scrollIntoView({ block: 'center' }); }
  }

  /* ---------- Recherche, menu, thème et langue ---------- */
  var choisi = -1;
  function fermerRecherche() { boite.hidden = true; choisi = -1; }
  champ.addEventListener('input', function () {
    var l = C.chercher(R, champ.value); choisi = -1;
    boite.hidden = C.norm(champ.value).length < 2;
    var types = { notion: T('Notion'), chapitre: T('Projet'), mot: T('Glossaire') };
    boite.innerHTML = l.map(function (x) {
      return '<a href="#/' + x.id + '"><b>' + esc(x.titre) + '</b> <small>' + types[x.type] + '</small><span>' + esc(x.extrait) + '</span></a>';
    }).join('') || '<p>' + T('Aucun résultat.') + '</p>';
  });
  champ.addEventListener('keydown', function (e) {
    var l = boite.querySelectorAll('a');
    if (e.key === 'Escape') { fermerRecherche(); champ.blur(); }
    else if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && l.length) {
      e.preventDefault(); choisi = (choisi + (e.key === 'ArrowDown' ? 1 : -1) + l.length) % l.length;
      l.forEach(function (a, i) { a.classList.toggle('choisi', i === choisi); }); l[choisi].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter' && l.length) { location.hash = l[Math.max(0, choisi)].getAttribute('href'); champ.value = ''; fermerRecherche(); champ.blur(); }
  });
  boite.addEventListener('click', function (e) { if (e.target.closest('a')) { champ.value = ''; fermerRecherche(); } });
  document.addEventListener('click', function (e) { if (!e.target.closest('.recherche')) fermerRecherche(); });

  var menu = $('#btn-menu');
  function fermerMenu() { document.body.classList.remove('menu-ouvert'); menu.setAttribute('aria-expanded', 'false'); }
  menu.addEventListener('click', function () { menu.setAttribute('aria-expanded', String(document.body.classList.toggle('menu-ouvert'))); });
  $('#voile').addEventListener('click', fermerMenu);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fermerMenu(); });
  var racine = document.documentElement;
  $('#btn-theme').addEventListener('click', function () {
    var sombre = racine.dataset.theme ? racine.dataset.theme === 'sombre' : matchMedia('(prefers-color-scheme: dark)').matches;
    racine.dataset.theme = sombre ? 'clair' : 'sombre';
    try { stockage.setItem('plateforme-cours-theme', racine.dataset.theme); } catch (e) { /* thème non gardé */ }
  });
  try { var t0 = stockage.getItem('plateforme-cours-theme'); if (t0) racine.dataset.theme = t0; } catch (e) { /* thème du système */ }
  // Changer de langue recharge la page avec ?lang=… : on garde la même route (#/…) et la progression, et le bouton marche même sans stockage.
  boutonLangue.addEventListener('click', function () {
    var autre = C.autreLangue(C.langue);
    try { stockage.setItem(C.CLE_LANGUE, autre); } catch (e) { /* le paramètre d'adresse suffit */ }
    location.search = '?lang=' + autre;
  });
  $('.evitement').addEventListener('click', function (e) { e.preventDefault(); contenu.focus(); });
  window.addEventListener('hashchange', function () { afficher(); contenu.focus({ preventScroll: true }); });

  /* ---------- Chargement du contenu : un <script> par fichier, dans la langue choisie ---------- */
  var dossier = 'contenu/' + (C.langue === 'fr' ? '' : C.langue + '/');
  function charger(fichiers) {
    return Promise.all(fichiers.map(function (f) {
      return new Promise(function (ok) { var s = document.createElement('script'); s.src = dossier + f + '.js'; s.onload = s.onerror = ok; document.head.appendChild(s); });
    }));
  }
  traduirePage();
  charger(['plan', 'glossaire']).then(function () {
    R = C.registre; plan = R.plan();
    var notions = plan.themes.flatMap(function (t) { return t.notions; });
    return charger(notions.map(function (id) { return 'notions/' + id; }).concat(plan.projets.map(function (id) { return 'projets/' + id + '/projet'; })));
  }).then(function () {
    return charger(R.projets().flatMap(function (p) { return p.chapitres.map(function (c) { return 'projets/' + p.id + '/' + c; }); }));
  }).then(afficher);
})();
