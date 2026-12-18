COURS.registre.notion({
  id: 'installer-logiciel', titre: 'Installer un logiciel en une commande', synonymes: ['apt', 'winget', 'gestionnaire de paquets', 'installation'],
  theme: 'terminal', niveau: 'débutant', duree: '7 min', avant: ['lire-commande'],
  resume: 'Tu sauras lire une commande d’installation et comprendre d’où vient le logiciel.',
  html: String.raw`
<p>Au lieu de chercher un site, de télécharger un fichier et de cliquer sur « Suivant », on peut demander un logiciel par son nom. Le programme qui s’en charge est un <b>gestionnaire de paquets</b>. Un <b>paquet</b> est un logiciel prêt à installer.</p>
<div class="analogie"><p>C’est le magasin d’applications de ton téléphone, mais en commandes : un catalogue, un nom, et l’installation se fait toute seule.</p></div>
<table><tr><th>Système</th><th>Outil</th><th>Exemple</th></tr><tr><td>Debian, Ubuntu (Linux)</td><td><code>apt</code></td><td><code>sudo apt install curl</code></td></tr><tr><td>Windows</td><td><code>winget</code></td><td><code>winget install --id Git.Git -e</code></td></tr></table>
<h2>Deux étapes sous Linux</h2>
<pre>sudo apt update          # relire le catalogue
sudo apt install curl    # installer le logiciel</pre>
<p><code>apt update</code> n’installe rien : il met à jour la <b>liste</b> de ce qui existe. Sans lui, <code>apt</code> peut chercher une version disparue. <code>sudo</code> est nécessaire, car installer modifie tout le système.</p>
<h2>Après l’installation</h2>
<p>Vérifie en demandant la version, par exemple <code>git --version</code>. Si elle est introuvable, vérifie d’abord son orthographe et le message de l’installation. Sous Windows, ferme aussi le terminal et rouvre-le : il relit alors la liste des dossiers où chercher les programmes. Cette liste s’appelle le <b>PATH</b>.</p>
<h2>Et npm ?</h2>
<p><code>apt</code> et <code>winget</code> installent des logiciels pour l’ordinateur. <code>npm</code> installe des bibliothèques pour un projet JavaScript. Ce sont deux catalogues différents.</p>
<h2>Les dépôts d’un éditeur</h2>
<p>Certains logiciels ne sont pas dans la liste de Debian ou d’Ubuntu. Leur éditeur fournit alors son propre <b>dépôt</b>. On télécharge sa <b>clé de signature</b>, puis on ajoute une ligne aux sources d’<code>apt</code> avec <code>signed-by=</code> : <code>apt</code> n’acceptera de ce dépôt que des paquets signés par cette clé. Un paquet modifié en route serait refusé.</p>
<p>Un fichier <code>.deb</code> téléchargé à la main s’installe aussi, avec <code>sudo apt install ./fichier.deb</code>, mais il ne se mettra pas à jour tout seul.</p>
<h2>Télécharger, lire, puis lancer</h2>
<p>Beaucoup de guides proposent une ligne qui télécharge un script et l’exécute aussitôt. C’est rapide, mais tu lances un programme que tu n’as pas lu, souvent avec <code>sudo</code>. Le bon réflexe : télécharger le script, le lire, puis le lancer, et seulement depuis le site officiel du logiciel.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Copier une commande d’installation au hasard.</b> Avec <code>sudo</code>, elle a tous les droits. Vérifie le nom du logiciel et préfère le catalogue officiel.</li>
<li><b>Se tromper de système.</b> <code>apt</code> n’existe pas sous Windows, et <code>winget</code> n’existe pas sous Linux.</li></ul>`,
  questions: [
    { id: 'source', q: 'D’où vient un logiciel installé avec <code>apt</code> ?', choix: ['D’un catalogue en ligne', 'D’une clé USB', 'Du navigateur'], bonne: 0, explication: 'Le système connaît l’adresse de ces catalogues et vérifie ce qu’il reçoit.' },
    { id: 'apt', q: 'Que fait <code>sudo apt update</code> ?', choix: ['Il installe tous les logiciels', 'Il met à jour la liste des logiciels disponibles', 'Il redémarre la machine'], bonne: 1, explication: 'L’installation vient ensuite, avec <code>apt install</code>.' },
    { id: 'introuvable', q: 'Sous Windows, juste après une installation réussie, la commande est « introuvable ». Que faire d’abord ?', choix: ['Réinstaller le système', 'Supprimer le logiciel', 'Fermer puis rouvrir le terminal'], bonne: 2, explication: 'Le terminal relit alors les dossiers où chercher les programmes.' }
  ],
  retenir: ['Un gestionnaire de paquets installe un logiciel par son nom.', '<code>apt</code> pour Debian et Ubuntu, <code>winget</code> pour Windows.', 'Vérifie ensuite avec la commande qui donne la version.']
});
