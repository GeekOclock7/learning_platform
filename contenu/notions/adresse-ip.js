COURS.registre.notion({
  id: 'adresse-ip', titre: 'L’adresse IP', synonymes: ['ip', 'localhost'],
  theme: 'web', niveau: 'débutant', duree: '7 min', avant: ['client-serveur'],
  resume: 'Tu sauras comment une machine en trouve une autre sur un réseau.',
  html: String.raw`
<p>Pour envoyer une demande à une machine, il faut savoir où elle est. Sur un réseau, chaque machine a une <b>adresse IP</b>, par exemple :</p>
<pre>192.0.2.10</pre>
<p>Cette forme, la plus courante, est faite de quatre nombres de 0 à 255 séparés par des points. Il en existe une plus récente et plus longue, appelée IPv6, créée parce que les adresses courtes ne suffisent plus.</p>
<div class="analogie"><p>Pour recevoir du courrier, une maison a besoin d’une adresse. L’adresse IP joue ce rôle pour une machine.</p></div>
<h2>Adresse privée ou publique</h2>
<ul><li>Une adresse <b>privée</b> sert seulement à l’intérieur d’un réseau, par exemple chez toi. Elle commence souvent par <code>192.168</code>. Ton téléphone et ton PC en ont chacun une.</li>
<li>Une adresse <b>publique</b> sert sur Internet. En général, c’est ta box qui la porte, pour tous les appareils de la maison.</li></ul>
<p>C’est comme un immeuble : l’adresse publique est celle de la rue, l’adresse privée est le numéro de l’appartement.</p>
<h2>L’adresse « moi-même »</h2>
<p>L’adresse <code>127.0.0.1</code> est spéciale : elle désigne toujours <b>la machine sur laquelle tu te trouves</b>. Son nom est <code>localhost</code>. On l’utilise pour essayer un site sur son propre ordinateur, avant de le montrer aux autres.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b><code>localhost</code> n’est pas la même machine pour tout le monde.</b> Si tu envoies à un ami un lien qui commence par <code>http://localhost</code>, son navigateur cherchera sur <i>son</i> ordinateur.</li>
<li><b>Une adresse peut changer.</b> Ta box peut donner demain une autre adresse à ton téléphone.</li></ul>`,
  questions: [
    { id: 'localhost', q: 'Que désigne <code>localhost</code> ?', choix: ['Le site le plus proche', 'La machine sur laquelle on se trouve', 'La box Internet'], bonne: 1, explication: 'C’est le nom de <code>127.0.0.1</code>, qui veut toujours dire « cette machine-ci ».' },
    { id: 'privee', q: 'Une adresse qui commence par <code>192.168</code> est…', choix: ['privée, valable à l’intérieur d’un réseau', 'publique, joignable depuis tout Internet', 'une adresse e-mail'], bonne: 0, explication: 'Beaucoup de maisons utilisent les mêmes adresses privées, car elles ne sortent pas du réseau local.' },
    { id: 'lien', q: 'Tu peux partager ton site avec le monde entier en envoyant le lien <code>http://localhost</code>.', vf: false, explication: 'Chaque personne qui l’ouvre chercherait le site sur sa propre machine.' }
  ],
  retenir: ['Une adresse IP identifie une machine sur un réseau.', 'Une adresse privée sert chez soi, une adresse publique sert sur Internet.', '<code>localhost</code> et <code>127.0.0.1</code> désignent la machine où l’on est.']
});
