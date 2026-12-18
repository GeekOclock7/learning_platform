COURS.registre.notion({
  id: 'delai-depasse', titre: 'Ne pas attendre indéfiniment', synonymes: ['délai', 'timeout', 'AbortController', 'abandonner une requête'],
  theme: 'programmation', niveau: 'avancé', duree: '7 min', avant: ['asynchrone', 'gerer-erreurs'],
  resume: 'Tu sauras fixer une limite de temps à une demande, pour qu’un service lent ne bloque pas tout.',
  html: String.raw`
<p>Un programme demande une page à un autre site. Ce site est en panne et ne répond jamais. Sans limite, le programme attend… pour toujours. Toute la suite est bloquée.</p>
<p>La règle : toute demande vers l’extérieur a un <b>délai maximum</b>. Passé ce délai, on abandonne et on traite l’échec.</p>
<h2>Avec fetch</h2>
<pre>try {
  const reponse = await fetch(adresse, { signal: AbortSignal.timeout(5000) });
  // … utiliser la réponse
} catch (erreur) {
  console.log("Pas de réponse en 5 secondes, on passe.");
}</pre>
<p><code>AbortSignal.timeout(5000)</code> coupe la demande au bout de 5 000 millisecondes. <code>fetch</code> lève alors une erreur, rattrapée par <code>catch</code>.</p>
<h2>Annuler soi-même</h2>
<p>Un <code>AbortController</code> donne un bouton d’arrêt : <code>controleur.abort()</code> coupe toutes les demandes qui ont reçu son <code>signal</code>. Utile quand la personne quitte la page, ou tape une nouvelle recherche avant la fin de la précédente.</p>
<h2>Réessayer, mais pas trop</h2>
<p>Après un échec, on peut réessayer, en attendant un peu plus à chaque fois : 1 s, puis 2 s, puis 4 s. Et on s’arrête après quelques essais, pour ne pas assommer un service déjà en difficulté.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Ne mettre aucun délai.</b> Un seul service bloqué peut figer tout ton programme.</li>
<li><b>Réessayer en boucle, tout de suite.</b> Tu ajoutes de la charge au service en panne, et tu risques d’être bloqué.</li></ul>`,
  questions: [
    { id: 'pourquoi', q: 'Pourquoi fixer un délai à une demande ?', choix: ['Pour aller plus vite', 'Pour ne pas rester bloqué si le service ne répond pas', 'Pour économiser du disque'], bonne: 1, explication: 'Passé le délai, on traite l’échec et on continue.' },
    { id: 'abort', q: 'Que fait <code>AbortSignal.timeout(5000)</code> ?', choix: ['Il coupe la demande après 5 secondes', 'Il attend 5 secondes avant de commencer', 'Il répète la demande 5 fois'], bonne: 0, explication: 'La demande lève alors une erreur.' },
    { id: 'reessayer', q: 'Après un échec, il faut réessayer tout de suite et sans fin.', vf: false, explication: 'On espace les essais, et on s’arrête après quelques-uns.' }
  ],
  retenir: ['Toute demande vers l’extérieur a un délai maximum.', '<code>AbortSignal.timeout</code> et <code>AbortController</code> coupent une demande.', 'Réessayer en espaçant, puis abandonner.']
});
