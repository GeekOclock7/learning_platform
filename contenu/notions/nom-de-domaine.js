COURS.registre.notion({
  id: 'nom-de-domaine', titre: 'Le nom de domaine', synonymes: ['domaine', 'dns', 'sous-domaine'],
  theme: 'web', niveau: 'débutant', duree: '7 min', avant: ['adresse-ip'],
  resume: 'Tu sauras comment un nom comme exemple.fr mène à la bonne machine.',
  html: String.raw`
<p>Une adresse IP est difficile à retenir. On utilise donc un <b>nom de domaine</b>, comme <code>exemple.fr</code>.</p>
<p>Les machines, elles, ont toujours besoin de l’adresse IP. Un service fait la traduction : le <b>DNS</b>.</p>
<div class="analogie"><p>Dans ton téléphone, tu choisis « Léa » et il compose le numéro. Le DNS est le carnet d’adresses d’Internet : tu donnes un nom, il donne l’adresse IP.</p></div>
<h2>Ce qui se passe</h2>
<ol><li>Tu tapes <code>exemple.fr</code>.</li><li>Ton navigateur demande au DNS l’adresse IP de ce nom.</li><li>Le DNS répond, par exemple, <code>192.0.2.10</code>.</li><li>Ton navigateur envoie sa demande à cette machine.</li></ol>
<h2>Lire un nom</h2>
<p>Un nom se lit <b>de droite à gauche</b>. Prenons <code>cours.exemple.fr</code> :</p>
<ul><li><code>fr</code> est la terminaison, choisie dans une liste : <code>com</code>, <code>org</code>… ;</li><li><code>exemple</code> est le nom choisi par le propriétaire ;</li>
<li><code>cours</code> est un <b>sous-domaine</b>. Le propriétaire de <code>exemple.fr</code> peut en créer autant qu’il veut, sans les acheter.</li></ul>
<p>Le DNS peut aussi répondre par un <b>autre nom</b> au lieu d’une adresse IP. Cet alias s’appelle un <b>CNAME</b>. C’est comme une poste qui fait suivre le courrier : si l’adresse finale change, l’alias reste valable.</p>
<p>Un nom de domaine se loue, en général à l’année, auprès d’une entreprise spécialisée. S’il n’est pas renouvelé, quelqu’un d’autre peut le prendre.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Les faux sites.</b> <code>mabanque.exemple.fr</code> appartient à <code>exemple.fr</code>, pas à ta banque. Regarde toujours la fin du nom, juste avant le premier <code>/</code>.</li>
<li><b>Un changement n’est pas immédiat.</b> Les réponses du DNS sont gardées un moment en mémoire. Une modification peut mettre de quelques minutes à un ou deux jours à être vue partout.</li></ul>`,
  questions: [
    { id: 'dns', q: 'À quoi sert le DNS ?', choix: ['À dessiner la page', 'À trouver l’adresse IP qui correspond à un nom', 'À protéger les mots de passe'], bonne: 1, explication: 'C’est l’annuaire d’Internet : un nom en entrée, une adresse IP en sortie.' },
    { id: 'sous', q: 'Dans <code>blog.exemple.fr</code>, quel est le sous-domaine ?', choix: ['<code>blog</code>', '<code>exemple</code>', '<code>fr</code>'], bonne: 0, explication: 'Il est placé devant le nom principal, <code>exemple.fr</code>.' },
    { id: 'arnaque', q: 'À qui appartient <code>impots.site-cadeau.fr</code> ?', choix: ['Au service des impôts', 'Au propriétaire de <code>site-cadeau.fr</code>', 'À personne'], bonne: 1, explication: 'On lit de droite à gauche. Tout propriétaire peut créer un sous-domaine avec le mot de son choix.' }
  ],
  retenir: ['Un nom de domaine est un nom facile à retenir pour joindre une machine.', 'Le DNS traduit ce nom en adresse IP.', 'Un nom se lit de droite à gauche : c’est la fin qui indique le propriétaire.']
});
