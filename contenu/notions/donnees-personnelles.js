COURS.registre.notion({
  id: 'donnees-personnelles', titre: 'Protéger les données personnelles', synonymes: ['rgpd', 'vie privée', 'pseudonymisation', 'minimisation', 'conservation'],
  theme: 'communaute', niveau: 'intermédiaire', duree: '9 min', avant: ['hachage', 'base-de-donnees'],
  resume: 'Tu sauras décider quelles informations garder, sous quelle forme et combien de temps.',
  html: String.raw`
<p>Une <b>donnée personnelle</b> se rapporte à une personne qu’on peut reconnaître : un nom, une adresse e-mail, mais aussi souvent une adresse IP. En Europe, une loi encadre leur usage : le <b>RGPD</b>. Cette fiche donne des bases, pas un conseil juridique.</p>
<h2>La meilleure donnée est celle qu’on n’a pas</h2>
<p>Avant d’ajouter une case à un formulaire, demande-toi à quoi elle sert. Ce que tu ne gardes pas ne peut pas être volé. Ce principe s’appelle la <b>minimisation</b>.</p>
<div class="analogie"><p>Au vestiaire, on te donne un numéro de cintre. Personne ne te demande ton adresse pour garder un manteau.</p></div>
<h2>Compter sans reconnaître</h2>
<p>Pour savoir si un visiteur est déjà venu aujourd’hui, pas besoin de son adresse IP. On garde une <b>empreinte</b>, calculée avec un secret. Elle permet de dire « c’est la même », sans afficher l’adresse. On parle de <b>pseudonymisation</b>.</p>
<p>Si le secret change chaque jour et que l’ancien est effacé, on ne peut plus relier la visite d’hier à celle d’aujourd’hui.</p>
<h2>Attention aux fausses garanties</h2>
<p>Une empreinte <b>sans</b> secret protège mal une adresse IP : il y en a un nombre limité, et un programme peut toutes les essayer. Et une donnée pseudonymisée reste à protéger, car le secret permet encore de faire le lien.</p>
<h2>Prévoir la fin</h2>
<ul><li>Fixe une <b>durée</b> : l’effacement doit se faire tout seul ;</li><li>explique dans une page ce que tu gardes, pourquoi et combien de temps ;</li><li>permets à chacun de voir, corriger et supprimer ce qui le concerne.</li></ul>
<h2>Les pages légales</h2>
<p>Un site public affiche en général trois pages, liées depuis le bas de chaque page :</p>
<ul><li><b>les mentions légales</b> : qui édite le site, qui l’héberge, comment le contacter ;</li><li><b>la politique de confidentialité</b> : quelles données sont gardées, pourquoi, combien de temps, qui les reçoit, et comment exercer ses droits ;</li><li><b>les conditions d’utilisation</b> : les règles pour les membres, par exemple sur les commentaires.</li></ul>
<p>Une date de mise à jour visible montre que le texte suit l’évolution du site. Si une page est traduite, on précise quelle version fait foi.</p>`,
  ateliers: [
    { id: 'effacer', type: 'javascript', titre: 'Respecter la durée', consigne: '<p>Complète <code>nettoyer</code> : garde seulement les visites de <b>30 jours ou moins</b>. <code>jour</code> est le numéro du jour de la visite.</p>', indice: '<code>return visites.filter(v =&gt; aujourdhui - v.jour &lt;= 30);</code>', depart: 'const visites = [\n  { empreinte: "a1", jour: 10 },\n  { empreinte: "b2", jour: 75 },\n  { empreinte: "c3", jour: 98 }\n];\n\nfunction nettoyer(visites, aujourdhui) {\n  return visites;\n}\n\nconsole.log(nettoyer(visites, 100));', solution: 'const visites = [\n  { empreinte: "a1", jour: 10 },\n  { empreinte: "b2", jour: 75 },\n  { empreinte: "c3", jour: 98 }\n];\n\nfunction nettoyer(visites, aujourdhui) {\n  return visites.filter(v => aujourdhui - v.jour <= 30);\n}\n\nconsole.log(nettoyer(visites, 100));', attendu: { tests: [{ expression: 'nettoyer(visites, 100).map(v => v.empreinte).join()', vaut: 'b2,c3', message: 'Au jour 100, il doit rester b2 et c3.' }, { expression: 'nettoyer([{ empreinte: "x", jour: 70 }], 100).length', vaut: 1, message: '30 jours pile : la visite est encore gardée.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Tout garder « au cas où ».</b> Plus tu gardes, plus une fuite fait de dégâts.</li>
<li><b>Oublier les copies.</b> Une donnée effacée du site peut rester dans les sauvegardes et les journaux. Prévois aussi leur durée.</li></ul>`,
  questions: [
    { id: 'minimum', q: 'Tu envoies une lettre d’information. De quoi as-tu besoin ?', choix: ['De l’adresse e-mail', 'De la date de naissance', 'Du numéro de téléphone'], bonne: 0, explication: 'Le reste ne sert pas à l’envoi.' },
    { id: 'ip', q: 'Pourquoi ajouter un secret à l’empreinte d’une adresse IP ?', choix: ['Pour la raccourcir', 'Pour qu’on ne puisse pas la retrouver en essayant toutes les adresses', 'Pour l’afficher'], bonne: 1, explication: 'Le nombre d’adresses possibles est limité.' },
    { id: 'duree', q: 'Une durée de conservation devrait être appliquée automatiquement.', vf: true, explication: 'Sinon, on oublie, et les données s’accumulent.' }
  ],
  retenir: ['Ne demande que ce qui sert vraiment.', 'Une empreinte avec un secret permet de compter sans afficher.', 'Chaque donnée a une date de fin.']
});
