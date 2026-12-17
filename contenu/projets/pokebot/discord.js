COURS.registre.chapitre({
  id: 'discord', projet: 'pokebot', titre: 'Le bot Discord',
  resume: 'Tu sauras comment une bonne affaire fait sonner ton téléphone, et ce qui se passe quand tu cliques.',
  notions: ['bot', 'authentification', 'evenement'],
  exemples: {
    bot: { section: 'un-bot-plutot-qu-un-webhook', texte: 'il envoie des alertes, mais répond aussi à des commandes.' },
    evenement: { section: 'reagir-a-un-clic', texte: 'un bouton Discord s’écoute comme un bouton de page web.' },
    authentification: { section: 'qui-a-clique', texte: 'le bot vérifie les droits avant d’agir.' }
  },
  html: String.raw`
<h2>Un bot plutôt qu’un webhook</h2>
<p>PokéBot envoie des alertes dans plusieurs salons, mais il répond aussi à deux commandes : <code>/cote</code> donne le prix d’une carte, <code>/manque</code> liste les cartes qui manquent à un objectif. Un webhook ne sait qu’envoyer ; il fallait donc un bot.</p>
<p>À la connexion, il annonce ce qu’il veut recevoir de Discord. Ici, seulement la liste des salons. Il ne demande <b>pas</b> à lire les messages des membres : il n’en a pas besoin.</p>
<h2>Une alerte claire</h2>
<p>Un message peut être mis en forme avec un titre, une image et une couleur. Discord appelle cela un <i>embed</i>. Le code le construit étape par étape :</p>
<pre>const embed = new EmbedBuilder()
  .setTitle(name)
  .setURL(alert.url)
  .setDescription(prix + verdict);</pre>
<p>Cette mise en forme est écrite dans une seule fonction, utilisée partout. Toutes les alertes se ressemblent, et un changement se fait à un seul endroit.</p>
<h2>Réagir à un clic</h2>
<pre>discordClient.on('interactionCreate', handleVintedTransferButton);</pre>
<p>Tu reconnais l’idée d’<code>addEventListener</code> : « quand quelqu’un agit, lance cette fonction ». Chaque bouton porte une étiquette invisible, comme <code>vinted_transfer_42</code>. Au clic, le bot lit le numéro 42, retrouve l’alerte dans la base et la déplace dans le bon salon.</p>
<h2>Qui a cliqué ?</h2>
<p>Toute personne qui voit le message voit aussi le bouton. Le bot contrôle donc ses droits <b>au moment du clic</b>. Les réponses aux commandes sont visibles seulement par la personne qui les a demandées.</p>
<h2>Trois secondes pour répondre</h2>
<p>Discord attend une réponse en 3 secondes, sinon il affiche une erreur. Le bot répond donc tout de suite « je réfléchis », fait son travail, puis complète son message. C’est une bonne habitude partout : montrer vite que la demande est arrivée.</p>
<h2>Des alertes en double</h2>
<p>Si PokéBot tourne sur deux machines à la fois, le bot est connecté deux fois et tout arrive en double. La règle du projet est stricte : <b>une seule machine à la fois</b>.</p>`,
  ateliers: [{ id: 'etiquette', type: 'javascript', titre: 'Lire l’étiquette d’un bouton', consigne: '<p>L’étiquette <code>transfert_42</code> contient un numéro. Complète <code>numero</code> pour renvoyer ce numéro <b>sous forme de nombre</b>, ou <code>null</code> si l’étiquette ne commence pas par <code>transfert_</code>.</p>',
    indice: '<code>split("_")</code> découpe un texte à chaque tiret bas : <code>"transfert_42".split("_")</code> donne <code>["transfert", "42"]</code>. <code>Number("42")</code> donne le nombre 42.',
    depart: 'function numero(etiquette) {\n  if (!etiquette.startsWith("transfert_")) {\n    return null;\n  }\n  return 0;\n}\n\nconsole.log(numero("transfert_42"));', solution: 'function numero(etiquette) {\n  if (!etiquette.startsWith("transfert_")) {\n    return null;\n  }\n  return Number(etiquette.split("_")[1]);\n}\n\nconsole.log(numero("transfert_42"));',
    attendu: { tests: [{ expression: 'numero("transfert_42")', vaut: 42, message: 'transfert_42 devrait donner le nombre 42.' }, { expression: 'numero("transfert_7")', vaut: 7, message: 'transfert_7 devrait donner 7.' }, { expression: 'numero("autre_42")', vaut: null, message: 'Une autre étiquette devrait donner null.' }] } }],
  questions: [
    { id: 'pourquoi', q: 'Pourquoi un bot et pas un webhook ?', choix: ['Parce qu’il faut répondre à des commandes', 'Parce que c’est moins cher', 'Parce que Discord interdit les webhooks'], bonne: 0, explication: 'Un webhook envoie seulement.' },
    { id: 'lecture', q: 'Le bot ne demande pas à lire les messages des membres. Pourquoi est-ce bien ?', choix: ['Il consomme moins d’encre', 'Il n’en a pas besoin : moins de droits, moins de risques', 'C’est une erreur'], bonne: 1, explication: 'On demande seulement les droits utiles.' },
    { id: 'reflechis', q: 'Pourquoi répondre d’abord « je réfléchis » ?', choix: ['Pour respecter le délai de 3 secondes', 'Pour faire une blague', 'Pour compter les clics'], bonne: 0, explication: 'Le vrai résultat remplace ensuite ce premier message.' }
  ]
});
