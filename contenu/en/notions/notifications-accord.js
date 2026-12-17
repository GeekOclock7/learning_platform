COURS.registre.notion({
  id: 'notifications-accord', titre: 'Letting people know without bothering them', synonymes: ['notification', 'newsletter', 'unsubscribe', 'opt-in', 'consent'],
  theme: 'communaute', niveau: 'intermédiaire', duree: '7 min', avant: ['envoi-emails', 'jeton-signe'],
  resume: 'You’ll be able to send messages people asked for, and let them stop easily.',
  html: String.raw`
<p>A reply to your message, something new you were waiting for: being told is useful. Twenty messages a day isn’t. A good site asks for consent, sets limits, and lets people go.</p>
<h2>Asking first</h2>
<p><b>Opt-in</b> means the person chooses to receive messages. So the box is never checked in advance. Essential messages, such as a password link, are a separate matter.</p>
<div class="analogie"><p>A mailbox with a “no junk mail” sticker. You only drop off what was requested.</p></div>
<h2>Choosing the right channel</h2>
<table><tr><th>Event</th><th>On the site</th><th>By email</th></tr><tr><td>someone replies to you</td><td>yes</td><td>if you chose it</td></tr><tr><td>someone likes your message</td><td>yes</td><td>no</td></tr><tr><td>the monthly newsletter</td><td>no</td><td>if you subscribed</td></tr></table>
<h2>Setting a cap</h2>
<p>A maximum number of emails per day protects the member, but also the site: sending services have their own limits. The rest waits on the site, or goes out the next day.</p>
<h2>Leaving in one click</h2>
<p>Every message has an unsubscribe link that works <b>without logging in</b>. So that nobody can unsubscribe someone else, the link is signed.</p>`,
  ateliers: [
    { id: 'plafond', type: 'javascript', titre: 'Stay under the cap', consigne: '<p><code>shouldSend</code> answers true only if the member <b>gave consent</b> and received <b>fewer than 3</b> emails today.</p>', indice: '<code>return member.consent &amp;&amp; member.received &lt; 3;</code>', depart: 'function shouldSend(member) {\n  return true;\n}\n\nconsole.log(shouldSend({ consent: true, received: 1 }));\nconsole.log(shouldSend({ consent: false, received: 0 }));', solution: 'function shouldSend(member) {\n  return member.consent && member.received < 3;\n}\n\nconsole.log(shouldSend({ consent: true, received: 1 }));\nconsole.log(shouldSend({ consent: false, received: 0 }));', attendu: { tests: [{ expression: 'shouldSend({ consent: true, received: 2 })', vaut: true, message: 'Two emails received: the third is allowed.' }, { expression: 'shouldSend({ consent: true, received: 3 })', vaut: false, message: 'After three emails, you must stop.' }, { expression: 'shouldSend({ consent: false, received: 0 })', vaut: false, message: 'Without consent, nothing goes out.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Hiding the unsubscribe link.</b> People then mark the message as spam, and all your mailings suffer.</li>
<li><b>Notifying about everything.</b> After a while, nobody reads anymore, even what matters.</li></ul>`,
  questions: [
    { id: 'accord', q: 'What does “opt-in” mean?', choix: ['The box is checked in advance', 'The person chooses to receive', 'The message is mandatory'], bonne: 1, explication: 'Without that choice, nothing optional is sent.' },
    { id: 'sortie', q: 'Why sign the unsubscribe link?', choix: ['So it only acts on the right account', 'To make it prettier', 'To send it faster'], bonne: 0, explication: 'Otherwise, changing a number would be enough.' },
    { id: 'utile', q: 'You must log in to unsubscribe.', vf: false, explication: 'One click should be enough.' }
  ],
  retenir: ['You ask for consent before writing.', 'A cap keeps you from wearing people out.', 'Unsubscribing takes one click, with a signed link.']
});
