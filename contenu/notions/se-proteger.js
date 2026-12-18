COURS.registre.notion({
  id: 'se-proteger', titre: 'Se protéger soi-même en ligne', synonymes: ['hameçonnage', 'phishing', 'gestionnaire de mots de passe', 'double authentification', 'arnaque'],
  theme: 'securite', niveau: 'débutant', duree: '8 min', avant: ['authentification'],
  resume: 'Tu sauras repérer un message piégé, et protéger tes propres comptes avec deux outils simples.',
  html: String.raw`
<p>Les pirates attaquent rarement les serveurs de face. Il est plus simple de tromper une personne pour qu’elle donne elle-même son mot de passe.</p>
<h2>L’hameçonnage</h2>
<p>Un message imite ta banque, un service de livraison ou un réseau social. Il crée l’urgence (« votre compte sera bloqué ») et mène à une fausse page de connexion. Ce que tu y tapes part chez le pirate.</p>
<ul><li><b>Regarde l’adresse</b> du lien avant de cliquer (sur ordinateur, survole-le : sa vraie adresse s’affiche en bas de la fenêtre), et le nom dans la barre d’adresse : <code>banque-secure-login.example</code> n’est pas ta banque.</li><li><b>Méfie-toi de l’urgence</b> et des demandes inhabituelles : mot de passe, code reçu par SMS, carte bancaire.</li><li><b>Passe par le site officiel</b>, tapé toi-même, plutôt que par le lien du message.</li></ul>
<p>Un vrai service ne te demande jamais ton mot de passe ni un code reçu par SMS, que ce soit par message ou par téléphone.</p>
<h2>Un gestionnaire de mots de passe</h2>
<p>Le vrai danger, c’est le même mot de passe partout : une fuite sur un petit site ouvre tous tes comptes. Un <b>gestionnaire de mots de passe</b> en crée un différent et long pour chaque site, et les retient pour toi. Tu n’en retiens plus qu’un, très solide. En prime, il ne remplit rien sur une fausse page : le nom du site ne correspond pas.</p>
<h2>La double authentification</h2>
<p>Activée, elle demande en plus du mot de passe un code envoyé à ton téléphone ou affiché par une application. Un pirate qui a volé ton mot de passe est arrêté : il lui manque le code. Active-la au moins sur ta messagerie : c’est elle qui permet de réinitialiser tous les autres comptes.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Cliquer sur le lien d’un message urgent.</b> Ouvre plutôt le site officiel toi-même.</li>
<li><b>Donner un code reçu par SMS à quelqu’un qui appelle.</b> C’est la clé de ton compte. Aucun service sérieux ne le demande.</li></ul>`,
  questions: [
    { id: 'indice', q: 'Quel indice doit alerter dans un message ?', choix: ['Un logo bien dessiné', 'Une signature', 'L’urgence et une demande de mot de passe'], bonne: 2, explication: 'L’urgence empêche de réfléchir.' },
    { id: 'gestionnaire', q: 'Quel est le principal avantage d’un gestionnaire de mots de passe ?', choix: ['Un mot de passe différent et long pour chaque site', 'Un site plus rapide', 'Moins de publicités'], bonne: 0, explication: 'Une fuite sur un site n’ouvre plus les autres.' },
    { id: 'code', q: 'Ta banque peut te demander par téléphone le code qu’elle vient de t’envoyer.', vf: false, explication: 'Jamais. Celui qui le demande est un escroc.' }
  ],
  retenir: ['Vérifie l’adresse, méfie-toi de l’urgence, passe par le site officiel.', 'Un mot de passe différent par site, grâce à un gestionnaire.', 'Active la double authentification, d’abord sur ta messagerie.']
});
