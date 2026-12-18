COURS.registre.notion({
  id: 'integration-continue', titre: 'Les vérifications automatiques à chaque envoi', synonymes: ['intégration continue', 'CI', 'GitHub Actions', 'workflow'],
  theme: 'git', niveau: 'intermédiaire', duree: '6 min', avant: ['git', 'tester', 'github'],
  resume: 'Tu sauras ce qu’est l’intégration continue, et lire un petit fichier de vérification.',
  html: String.raw`
<p>Tu as écrit des tests. Encore faut-il penser à les lancer. L’<b>intégration continue</b> (en anglais <i>CI</i>) les lance pour toi : à chaque envoi sur GitHub, un ordinateur prêté par le service récupère le code, installe ce qu’il faut et exécute les vérifications.</p>
<h2>Un fichier qui décrit les étapes</h2>
<p>Sur GitHub, ces vérifications s’appellent <b>GitHub Actions</b>. On les décrit dans un fichier du dossier <code>.github/workflows/</code> :</p>
<pre>name: Tests
on: [push, pull_request]
jobs:
  tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm test</pre>
<p>Lis-le de haut en bas : à chaque envoi ou proposition de changement, sur une machine Ubuntu, récupérer le code, installer les bibliothèques, lancer les tests.</p>
<h2>Vert ou rouge</h2>
<p>GitHub affiche une coche verte si tout passe, une croix rouge sinon, à côté de chaque envoi. On voit tout de suite quel changement a cassé quelque chose, avant que les visiteurs ne le découvrent.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Ignorer la croix rouge.</b> Les erreurs s’accumulent, et plus personne ne sait laquelle compte.</li>
<li><b>Mettre un secret dans le fichier.</b> Le fichier est dans le dépôt. Les secrets se rangent dans les réglages du dépôt.</li></ul>`,
  questions: [
    { id: 'quoi', q: 'Que fait l’intégration continue ?', choix: ['Elle lance les vérifications à chaque envoi', 'Elle écrit les tests', 'Elle met le site en ligne sans tests'], bonne: 0, explication: 'Un ordinateur prêté exécute tes tests pour toi.' },
    { id: 'quand', q: 'Avec <code>on: [push]</code>, quand les vérifications partent-elles ?', choix: ['Une fois par mois', 'À chaque envoi sur GitHub', 'Jamais'], bonne: 1, explication: '<code>push</code> veut dire « envoi ».' },
    { id: 'rouge', q: 'Une croix rouge à côté d’un envoi veut dire…', choix: ['que tout va bien', 'que le dépôt est privé', 'qu’une vérification a échoué'], bonne: 2, explication: 'Il faut regarder laquelle avant de continuer.' }
  ],
  retenir: ['L’intégration continue lance les tests à chaque envoi.', 'Sur GitHub, on la décrit dans <code>.github/workflows/</code>.', 'Une croix rouge se corrige tout de suite.']
});
