COURS.registre.notion({
  id: 'client-serveur', titre: 'Client et serveur', synonymes: ['client', 'serveur', 'navigateur'],
  theme: 'web', niveau: 'débutant', duree: '7 min', avant: ['programme'],
  resume: 'Tu sauras ce qui se passe entre ton appareil et un site quand tu ouvres une page.',
  html: String.raw`
<p>Ouvrir un site, c’est faire parler deux programmes à travers un <a href="#/glossaire/reseau">réseau</a> :</p>
<ul><li>le <b>client</b> demande quelque chose. Pour un site, c’est ton <b>navigateur</b> : Chrome, Firefox, Edge ou Safari ;</li>
<li>le <b>serveur</b> attend les demandes et y répond.</li></ul>
<div class="analogie"><p>Au restaurant, tu commandes et la cuisine prépare. Toi, tu es le client. La cuisine est le serveur informatique : elle attend les commandes et renvoie les plats. Elle peut servir beaucoup de tables.</p></div>
<h2>Étape par étape</h2>
<ol><li>Tu cliques sur un lien.</li><li>Ton navigateur envoie une demande, appelée <b>requête</b>.</li>
<li>Le serveur la reçoit, cherche ou prépare la page.</li><li>Il renvoie une <b>réponse</b>.</li><li>Ton navigateur l’affiche.</li></ol>
<p>Tout cela prend souvent moins d’une seconde.</p>
<h2>Un serveur est d’abord un programme</h2>
<p>Le mot « serveur » désigne aussi la machine où tourne ce programme. Elle n’est pas forcément grosse : un vieux PC portable peut suffire pour un petit site. Mais elle doit rester allumée et connectée, sinon personne ne répond.</p>
<div class="note"><p>Un même programme peut jouer les deux rôles. Un serveur qui demande la météo à un autre serveur est, à ce moment-là, un client.</p></div>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>« Le site ne marche pas » a plusieurs causes.</b> Le problème peut venir de ton appareil, du réseau ou du serveur. Ouvrir un autre site aide à savoir lequel.</li>
<li><b>Ces cours n’ont pas de serveur.</b> Ton navigateur lit directement les fichiers sur ton ordinateur. C’est pourquoi ils marchent sans connexion.</li></ul>`,
  questions: [
    { id: 'role', q: 'Quel est le rôle du serveur ?', choix: ['Attendre des demandes et y répondre', 'Afficher la page sur ton écran', 'Accélérer ta connexion'], bonne: 0, explication: 'L’affichage est le travail du client, c’est-à-dire du navigateur.' },
    { id: 'client', q: 'Quand tu lis un site sur ton téléphone, quel est le client ?', choix: ['Le propriétaire du site', 'Le navigateur du téléphone', 'La machine qui contient le site'], bonne: 1, explication: 'En informatique, le client est le programme qui demande. Ici, c’est ton navigateur.' },
    { id: 'machine', q: 'Un serveur est toujours une très grosse machine.', vf: false, explication: 'C’est avant tout un programme qui attend des demandes. Il peut tourner sur un petit ordinateur.' }
  ],
  retenir: ['Le client demande, le serveur répond.', 'Ton navigateur est un client.', 'Un serveur est d’abord un programme qui attend des demandes.']
});
