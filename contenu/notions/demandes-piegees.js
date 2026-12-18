COURS.registre.notion({
  id: 'demandes-piegees', titre: 'Se méfier des demandes piégées', synonymes: ['csrf', 'ssrf', 'fixation de session', 'énumération de comptes'],
  theme: 'securite', niveau: 'avancé', duree: '8 min', avant: ['session-cookie', 'http', 'limiter-essais'],
  resume: 'Tu sauras reconnaître les pièges qui détournent un navigateur ou un serveur honnête.',
  html: String.raw`
<p>Certaines attaques ne cassent rien. Elles font agir quelqu’un d’honnête à la place de l’attaquant.</p>
<h2>Utiliser ton navigateur : le CSRF</h2>
<p>Tu es connecté à ta boutique. Dans un autre onglet, une page piégée envoie en cachette une demande à cette boutique. Ton navigateur pourrait y joindre ton cookie, et la boutique croirait que c’est toi.</p>
<div class="analogie"><p>Quelqu’un glisse une feuille dans la pile de documents que tu signes sans les relire. La signature est vraie, mais tu n’as rien voulu.</p></div>
<p>Deux défenses : le réglage <code>sameSite</code> du cookie, qui évite de le joindre aux demandes venues d’un autre site, et un <b>code secret</b> placé dans chaque formulaire, que la page piégée ne peut pas connaître.</p>
<h2>Utiliser ton serveur : le SSRF</h2>
<p>Ton serveur télécharge une image dont le visiteur donne l’adresse. Et si cette adresse est <code>http://localhost/admin</code> ? Le serveur a accès à des pages internes, que le visiteur ne peut pas atteindre. On refuse donc les adresses internes, et on ne suit pas les redirections sans les vérifier.</p>
<h2>Te prêter un numéro de session</h2>
<p>L’attaquant te fait utiliser un numéro de session qu’il connaît déjà. Tu te connectes, et il est connecté aussi. La parade : le serveur donne un <b>nouveau numéro</b> à chaque connexion.</p>
<h2>Apprendre en observant</h2>
<p>« Ce compte n’existe pas » apprend quels comptes existent. Une réponse plus rapide le trahit aussi. D’où une règle : même message et même durée dans tous les cas, comme dans <a href="#/notion/limiter-essais">Limiter les essais</a>. Les détails techniques d’une erreur restent dans le journal.</p>
<h2>La redirection qui envoie ailleurs</h2>
<p>Après la connexion, beaucoup de sites renvoient vers la page d’où l’on venait : <code>/connexion?retour=/compte</code>. Si le site accepte n’importe quelle adresse, un pirate envoie un lien <code>…?retour=https://site-pirate.example</code> : la personne se connecte sur le vrai site, puis atterrit chez lui sans s’en rendre compte. C’est une <b>redirection ouverte</b>. La parade : n’accepter qu’un chemin du site lui-même, qui commence par une seule barre <code>/</code>.</p>
<h2>Ce que la requête raconte</h2>
<p>Tout ce qui arrive dans une requête est écrit par celui qui l’envoie, en-têtes compris. L’en-tête <code>Host</code> dit à quel site la requête s’adresse, mais n’importe qui peut y mettre autre chose. Un lien envoyé par e-mail, comme un lien de nouveau mot de passe, se construit donc avec l’adresse du site écrite dans ses réglages, jamais avec <code>Host</code>. Sinon le lien, et le jeton qu’il contient, pourraient partir chez un pirate.</p>`,
  ateliers: [
    { id: 'interne', type: 'javascript', titre: 'Refuser une adresse interne', consigne: '<p>Complète <code>acceptable</code> : seules les adresses en <code>https:</code> qui ne visent pas <code>localhost</code> sont acceptées. <code>new URL</code> découpe l’adresse pour toi.</p>', indice: '<code>return u.protocol === "https:" &amp;&amp; u.hostname !== "localhost";</code>', depart: 'function acceptable(adresse) {\n  const u = new URL(adresse);\n  return true;\n}\n\nconsole.log(acceptable("https://exemple.fr/photo.png"));\nconsole.log(acceptable("http://localhost/admin"));', solution: 'function acceptable(adresse) {\n  const u = new URL(adresse);\n  return u.protocol === "https:" && u.hostname !== "localhost";\n}\n\nconsole.log(acceptable("https://exemple.fr/photo.png"));\nconsole.log(acceptable("http://localhost/admin"));', attendu: { tests: [{ expression: 'acceptable("https://exemple.fr/photo.png")', vaut: true, message: 'Une image publique en HTTPS devrait être acceptée.' }, { expression: 'acceptable("https://localhost/admin")', vaut: false, message: 'localhost doit être refusé, même en HTTPS.' }, { expression: 'acceptable("http://exemple.fr/photo.png")', vaut: false, message: 'Une adresse en HTTP simple doit être refusée.' }] }, bravo: 'Un vrai contrôle va plus loin : il refuse aussi les adresses privées du réseau et vérifie chaque redirection.' }
  ],
  pieges: String.raw`<ul><li><b>Modifier des données avec une demande <code>GET</code>.</b> Une simple image piégée peut la déclencher. <code>GET</code> doit seulement lire.</li>
<li><b>Croire qu’un utilisateur connecté a voulu chaque demande.</b> Son navigateur a pu être utilisé à son insu.</li></ul>`,
  questions: [
    { id: 'csrf', q: 'Dans une attaque CSRF, qui envoie la demande ?', choix: ['Le navigateur de la victime', 'Le serveur de l’attaquant', 'Personne'], bonne: 0, explication: 'Il peut y joindre le cookie de la victime.' },
    { id: 'ssrf', q: 'Un visiteur donne <code>http://localhost/admin</code> comme adresse d’image. Que doit faire le serveur ?', choix: ['La télécharger', 'La mettre en cache', 'La refuser'], bonne: 2, explication: 'C’est une adresse interne, que le visiteur ne devrait pas atteindre.' },
    { id: 'erreurs', q: 'Quel message montrer après une connexion ratée ?', choix: ['« Ce compte n’existe pas »', '« Identifiants incorrects »', '« Mot de passe presque bon »'], bonne: 1, explication: 'Il n’apprend rien sur l’existence du compte.' }
  ],
  retenir: ['Un navigateur honnête peut être utilisé contre son propriétaire.', 'Un serveur refuse les adresses internes données par un visiteur.', 'Les messages d’erreur ne doivent rien apprendre à un attaquant.']
});
