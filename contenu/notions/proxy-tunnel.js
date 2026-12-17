COURS.registre.notion({
  id: 'proxy-tunnel', titre: 'Proxy et tunnel', synonymes: ['proxy', 'reverse proxy', 'tunnel', 'cloudflare', 'certificat'],
  theme: 'exploitation', niveau: 'intermédiaire', duree: '9 min', avant: ['http', 'nom-de-domaine', 'port'],
  resume: 'Tu sauras comment un site installé chez soi peut être visible sur Internet sans ouvrir sa maison à tous.',
  html: String.raw`
<p>Chez toi, la box laisse sortir les demandes, mais bloque celles qui arrivent de l’extérieur. C’est une bonne protection. Alors comment montrer au monde un site installé à la maison ?</p>
<h2>Ouvrir un port</h2>
<p>On peut demander à la box de laisser entrer les visites vers une machine. C’est simple, mais l’adresse de la maison devient visible et la machine reçoit directement toutes les attaques.</p>
<h2>Passer par un intermédiaire</h2>
<p>Un <b>proxy</b> est un intermédiaire. Placé devant un site, on l’appelle <b>proxy inverse</b>, <i>reverse proxy</i> en anglais. Les visiteurs parlent au proxy, qui transmet au site et rapporte la réponse.</p>
<div class="analogie"><p>Dans un hôtel, tu demandes la personne de la chambre 12 à la réception. La réception l’appelle et te répond. Tu ne sais pas où est la chambre, et les importuns restent à l’accueil.</p></div>
<p>Il peut aussi garder des copies des fichiers souvent demandés, filtrer les attaques et s’occuper de HTTPS.</p>
<p>Pour le site, toutes les visites semblent alors venir du proxy. Celui-ci ajoute donc l’adresse du visiteur dans un en-tête, souvent nommé <code>X-Forwarded-For</code>. Le site ne doit le croire que s’il est vraiment derrière ce proxy : sinon, n’importe qui pourrait l’écrire.</p>
<h2>Le tunnel</h2>
<p>Reste la box, qui bloque les entrées. L’astuce : c’est la machine de la maison qui <b>appelle</b> l’intermédiaire et garde la ligne ouverte. Comme l’appel part de l’intérieur, la box l’accepte. Les visites passent ensuite par cette ligne : c’est un <b>tunnel</b>. Cloudflare propose ce service.</p>
<pre>Visiteur → intermédiaire ⇄ tunnel ⇄ machine à la maison</pre>
<h2>Le certificat</h2>
<p>Pour HTTPS, il faut prouver que le site est bien celui qu’il prétend être. Un <b>certificat</b> est une carte d’identité, délivrée par un organisme reconnu par les navigateurs. L’intermédiaire peut s’en charger.</p>
<h2>Lire une panne</h2>
<p>Un code <code>502</code> veut souvent dire : « l’intermédiaire marche, mais le site derrière lui ne répond pas correctement ». Le problème est alors chez toi, pas chez le visiteur.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Croire que tout est protégé.</b> Le tunnel amène aussi les visiteurs jusqu’au site. Les mots de passe et les contrôles restent indispensables.</li>
<li><b>Voir partout la même adresse.</b> Le site reçoit toutes les visites de l’intermédiaire. Pour connaître le vrai visiteur, il lit une information ajoutée par celui-ci, et ne doit la croire que si elle vient bien de lui.</li></ul>`,
  questions: [
    { id: 'tunnel', q: 'Pourquoi la box accepte-t-elle le tunnel ?', choix: ['Parce qu’il est ouvert depuis l’intérieur', 'Parce qu’il est gratuit', 'Parce que la box est éteinte'], bonne: 0, explication: 'La box laisse sortir les connexions. C’est la machine de la maison qui appelle.' },
    { id: 'p502', q: 'Un site derrière un proxy affiche 502. Où chercher d’abord ?', choix: ['Dans l’ordinateur du visiteur', 'Du côté du site, derrière le proxy', 'Dans le moteur de recherche'], bonne: 1, explication: 'Le proxy a bien reçu la visite, mais n’obtient pas de bonne réponse du site.' },
    { id: 'certificat', q: 'À quoi sert un certificat ?', choix: ['À prouver l’identité du site', 'À accélérer la page', 'À garantir que le site est honnête'], bonne: 0, explication: 'Il prouve le nom du site, pas la bonne foi de son propriétaire.' }
  ],
  retenir: ['Un proxy reçoit les visites à la place du site.', 'Un tunnel part de l’intérieur : aucun port à ouvrir.', '502 : l’intermédiaire marche, le site derrière non.']
});
