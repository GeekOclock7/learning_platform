COURS.registre.notion({
  id: 'adresse-ip', titre: 'The IP address', synonymes: ['ip', 'localhost'],
  theme: 'web', niveau: 'débutant', duree: '7 min', avant: ['client-serveur'],
  resume: 'You’ll know how one machine finds another on a network.',
  html: String.raw`
<p>To send a request to a machine, you need to know where it is. On a network, every machine has an <b>IP address</b>, for example:</p>
<pre>192.0.2.10</pre>
<p>This form, the most common one, is made of four numbers from 0 to 255 separated by dots. There is a newer, longer form called IPv6, created because the short addresses are no longer enough.</p>
<div class="analogie"><p>To receive mail, a house needs an address. The IP address plays that role for a machine.</p></div>
<h2>Private or public address</h2>
<ul><li>A <b>private</b> address is only used inside a network, for example at home. It often starts with <code>192.168</code>. Your phone and your PC each have one.</li>
<li>A <b>public</b> address is used on the Internet. Usually, your router carries it, for all the devices in the house.</li></ul>
<p>It’s like an apartment building: the public address is the street address, the private address is the apartment number.</p>
<h2>The “myself” address</h2>
<p>The address <code>127.0.0.1</code> is special: it always means <b>the machine you are on</b>. Its name is <code>localhost</code>. It’s used to try out a site on your own computer before showing it to others.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b><code>localhost</code> is not the same machine for everyone.</b> If you send a friend a link that starts with <code>http://localhost</code>, their browser will look on <i>their</i> computer.</li>
<li><b>An address can change.</b> Your router may give your phone a different address tomorrow.</li></ul>`,
  questions: [
    { id: 'localhost', q: 'What does <code>localhost</code> mean?', choix: ['The closest site', 'The machine you are on', 'The Internet router'], bonne: 1, explication: 'It’s the name of <code>127.0.0.1</code>, which always means “this very machine”.' },
    { id: 'privee', q: 'An address that starts with <code>192.168</code> is…', choix: ['private, valid inside a network', 'public, reachable from all of the Internet', 'an email address'], bonne: 0, explication: 'Many homes use the same private addresses, because they never leave the local network.' },
    { id: 'lien', q: 'You can share your site with the whole world by sending the link <code>http://localhost</code>.', vf: false, explication: 'Everyone who opens it would look for the site on their own machine.' }
  ],
  retenir: ['An IP address identifies a machine on a network.', 'A private address is used at home, a public address is used on the Internet.', '<code>localhost</code> and <code>127.0.0.1</code> mean the machine you are on.']
});
