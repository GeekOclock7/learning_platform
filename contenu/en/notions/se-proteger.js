COURS.registre.notion({
  id: 'se-proteger', titre: 'Protecting yourself online', synonymes: ['phishing', 'password manager', 'two-factor authentication', 'scam'],
  theme: 'securite', niveau: 'débutant', duree: '8 min', avant: ['authentification'],
  resume: 'You’ll be able to spot a scam message, and protect your own accounts with two simple tools.',
  html: String.raw`
<p>Attackers rarely go after servers head-on. It’s easier to trick a person into handing over their password themselves.</p>
<h2>Phishing</h2>
<p>A message imitates your bank, a delivery service or a social network. It creates urgency (“your account will be locked”) and leads to a fake login page. What you type there goes to the attacker.</p>
<ul><li><b>Look at the link’s address</b> before clicking (on a computer, hover over it: its real address shows at the bottom of the window), and the name in the address bar: <code>bank-secure-login.example</code> isn’t your bank.</li><li><b>Be wary of urgency</b> and unusual requests: password, code received by text message, card number.</li><li><b>Go through the official site</b>, typed yourself, rather than through the message’s link.</li></ul>
<p>A real service never asks for your password or a code received by text, whether by message or by phone.</p>
<h2>A password manager</h2>
<p>The real danger is the same password everywhere: a leak on a small site opens all your accounts. A <b>password manager</b> creates a different, long one for each site, and remembers them for you. You only remember one, very strong. As a bonus, it won’t fill in anything on a fake page: the site’s name doesn’t match.</p>
<h2>Two-factor authentication</h2>
<p>When turned on, it asks, on top of the password, for a code sent to your phone or shown by an app. An attacker who stole your password is stopped: they’re missing the code. Turn it on at least for your email: it’s the one that lets you reset all the other accounts.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Clicking the link in an urgent message.</b> Open the official site yourself instead.</li>
<li><b>Giving a code received by text to someone who calls.</b> It’s the key to your account. No serious service asks for it.</li></ul>`,
  questions: [
    { id: 'indice', q: 'Which clue should alert you in a message?', choix: ['A well-drawn logo', 'A signature', 'Urgency and a request for a password'], bonne: 2, explication: 'Urgency keeps you from thinking.' },
    { id: 'gestionnaire', q: 'What’s the main benefit of a password manager?', choix: ['A different, long password for each site', 'A faster site', 'Fewer ads'], bonne: 0, explication: 'A leak on one site no longer opens the others.' },
    { id: 'code', q: 'Your bank may ask you by phone for the code it just sent you.', vf: false, explication: 'Never. Whoever asks for it is a scammer.' }
  ],
  retenir: ['Check the address, be wary of urgency, go through the official site.', 'A different password per site, thanks to a manager.', 'Turn on two-factor authentication, starting with your email.']
});
