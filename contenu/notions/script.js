COURS.registre.notion({
  id: 'script', titre: 'Écrire un script', synonymes: ['script', 'ps1', '.sh', 'automatiser'],
  theme: 'terminal', niveau: 'débutant', duree: '9 min', avant: ['modifier-fichiers', 'lire-commande', 'tube-redirection'],
  resume: 'Tu sauras regrouper plusieurs commandes dans un fichier pour les relancer sans rien oublier.',
  html: String.raw`
<p>Tu tapes chaque semaine les cinq mêmes commandes ? Écris-les dans un fichier : c’est un <b>script</b>. Une seule commande les lance ensuite toutes, dans l’ordre.</p>
<div class="analogie"><p>Un script est une liste de préparation avant un voyage. Tu l’écris une fois, calmement. Ensuite, tu la suis sans réfléchir, et rien n’est oublié.</p></div>
<pre># sauver.sh : copie les notes du jour
mkdir -p copies
cp notes.txt copies/notes.txt
echo "Copie terminée"</pre>
<p>Une ligne qui commence par <code>#</code> est un commentaire : l’ordinateur l’ignore. Sous Linux, on lance ce fichier avec <code>bash sauver.sh</code>.</p>
<h2>Linux et Windows</h2>
<table><tr><th></th><th>Linux</th><th>Windows</th></tr><tr><td>Extension</td><td><code>.sh</code></td><td><code>.ps1</code></td></tr><tr><td>Lancer</td><td><code>bash sauver.sh</code></td><td><code>.\sauver.ps1</code></td></tr></table>
<p>Les deux langages sont différents : un script Linux ne marche pas tel quel dans PowerShell. De plus, Windows bloque souvent les scripts téléchargés. C’est une protection : lis le script avant de l’autoriser.</p>
<h2>Un script prudent</h2>
<ul><li>Il <b>vérifie avant d’agir</b> : le dossier existe-t-il ? reste-t-il de la place ? ;</li><li>il <b>s’arrête à la première erreur</b>, au lieu de continuer sur une base fausse (sous bash, avec <code>set -e</code>) ;</li><li>il <b>dit ce qu’il fait</b> avec <code>echo</code> ;</li><li>s’il est risqué, il propose d’abord une <b>simulation</b>, qui affiche sans rien changer.</li></ul>
<h2>Un double-clic sous Windows</h2>
<p>Un fichier <code>.bat</code> contient des commandes Windows. Un double-clic suffit à le lancer :</p>
<pre>@echo off
rem Copie les photos
xcopy "%~dp0photos" "D:\copies\photos" /E /I
pause</pre>
<ul><li><code>rem</code> commence un commentaire ;</li><li><code>%~dp0</code> est le dossier où se trouve le fichier ;</li><li><code>pause</code> garde la fenêtre ouverte, pour lire le résultat.</li></ul>
<h2>Le relancer sans danger</h2>
<p>Un script est <b>idempotent</b> si on peut le lancer dix fois et obtenir le même résultat qu’une seule fois. <code>mkdir -p copies</code> l’est : si le dossier existe, rien ne se passe. C’est précieux quand un script s’arrête au milieu.</p>`,
  ateliers: [
    { id: 'ecrire', type: 'terminal', systeme: 'linux', titre: 'Ton premier script', consigne: '<p>Crée le fichier <code>sauver.sh</code> avec deux lignes : <code>mkdir -p copies</code>, puis <code>cp notes.txt copies</code>. Affiche-le ensuite pour le relire.</p>', indice: '<code>echo "mkdir -p copies" &gt; sauver.sh</code> crée la première ligne. <code>&gt;&gt;</code> ajoute la deuxième. Puis <code>cat sauver.sh</code>.', fichiers: { 'notes.txt': 'Mes notes\n' }, solution: ['echo "mkdir -p copies" > sauver.sh', 'echo "cp notes.txt copies" >> sauver.sh', 'cat sauver.sh'], attendu: [{ contient: ['sauver.sh', 'mkdir -p copies\ncp notes.txt copies'] }, { affiche: 'cp notes.txt copies' }], bravo: 'Sur un vrai Linux, « bash sauver.sh » lancerait ces deux lignes. Ici, le simulateur sait seulement les écrire et les relire.' }
  ],
  pieges: String.raw`<ul><li><b>Lancer un script inconnu.</b> Il peut tout faire avec tes droits. Lis-le d’abord.</li>
<li><b>Compter sur le dossier courant.</b> Lancé d’ailleurs, le script ne trouve plus <code>notes.txt</code>. Utilise un chemin complet si besoin.</li></ul>`,
  questions: [
    { id: 'role', q: 'À quoi sert un script ?', choix: ['À rendre l’ordinateur plus rapide', 'À relancer une suite de commandes sans rien oublier', 'À remplacer le terminal'], bonne: 1, explication: 'Il fait toujours la même chose, dans le même ordre.' },
    { id: 'arret', q: 'Pourquoi s’arrêter à la première erreur ?', choix: ['Pour ne pas continuer sur une base fausse', 'Pour gagner du temps', 'Parce que Linux l’oblige'], bonne: 0, explication: 'Si la copie a échoué, supprimer l’original ensuite serait une catastrophe.' },
    { id: 'windows', q: 'Un script <code>.sh</code> marche-t-il tel quel dans PowerShell ?', choix: ['Oui, toujours', 'Non, les deux langages sont différents'], bonne: 1, explication: 'Certaines commandes se ressemblent, mais pas toutes.' }
  ],
  retenir: ['Un script est une suite de commandes dans un fichier.', 'Un bon script vérifie, s’arrête en cas d’erreur et dit ce qu’il fait.', 'On lit un script inconnu avant de le lancer.']
});
