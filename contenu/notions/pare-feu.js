COURS.registre.notion({
  id: 'pare-feu', titre: 'Le pare-feu et la box', synonymes: ['pare-feu', 'firewall', 'ouvrir un port', 'redirection de port', 'routeur'],
  theme: 'exploitation', niveau: 'intermédiaire', duree: '8 min', avant: ['port', 'adresse-ip'],
  resume: 'Tu sauras pourquoi une machine de la maison est invisible depuis Internet, et ce qu’on change en ouvrant un port.',
  html: String.raw`
<p>Un programme écoute sur un port. Qui a le droit de lui parler ? Deux gardiens en décident.</p>
<h2>Le gardien de la machine</h2>
<p>Le <b>pare-feu</b> trie les connexions d’un ordinateur. En général, il laisse <b>sortir</b> les demandes et refuse celles qui <b>entrent</b>, sauf exception. Une règle dit quel port ouvrir, et pour qui.</p>
<h2>Le gardien de la maison</h2>
<p>Ta <b>box</b> contient un <b>routeur</b>, qui relie ton réseau à Internet. Vue de l’extérieur, toute la maison n’a souvent qu’une adresse, celle de la box. Quand une connexion inattendue arrive, la box ne sait pas à quel appareil la donner : elle la refuse.</p>
<div class="analogie"><p>Dans un immeuble, tu peux sortir quand tu veux. Un visiteur inconnu, lui, reste à l’interphone tant que personne ne lui a ouvert.</p></div>
<h2>Trois portées</h2>
<table><tr><th>Le site écoute…</th><th>Qui peut l’ouvrir</th></tr><tr><td>sur <code>localhost</code> seulement</td><td>la machine elle-même</td></tr><tr><td>sur le réseau, avec une règle du pare-feu</td><td>les appareils de la maison</td></tr><tr><td>avec une <b>redirection de port</b> sur la box</td><td>tout Internet</td></tr></table>
<p>Une redirection de port dit à la box : « ce qui arrive sur ce port va à cette machine ». Elle est alors exposée à tout le monde, robots compris. Un <b>tunnel</b> évite cela : la machine appelle elle-même un intermédiaire, par une connexion sortante.</p>`,
  ateliers: [
    { id: 'regles', type: 'javascript', titre: 'Être le gardien', consigne: '<p>Complète <code>laisserEntrer</code> : le port <b>3000</b> est ouvert au réseau <code>"maison"</code> seulement. Tout le reste est refusé.</p>', indice: '<code>return port === 3000 &amp;&amp; reseau === "maison";</code>', depart: 'function laisserEntrer(port, reseau) {\n  return true;\n}\n\nconsole.log(laisserEntrer(3000, "maison"));\nconsole.log(laisserEntrer(3000, "internet"));', solution: 'function laisserEntrer(port, reseau) {\n  return port === 3000 && reseau === "maison";\n}\n\nconsole.log(laisserEntrer(3000, "maison"));\nconsole.log(laisserEntrer(3000, "internet"));', attendu: { tests: [{ expression: 'laisserEntrer(3000, "maison")', vaut: true, message: 'La maison doit pouvoir ouvrir le port 3000.' }, { expression: 'laisserEntrer(3000, "internet")', vaut: false, message: 'Internet ne doit pas entrer.' }, { expression: 'laisserEntrer(22, "maison")', vaut: false, message: 'Les autres ports restent fermés.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Couper le pare-feu « pour voir ».</b> Tu ouvres tout d’un coup. Ajoute plutôt une règle pour un seul port, sur le réseau privé.</li>
<li><b>Oublier une ancienne redirection.</b> Elle reste ouverte des années après l’essai.</li></ul>`,
  questions: [
    { id: 'defaut', q: 'Que fait un pare-feu, en général, avec une connexion entrante inconnue ?', choix: ['Il l’accepte', 'Il la refuse', 'Il la chiffre'], bonne: 1, explication: 'On ajoute une exception seulement si c’est utile.' },
    { id: 'sortie', q: 'Une connexion sortante passe le plus souvent sans réglage.', vf: true, explication: 'C’est ce qu’utilise un tunnel.' },
    { id: 'portee', q: 'Ton site est accessible depuis le téléphone, en Wi-Fi à la maison, mais pas en 4G. Pourquoi ?', choix: ['Il est visible seulement sur le réseau local', 'Le téléphone est trop ancien', 'La page est trop lourde'], bonne: 0, explication: 'En 4G, tu arrives d’Internet : la box refuse.' }
  ],
  retenir: ['Par défaut, on sort librement, et on n’entre pas.', 'Ouvrir un port sur la box expose la machine à tout Internet.', 'Ouvre le moins possible, pour le moins de monde possible.']
});
