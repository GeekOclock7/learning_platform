COURS.registre.notion({
  id: 'envoi-emails', titre: 'Envoyer des e-mails depuis un site', synonymes: ['smtp', 'e-mail', 'mot de passe oublié', 'lien à usage unique'],
  theme: 'securite', niveau: 'intermédiaire', duree: '9 min', avant: ['reglages-secrets', 'port', 'hachage'],
  resume: 'Tu sauras comment un site envoie un message, et protéger un lien de mot de passe oublié.',
  html: String.raw`
<p>« Confirme ton adresse », « Voici ton lien » : beaucoup de sites envoient des messages tout seuls. Ils les confient à un <b>serveur d’envoi</b>, avec un protocole nommé <b>SMTP</b>.</p>
<div class="analogie"><p>Le site écrit la lettre. Le serveur SMTP est le bureau de poste : il l’emporte et la livre.</p></div>
<h2>Les réglages nécessaires</h2>
<ul><li>l’adresse du serveur d’envoi et un port : souvent 465 ou 587 ;</li><li>un identifiant et un mot de passe, gardés dans les réglages secrets ;</li><li>parfois un <b>mot de passe d’application</b> : réservé à ce programme, il s’annule sans toucher au compte.</li></ul>
<p>Pendant le développement, on affiche le message dans le terminal au lieu de l’envoyer. On évite ainsi d’écrire à de vraies personnes par erreur.</p>
<h2>Un lien qui donne un accès</h2>
<p>Le lien « mot de passe oublié » vaut une clé. Il doit donc être :</p>
<ol><li><b>imprévisible</b>, tiré au hasard et très long ;</li><li><b>limité dans le temps</b>, une heure par exemple ;</li><li><b>utilisable une seule fois</b>.</li></ol>
<p>Dans la base, on ne garde que son <b>empreinte</b>. Si la base est volée, les liens restent inutilisables. Une empreinte rapide, comme SHA-256, suffit ici : le lien est trop long pour être deviné, contrairement à un mot de passe.</p>
<h2>Ne rien révéler</h2>
<p>Que l’adresse soit connue ou non, la réponse est la même : « Si un compte existe, un message vient de partir. » Sinon, n’importe qui pourrait savoir qui est inscrit.</p>`,
  ateliers: [
    { id: 'reponse', type: 'javascript', titre: 'Une réponse qui ne trahit rien', consigne: '<p>Le message doit partir seulement si l’adresse est connue, mais la <b>réponse affichée</b> doit toujours être la même. Corrige <code>demander</code>.</p>', indice: 'Sors le <code>return</code> du <code>if</code> : <code>if (inscrits.includes(adresse)) { envoyes.push(adresse); }</code> puis <code>return "Si un compte existe, un message vient de partir.";</code>', depart: 'const inscrits = ["lea@exemple.fr"];\nconst envoyes = [];\n\nfunction demander(adresse) {\n  if (inscrits.includes(adresse)) {\n    envoyes.push(adresse);\n    return "Message envoyé !";\n  }\n  return "Adresse inconnue.";\n}\n\nconsole.log(demander("lea@exemple.fr"));\nconsole.log(demander("inconnu@exemple.fr"));', solution: 'const inscrits = ["lea@exemple.fr"];\nconst envoyes = [];\n\nfunction demander(adresse) {\n  if (inscrits.includes(adresse)) {\n    envoyes.push(adresse);\n  }\n  return "Si un compte existe, un message vient de partir.";\n}\n\nconsole.log(demander("lea@exemple.fr"));\nconsole.log(demander("inconnu@exemple.fr"));', attendu: { tests: [{ expression: 'demander("lea@exemple.fr") === demander("inconnu@exemple.fr")', vaut: true, message: 'Les deux réponses devraient être identiques.' }, { expression: 'envoyes.includes("inconnu@exemple.fr")', vaut: false, message: 'Aucun message ne doit partir vers une adresse inconnue.' }, { expression: 'envoyes.includes("lea@exemple.fr")', vaut: true, message: 'Le message doit toujours partir vers une adresse connue.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Envoyer sans limite.</b> Quelqu’un pourrait faire partir mille messages vers la même personne. Limite le nombre par adresse et par jour.</li>
<li><b>Croire qu’un message envoyé est arrivé.</b> Il peut être refusé ou classé en indésirable. Propose de le renvoyer.</li></ul>`,
  questions: [
    { id: 'role', q: 'Que fait un serveur SMTP ?', choix: ['Il affiche les pages', 'Il achemine les e-mails envoyés', 'Il garde les mots de passe'], bonne: 1, explication: 'C’est le bureau de poste du site.' },
    { id: 'inconnu', q: 'Quelqu’un demande un nouveau mot de passe pour une adresse inconnue. Que répondre ?', choix: ['Le même message que pour une adresse connue', '« Cette adresse n’existe pas »', 'Rien du tout'], bonne: 0, explication: 'On ne révèle pas qui est inscrit.' },
    { id: 'base', q: 'Que garder dans la base pour un lien à usage unique ?', choix: ['Le lien complet', 'Rien', 'Son empreinte'], bonne: 2, explication: 'Une base volée ne donne alors aucun lien utilisable.' }
  ],
  retenir: ['Le site écrit, le serveur SMTP achemine.', 'Un lien d’accès : long, limité dans le temps, utilisable une fois.', 'La même réponse, que l’adresse soit connue ou non.']
});
