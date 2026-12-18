COURS.registre.chapitre({
  id: 'prevenir', projet: 'site-notation', titre: 'Notifications and newsletter',
  resume: 'You’ll be able to let members know in the right place, at the right pace.',
  notions: ['notifications-accord', 'envoi-emails', 'jeton-signe', 'validation', 'demandes-piegees'],
  exemples: {
    'notifications-accord': { section: 'the-bell-or-an-email', texte: 'a “like” that never sends an email.' },
    'envoi-emails': { section: 'a-newsletter-that-respects-the-limits', texte: 'a mailing that resumes the next day.' },
    'jeton-signe': { section: 'leaving-in-one-click', texte: 'a signed unsubscribe link.' },
    'validation': { section: 'a-link-that-stays-on-the-site', texte: 'addresses limited to the site’s pages.' },
    'demandes-piegees': { section: 'the-site-address-in-emails', texte: 'links built with the address from the configuration.' }
  },
  html: String.raw`
<h2>The bell or an email</h2>
<p>The site notifies in seven cases: a reply, a comment under a review, a game from your list that was just reviewed, a vote that succeeds, a review accepted or refused, a “like”.</p>
<p>Everything shows up in the <b>bell</b>, at the top of the page. An email only goes out if you asked for it, with a daily maximum. A “like” never sends one: it’s pleasant, not urgent.</p>
<h2>A link that stays on the site</h2>
<p>Every notification leads somewhere. The site only accepts <b>internal</b> addresses, which start with a single slash. Here is the idea, rewritten for the course:</p>
<pre>const internal = (link) =&gt; /^\/(?!\/)/.test(link) ? link : "/";</pre>
<p><code>(?!\/)</code> means “not followed by another slash”. Why? A link like <code>//other-site.example</code> looks like an internal address, but the browser opens it on another site.</p>
<h2>A newsletter that respects the limits</h2>
<p>The administrator sends the newsletter with one button. It gathers the reviews and articles published since the last one. Only members subscribed to the newsletter receive it.</p>
<p>The sending service limits the number of messages per day. The site stops before that limit, notes where it is, and <b>resumes the next day</b>. Nobody is forgotten, and nobody gets the newsletter twice.</p>
<h2>Leaving in one click</h2>
<p>The unsubscribe link contains the account’s number and its signature. It works without logging in. Changing the number is useless: the signature would no longer match.</p>
<h2>The site address in emails</h2>
<p>Links sent by email (confirmation, new password, unsubscribe) are built with the site address written in its configuration, never with the request’s <code>Host</code> header, which anyone can write. Here’s a <b>rewritten</b> example, which isn’t the project’s code:</p><pre>const SITE_ADDRESS = process.env.SITE_ADDRESS ?? "https://example.com";
function confirmationLink(token) {
  return new URL("/confirm?token=" + encodeURIComponent(token), SITE_ADDRESS).toString();
}</pre><p>With a forged <code>Host</code>, a reset link would point to an attacker’s site, and hand them the token.</p>`,
  ateliers: [
    { id: 'interne', type: 'javascript', titre: 'Staying on the site', consigne: '<p>Without a pattern this time: <code>isInternal</code> answers true if the link starts with one slash, but <b>not</b> with two.</p>', indice: '<code>return link.startsWith("/") &amp;&amp; !link.startsWith("//");</code>', depart: 'const isInternal = (link) => true;\n\nconsole.log(isInternal("/game/12"));\nconsole.log(isInternal("//other-site.example"));', solution: 'const isInternal = (link) => link.startsWith("/") && !link.startsWith("//");\n\nconsole.log(isInternal("/game/12"));\nconsole.log(isInternal("//other-site.example"));', attendu: { tests: [{ expression: 'isInternal("/game/12")', vaut: true, message: '/game/12 is one of the site’s pages.' }, { expression: 'isInternal("//other-site.example")', vaut: false, message: 'Two slashes lead to another site.' }, { expression: 'isInternal("https://other-site.example")', vaut: false, message: 'A full address can lead elsewhere.' }] } }
  ],
  questions: [
    { id: 'aime', q: 'A “like” shows up in the bell, but doesn’t send an email.', vf: true, explication: 'It isn’t important enough to bother someone.' },
    { id: 'reste', q: 'The newsletter reaches the daily limit. What does the site do?', choix: ['It forgets the others', 'It resumes the next day', 'It sends everything again from the start'], bonne: 1, explication: 'It noted where it had stopped.' },
    { id: 'signe', q: 'Why sign the unsubscribe link?', choix: ['So it only acts on the right account', 'To hide the message', 'To shorten it'], bonne: 0, explication: 'Otherwise, changing a number would unsubscribe someone else.' },
    { id: 'host-lien', q: 'Why not use <code>Host</code> for an email link?', choix: ['Whoever sends the request chooses its value', 'It’s too long', 'It changes every day'], bonne: 0, explication: 'A header is easy to forge.' },
    { id: 'host-config', q: 'Where does the site take its address from?', choix: ['From the request', 'From its configuration', 'From the cookie'], bonne: 1, explication: 'One reliable source.' }
  ]
});
