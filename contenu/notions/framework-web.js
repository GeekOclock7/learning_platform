COURS.registre.notion({
  id: 'framework-web', titre: 'Next.js : un site complet autour de React', synonymes: ['next.js', 'nextjs', 'full-stack', 'rendu côté serveur', 'SSR', 'action serveur'],
  theme: 'page-web', niveau: 'avancé', duree: '10 min', avant: ['react', 'nodejs', 'adresse-web', 'typescript'],
  resume: 'Tu sauras relier un fichier à son adresse et dire si un code tourne sur le serveur ou dans le navigateur.',
  html: String.raw`
<p>React dessine l’écran. Un site a aussi besoin d’adresses, d’un serveur, de formulaires et d’une base de données. Un <b>framework</b> comme <b>Next.js</b> fournit l’ensemble, déjà organisé.</p>
<div class="analogie"><p>React donne des briques. Next.js donne le plan de la maison, avec l’eau et l’électricité déjà prévues.</p></div>
<h2>Un dossier, une adresse</h2>
<table><tr><th>Fichier</th><th>Adresse</th></tr><tr><td><code>app/page.tsx</code></td><td><code>/</code></td></tr><tr><td><code>app/contact/page.tsx</code></td><td><code>/contact</code></td></tr><tr><td><code>app/livres/[id]/page.tsx</code></td><td><code>/livres/1</code>, <code>/livres/2</code>…</td></tr><tr><td><code>app/api/livres/route.ts</code></td><td><code>/api/livres</code>, qui renvoie des données</td></tr></table>
<p>Les crochets désignent une partie variable. L’extension <code>.tsx</code> veut dire : TypeScript avec des balises. Un fichier <code>layout.tsx</code> contient ce qui entoure toutes les pages, comme le menu.</p>
<h2>Sur le serveur ou dans le navigateur ?</h2>
<table><tr><th></th><th>Composant serveur</th><th>Composant client</th></tr><tr><td>Où il tourne</td><td>sur le serveur</td><td>aussi dans le navigateur</td></tr><tr><td>Ce qu’il peut faire</td><td>lire la base, garder un secret</td><td>réagir aux clics</td></tr><tr><td>Comment le choisir</td><td>par défaut</td><td>avec la ligne <code>"use client"</code></td></tr></table>
<p>Un composant serveur envoie une page déjà prête. Le navigateur reçoit donc moins de code, et la page s’affiche plus vite.</p>
<h2>Enregistrer un formulaire</h2>
<p>Une <b>action serveur</b>, marquée <code>"use server"</code>, est une fonction appelée depuis un formulaire, mais exécutée sur le serveur. N’importe qui peut essayer de l’appeler. Elle doit donc vérifier elle-même qui fait la demande.</p>
<h2>Fabriquer avant de servir</h2>
<p><code>next dev</code> sert pendant l’écriture. <code>next build</code> prépare une version optimisée, et <code>next start</code> la met en service.</p>
<h2>Garder une page à jour</h2>
<p>Next.js peut fabriquer une page une fois et la servir à tous. Après un changement, <code>revalidatePath("/livres")</code> demande de refaire cette page. <code>dynamic = "force-dynamic"</code> la refait à chaque visite.</p>
<h2>Avant la page</h2>
<p>Un fichier peut s’exécuter avant chaque page, pour rediriger ou vérifier une connexion. Il peut aussi faire une <b>réécriture</b> : le visiteur voit une adresse, et le serveur en utilise une autre en interne. Ce n’est pas une redirection, car l’adresse affichée ne change pas.</p>`,
  ateliers: [
    { id: 'adresse', type: 'javascript', titre: 'Du fichier à l’adresse', consigne: '<p>Complète <code>adresseDe</code> : elle enlève <code>app</code> au début et <code>/page.tsx</code> à la fin. Si rien ne reste, c’est l’accueil : <code>/</code>.</p>', indice: '<code>const chemin = fichier.replace("app", "").replace("/page.tsx", "");</code> puis <code>return chemin || "/";</code>', depart: 'function adresseDe(fichier) {\n  return fichier;\n}\n\nconsole.log(adresseDe("app/contact/page.tsx"));\nconsole.log(adresseDe("app/page.tsx"));', solution: 'function adresseDe(fichier) {\n  const chemin = fichier.replace("app", "").replace("/page.tsx", "");\n  return chemin || "/";\n}\n\nconsole.log(adresseDe("app/contact/page.tsx"));\nconsole.log(adresseDe("app/page.tsx"));', attendu: { tests: [{ expression: 'adresseDe("app/contact/page.tsx")', vaut: '/contact', message: 'app/contact/page.tsx correspond à /contact.' }, { expression: 'adresseDe("app/page.tsx")', vaut: '/', message: 'app/page.tsx est l’accueil : /.' }, { expression: 'adresseDe("app/livres/nouveau/page.tsx")', vaut: '/livres/nouveau', message: 'Les dossiers s’enchaînent dans l’adresse.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Mettre <code>"use client"</code> partout.</b> Le navigateur reçoit alors beaucoup de code pour rien.</li>
<li><b>Vérifier les droits seulement à l’entrée du site.</b> Chaque action et chaque route de données doit les revérifier.</li></ul>`,
  questions: [
    { id: 'dossier', q: 'Quelle adresse correspond à <code>app/aide/page.tsx</code> ?', choix: ['<code>/app/aide</code>', '<code>/aide</code>', '<code>/page</code>'], bonne: 1, explication: 'Le dossier donne l’adresse.' },
    { id: 'ou', q: 'Où lire la base de données ?', choix: ['Dans un composant serveur', 'Dans un composant client', 'Dans le CSS'], bonne: 0, explication: 'Le navigateur ne doit jamais y accéder directement.' },
    { id: 'droits', q: 'Une action serveur est protégée, car elle n’a pas d’adresse visible.', vf: false, explication: 'On peut l’appeler sans passer par le formulaire. Elle vérifie donc les droits.' }
  ],
  retenir: ['Un dossier correspond à une adresse.', 'Serveur par défaut, navigateur seulement pour réagir.', 'Chaque action vérifie elle-même les droits.']
});
