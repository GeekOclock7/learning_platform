COURS.registre.chapitre({
  id: 'langues', projet: 'site-notation', titre: 'Deux langues',
  resume: 'Tu sauras comment le même site existe en français et en anglais sans être écrit deux fois.',
  notions: ['plusieurs-langues', 'adresse-web', 'typescript', 'cache', 'http'],
  exemples: {
    'plusieurs-langues': { section: 'des-textes-par-paires', texte: 'une langue oubliée, signalée avant la mise en ligne.' },
    'adresse-web': { section: 'des-adresses-traduites', texte: 'le classement devient /en/rankings.' },
    'typescript': { section: 'des-textes-par-paires', texte: 'un type qui oblige à remplir les deux langues.' },
    'cache': { section: 'traduire-ce-qu-ecrivent-les-testeurs', texte: 'des paragraphes traduits une seule fois.' },
    'http': { section: 'retenir-la-langue', texte: 'une redirection temporaire, seulement pour une vraie navigation.' }
  },
  html: String.raw`
<h2>Des textes par paires</h2>
<p>Chaque texte de l’écran s’écrit dans les deux langues, côte à côte :</p>
<pre>t({ fr: "Classement", en: "Rankings" })</pre>
<p>TypeScript connaît la forme attendue : un texte <code>fr</code> et un texte <code>en</code>. S’il en manque un, l’erreur apparaît dans l’éditeur, bien avant qu’un visiteur la voie.</p>
<h2>Des adresses traduites</h2>
<p>Le français a l’adresse simple. L’anglais commence par <code>/en/</code>, et les mots de l’adresse sont traduits aussi. Voici un extrait réel :</p>
<pre>export const SLUGS = {
  en: {
    classement: "rankings",
    jeu: "game",
    …</pre>
<p>Pourtant, il n’existe pas de dossier <code>en</code> avec des pages recopiées. Une <b>réécriture</b> transforme <code>/en/rankings</code> en <code>/classement</code> à l’intérieur du serveur, et note que la langue est l’anglais. La même page sert pour les deux.</p>
<h2>Une panne seulement en ligne</h2>
<p>Cette réécriture était d’abord faite par le garde d’entrée. Tout marchait sur l’ordinateur du développeur. En ligne, les pages anglaises donnaient une erreur <code>500</code> : Next.js prenait l’adresse réécrite pour celle d’un autre site.</p>
<p>Déplacée dans la configuration de Next.js, elle marche partout. La leçon : un site en ligne n’est jamais <b>exactement</b> comme celui de ton ordinateur. On vérifie toujours après la mise en ligne.</p>
<h2>Traduire ce qu’écrivent les testeurs</h2>
<p>Les tests et les articles sont écrits en français. À la première visite en anglais, un service les traduit, puis le résultat est gardé en base.</p>
<p>Le texte est découpé en groupes de paragraphes. Si l’auteur corrige une phrase, un seul groupe est retraduit. C’est moins long, et moins cher.</p>
<h2>Retenir la langue</h2>
<p>Le sélecteur de langue retient le choix dans un cookie d’un an, écrit par le navigateur :</p><pre>document.cookie = LANG_COOKIE + "=" + lang + "; path=/; max-age=31536000; samesite=lax";</pre><p>Ce cookie n’est pas <code>HttpOnly</code> : c’est le JavaScript de la page qui l’écrit, et il ne contient rien de secret. Ensuite, le serveur renvoie vers la langue enregistrée, avec un code <b>307</b> (redirection temporaire), mais seulement pour une vraie navigation : l’en-tête <code>sec-fetch-dest</code> vaut alors <code>document</code>. Les préchargements, les images et les appels d’API ne sont pas redirigés.</p>`,
  ateliers: [],
  questions: [
    { id: 'dossier', q: 'Les pages anglaises sont recopiées dans un dossier à part.', vf: false, explication: 'Ce sont les mêmes pages, avec une autre langue.' },
    { id: 'manque', q: 'Comment repère-t-on une traduction oubliée ?', choix: ['TypeScript la signale', 'Un visiteur se plaint', 'On ne peut pas'], bonne: 0, explication: 'Le type demande les deux langues.' },
    { id: 'paragraphe', q: 'Un auteur corrige une phrase d’un long article. Que faut-il retraduire ?', choix: ['Tout le site', 'Le groupe de paragraphes touché', 'Rien'], bonne: 1, explication: 'Le reste est déjà en base.' },
    { id: 'cookie-httponly', q: 'Le cookie de langue doit être <code>HttpOnly</code>.', vf: false, explication: 'Il est écrit par le JavaScript de la page, et ne contient rien de secret.' },
    { id: 'redirige-document', q: 'Pourquoi ne rediriger que si <code>sec-fetch-dest</code> vaut <code>document</code> ?', choix: ['Pour ne pas rediriger les préchargements, images ou appels d’API', 'Pour aller plus vite', 'Pour plaire aux moteurs'], bonne: 0, explication: 'Seule une vraie navigation change de page.' }
  ]
});
