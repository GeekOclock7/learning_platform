COURS.registre.notion({
  id: 'trajet-adresse', titre: 'Ce qui se passe quand tu tapes une adresse', synonymes: ['trajet d’une page', 'chargement d’une page', 'rendu'],
  theme: 'web', niveau: 'débutant', duree: '8 min', avant: ['nom-de-domaine', 'http', 'langages-web', 'port'],
  resume: 'Tu sauras raconter, étape par étape, le voyage d’une page entre le serveur et ton écran.',
  html: String.raw`
<p>Tu tapes <code>https://exemple.fr/jeux</code> et tu appuies sur Entrée. En moins d’une seconde, beaucoup de choses se passent. Cette notion relie celles du thème « Web et réseau ».</p>
<h2>Le voyage, étape par étape</h2>
<ol><li><b>Trouver l’adresse IP.</b> Le navigateur demande à un serveur DNS quelle adresse IP correspond à <code>exemple.fr</code>. C’est l’annuaire d’Internet.</li><li><b>Se connecter.</b> Il ouvre une connexion vers cette adresse, sur le port 443, celui de HTTPS.</li><li><b>Sécuriser.</b> Le serveur montre son certificat, et les deux se mettent d’accord sur une clé de chiffrement. Le navigateur le signale près de l’adresse, par un cadenas ou une petite icône.</li><li><b>Demander.</b> Le navigateur envoie une demande HTTP : <code>GET /jeux</code>.</li><li><b>Répondre.</b> Le serveur prépare la page, parfois en lisant une base de données, et renvoie un code (<code>200</code>) avec du HTML.</li><li><b>Compléter.</b> En lisant ce HTML, le navigateur découvre le CSS, le JavaScript et les images : il envoie une demande pour chacun.</li><li><b>Afficher.</b> Il construit la page, applique le style, puis lance le JavaScript, qui peut encore demander des données.</li></ol>
<div class="analogie"><p>C’est comme commander par courrier : tu cherches l’adresse du magasin dans l’annuaire, tu envoies ta commande dans une enveloppe scellée, le colis arrive, puis tu montes le meuble avec la notice.</p></div>
<h2>Où ça peut coincer</h2>
<table><tr><th>Symptôme</th><th>Étape probable</th></tr><tr><td>« Adresse introuvable »</td><td>1, le DNS</td></tr><tr><td>« Connexion refusée » ou très longue</td><td>2, le serveur ou un pare-feu</td></tr><tr><td>Alerte de sécurité</td><td>3, le certificat</td></tr><tr><td>Erreur 404 ou 500</td><td>5, le serveur</td></tr><tr><td>Page sans style ou bouton qui ne marche pas</td><td>6 ou 7, un fichier qui manque ou une erreur JavaScript</td></tr></table>
<p>L’onglet Réseau des outils du navigateur montre tout ce voyage, demande par demande.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Croire qu’une page arrive en une seule fois.</b> Elle arrive en dizaines de morceaux : HTML, CSS, scripts, images.</li>
<li><b>Accuser le site pour « adresse introuvable ».</b> C’est souvent le nom qui est mal écrit, ou le DNS qui ne répond pas.</li></ul>`,
  questions: [
    { id: 'dns', q: 'Quelle est la première étape ?', choix: ['Afficher la page', 'Trouver l’adresse IP grâce au DNS', 'Lancer le JavaScript'], bonne: 1, explication: 'Sans adresse IP, impossible de joindre le serveur.' },
    { id: 'ordre', q: 'Après avoir reçu le HTML, que fait le navigateur ?', choix: ['Il demande le CSS, le JavaScript et les images', 'Il s’arrête', 'Il redemande le DNS'], bonne: 0, explication: 'Chaque fichier est une demande de plus.' },
    { id: 'cadenas', q: 'À quelle étape la connexion devient-elle sécurisée ?', choix: ['Après l’affichage', 'Pendant la demande DNS', 'Quand le serveur montre son certificat'], bonne: 2, explication: 'Avant même d’envoyer la demande de page.' }
  ],
  retenir: ['DNS, connexion, sécurisation, demande, réponse, compléments, affichage.', 'Une page arrive en de nombreux morceaux.', 'Chaque symptôme indique une étape.']
});
