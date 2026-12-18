COURS.registre.notion({
  id: 'chiffrement', titre: 'Le chiffrement et le cadenas HTTPS', synonymes: ['chiffrement', 'chiffrer', 'clé publique', 'clé privée', 'asymétrique', 'TLS'],
  theme: 'securite', niveau: 'intermédiaire', duree: '9 min', avant: ['hachage', 'http'],
  resume: 'Tu sauras ce que veut dire chiffrer, la différence entre une et deux clés, et ce que garantit le cadenas.',
  html: String.raw`
<p><b>Chiffrer</b>, c’est rendre un message illisible pour tous, sauf pour celui qui a la <b>clé</b>. Contrairement au hachage, qui ne se défait jamais, un message chiffré se <b>déchiffre</b> avec la bonne clé.</p>
<h2>Une seule clé</h2>
<p>Le plus simple : la même clé chiffre et déchiffre. On parle de chiffrement <b>symétrique</b>. C’est rapide, mais il faut que les deux personnes connaissent la clé. Comment se la transmettre sans qu’on l’intercepte ?</p>
<div class="analogie"><p>Un coffre avec une seule clé, dont il existe deux copies. Pratique, à condition d’avoir pu donner la deuxième copie en main propre.</p></div>
<h2>Deux clés</h2>
<p>La solution : une paire de clés liées. On parle de chiffrement <b>asymétrique</b>. La <b>clé publique</b> se donne à tout le monde ; elle sert à chiffrer. La <b>clé privée</b> reste secrète ; elle seule déchiffre.</p>
<div class="analogie"><p>Une boîte aux lettres : tout le monde peut glisser une lettre par la fente, mais seul le propriétaire a la clé pour l’ouvrir.</p></div>
<p>La paire marche aussi dans l’autre sens : ce qui est <b>signé</b> avec la clé privée se vérifie avec la clé publique. C’est ainsi qu’une clé SSH prouve qui tu es, sans envoyer de mot de passe.</p>
<h2>Le cadenas HTTPS</h2>
<ol><li>Le site présente un <b>certificat</b> : sa clé publique, signée par une autorité que le navigateur connaît.</li><li>Grâce aux deux clés, le navigateur et le site se mettent d’accord sur une clé unique, sans qu’un espion puisse la deviner.</li><li>Toute la suite est chiffrée avec cette clé unique, plus rapide.</li></ol>
<p>Selon le navigateur, c’est un cadenas ou une petite icône près de l’adresse. Il garantit deux choses : personne sur le trajet ne peut lire ni modifier les échanges, et tu parles bien au site dont le nom est dans la barre d’adresse. Il ne dit <b>pas</b> que ce site est honnête : un faux site peut avoir son cadenas.</p>`,
  ateliers: [
    { id: 'cesar', type: 'javascript', titre: 'Le code de César', consigne: '<p>Un des plus vieux chiffrements : décaler chaque lettre. Avec un décalage de 3, A devient D. Complète <code>chiffrer</code> pour des mots en majuscules, sans accents ; après Z, on repart à A.</p>', indice: 'Pour chaque lettre : <code>String.fromCharCode((l.charCodeAt(0) - 65 + decalage) % 26 + 65)</code>.', depart: 'function chiffrer(mot, decalage) {\n  return mot;\n}\n\nconsole.log(chiffrer("BONJOUR", 3));', solution: 'function chiffrer(mot, decalage) {\n  return [...mot].map(l => String.fromCharCode((l.charCodeAt(0) - 65 + decalage) % 26 + 65)).join("");\n}\n\nconsole.log(chiffrer("BONJOUR", 3));', attendu: { tests: [{ expression: 'chiffrer("BONJOUR", 3)', vaut: 'ERQMRXU', message: 'Avec 3, B devient E, O devient R…' }, { expression: 'chiffrer("XYZ", 3)', vaut: 'ABC', message: 'Après Z, on repart à A.' }, { expression: 'chiffrer(chiffrer("SECRET", 5), 21)', vaut: 'SECRET', message: 'Décaler de 5 puis de 21 fait un tour complet : 26.' }] }, bravo: 'Ce code se casse en essayant les 25 décalages : les vrais chiffrements utilisent des clés immenses.' }
  ],
  pieges: String.raw`<ul><li><b>Croire que le cadenas veut dire « site de confiance ».</b> Il protège le trajet, pas le contenu. Vérifie le nom du site.</li>
<li><b>Partager sa clé privée.</b> Qui l’a peut se faire passer pour toi. Seule la clé publique se donne.</li></ul>`,
  questions: [
    { id: 'difference', q: 'Quelle différence entre chiffrer et hacher ?', choix: ['Aucune', 'Un message chiffré se déchiffre avec la clé, un hachage ne se défait pas', 'Le hachage est plus lent'], bonne: 1, explication: 'Le hachage sert aux mots de passe, le chiffrement aux messages.' },
    { id: 'publique', q: 'Quelle clé peut-on donner à tout le monde ?', choix: ['La clé publique', 'La clé privée', 'Aucune'], bonne: 0, explication: 'Elle chiffre, mais ne déchiffre pas.' },
    { id: 'https', q: 'Que garantit le cadenas HTTPS ?', choix: ['Que le site est honnête', 'Que le site est rapide', 'Que le trajet est chiffré et que tu parles au bon nom de site'], bonne: 2, explication: 'Un faux site peut avoir son cadenas.' }
  ],
  retenir: ['Chiffrer se défait avec la clé, hacher jamais.', 'Clé publique pour chiffrer, clé privée pour déchiffrer.', 'Le cadenas protège le trajet, pas l’honnêteté du site.']
});
