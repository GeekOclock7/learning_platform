COURS.registre.notion({
  id: 'chiffrement', titre: 'Encryption and the HTTPS padlock', synonymes: ['encryption', 'encrypt', 'public key', 'private key', 'asymmetric', 'TLS'],
  theme: 'securite', niveau: 'intermédiaire', duree: '9 min', avant: ['hachage', 'http'],
  resume: 'You’ll know what encrypting means, the difference between one and two keys, and what the padlock guarantees.',
  html: String.raw`
<p>To <b>encrypt</b> is to make a message unreadable to everyone, except whoever has the <b>key</b>. Unlike hashing, which can never be undone, an encrypted message is <b>decrypted</b> with the right key.</p>
<h2>A single key</h2>
<p>The simplest: the same key encrypts and decrypts. This is called <b>symmetric</b> encryption. It’s fast, but both people need to know the key. How do you pass it on without it being intercepted?</p>
<div class="analogie"><p>A safe with a single key, of which there are two copies. Handy, provided you could hand over the second copy in person.</p></div>
<h2>Two keys</h2>
<p>The solution: a pair of linked keys. This is called <b>asymmetric</b> encryption. The <b>public key</b> is given to everyone; it’s used to encrypt. The <b>private key</b> stays secret; only it decrypts.</p>
<div class="analogie"><p>A mailbox: anyone can slip a letter through the slot, but only the owner has the key to open it.</p></div>
<p>The pair also works the other way: what’s <b>signed</b> with the private key is checked with the public key. That’s how an SSH key proves who you are, without sending a password.</p>
<h2>The HTTPS padlock</h2>
<ol><li>The site presents a <b>certificate</b>: its public key, signed by an authority the browser knows.</li><li>Thanks to the two keys, the browser and the site agree on a single key, without a spy being able to guess it.</li><li>Everything after is encrypted with that single key, which is faster.</li></ol>
<p>Depending on the browser, it’s a padlock or a small icon next to the address. It guarantees two things: nobody along the way can read or change the exchanges, and you’re really talking to the site whose name is in the address bar. It does <b>not</b> say the site is honest: a fake site can have its padlock.</p>`,
  ateliers: [
    { id: 'cesar', type: 'javascript', titre: 'The Caesar cipher', consigne: '<p>One of the oldest ciphers: shifting each letter. With a shift of 3, A becomes D. Complete <code>encrypt</code> for words in capitals, without accents; after Z, you start again at A.</p>', indice: 'For each letter: <code>String.fromCharCode((l.charCodeAt(0) - 65 + shift) % 26 + 65)</code>.', depart: 'function encrypt(word, shift) {\n  return word;\n}\n\nconsole.log(encrypt("HELLO", 3));', solution: 'function encrypt(word, shift) {\n  return [...word].map(l => String.fromCharCode((l.charCodeAt(0) - 65 + shift) % 26 + 65)).join("");\n}\n\nconsole.log(encrypt("HELLO", 3));', attendu: { tests: [{ expression: 'encrypt("HELLO", 3)', vaut: 'KHOOR', message: 'With 3, H becomes K, E becomes H…' }, { expression: 'encrypt("XYZ", 3)', vaut: 'ABC', message: 'After Z, you start again at A.' }, { expression: 'encrypt(encrypt("SECRET", 5), 21)', vaut: 'SECRET', message: 'Shifting by 5 then 21 makes a full turn: 26.' }] }, bravo: 'This cipher breaks by trying all 25 shifts: real encryption uses huge keys.' }
  ],
  pieges: String.raw`<ul><li><b>Believing the padlock means “trustworthy site”.</b> It protects the journey, not the content. Check the site’s name.</li>
<li><b>Sharing your private key.</b> Whoever has it can pretend to be you. Only the public key is given out.</li></ul>`,
  questions: [
    { id: 'difference', q: 'What’s the difference between encrypting and hashing?', choix: ['None', 'An encrypted message is decrypted with the key, a hash can’t be undone', 'Hashing is slower'], bonne: 1, explication: 'Hashing is for passwords, encryption for messages.' },
    { id: 'publique', q: 'Which key can be given to everyone?', choix: ['The public key', 'The private key', 'Neither'], bonne: 0, explication: 'It encrypts, but doesn’t decrypt.' },
    { id: 'https', q: 'What does the HTTPS padlock guarantee?', choix: ['That the site is honest', 'That the site is fast', 'That the journey is encrypted and you’re talking to the right site name'], bonne: 2, explication: 'A fake site can have its padlock.' }
  ],
  retenir: ['Encryption is undone with the key, hashing never.', 'Public key to encrypt, private key to decrypt.', 'The padlock protects the journey, not the site’s honesty.']
});
