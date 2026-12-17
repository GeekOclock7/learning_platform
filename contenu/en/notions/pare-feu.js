COURS.registre.notion({
  id: 'pare-feu', titre: 'The firewall and the router', synonymes: ['firewall', 'open a port', 'port forwarding', 'router', 'home router'],
  theme: 'exploitation', niveau: 'intermédiaire', duree: '8 min', avant: ['port', 'adresse-ip'],
  resume: 'You’ll know why a computer at home is invisible from the Internet, and what changes when you open a port.',
  html: String.raw`
<p>A program listens on a port. Who is allowed to talk to it? Two guards decide.</p>
<h2>The computer’s guard</h2>
<p>The <b>firewall</b> sorts a computer’s connections. It generally lets requests <b>out</b> and refuses those coming <b>in</b>, with some exceptions. A rule says which port to open, and for whom.</p>
<h2>The home’s guard</h2>
<p>Your <b>router</b> connects your network to the Internet. Seen from outside, the whole house often has a single address, the router’s. When an unexpected connection arrives, the router doesn’t know which device to give it to: it refuses it.</p>
<div class="analogie"><p>In an apartment building, you can leave whenever you want. An unknown visitor stays at the intercom until someone lets them in.</p></div>
<h2>Three ranges</h2>
<table><tr><th>The site listens…</th><th>Who can open it</th></tr><tr><td>on <code>localhost</code> only</td><td>the computer itself</td></tr><tr><td>on the network, with a firewall rule</td><td>devices in the house</td></tr><tr><td>with <b>port forwarding</b> on the router</td><td>the whole Internet</td></tr></table>
<p>Port forwarding tells the router: “whatever arrives on this port goes to this computer”. It is then exposed to everyone, robots included. A <b>tunnel</b> avoids that: the computer itself calls an intermediary, through an outgoing connection.</p>`,
  ateliers: [
    { id: 'regles', type: 'javascript', titre: 'Be the guard', consigne: '<p>Complete <code>letIn</code>: port <b>3000</b> is open to the <code>"home"</code> network only. Everything else is refused.</p>', indice: '<code>return port === 3000 &amp;&amp; network === "home";</code>', depart: 'function letIn(port, network) {\n  return true;\n}\n\nconsole.log(letIn(3000, "home"));\nconsole.log(letIn(3000, "internet"));', solution: 'function letIn(port, network) {\n  return port === 3000 && network === "home";\n}\n\nconsole.log(letIn(3000, "home"));\nconsole.log(letIn(3000, "internet"));', attendu: { tests: [{ expression: 'letIn(3000, "home")', vaut: true, message: 'The home network must be able to open port 3000.' }, { expression: 'letIn(3000, "internet")', vaut: false, message: 'The Internet must not get in.' }, { expression: 'letIn(22, "home")', vaut: false, message: 'Other ports stay closed.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Turning off the firewall “to see”.</b> You open everything at once. Instead, add a rule for a single port, on the private network.</li>
<li><b>Forgetting an old forwarding rule.</b> It stays open for years after the test.</li></ul>`,
  questions: [
    { id: 'defaut', q: 'What does a firewall generally do with an unknown incoming connection?', choix: ['It accepts it', 'It refuses it', 'It encrypts it'], bonne: 1, explication: 'You add an exception only if it’s useful.' },
    { id: 'sortie', q: 'An outgoing connection usually goes through without any setup.', vf: true, explication: 'That’s what a tunnel uses.' },
    { id: 'portee', q: 'Your site opens from your phone on home Wi-Fi, but not on mobile data. Why?', choix: ['It’s only visible on the local network', 'The phone is too old', 'The page is too heavy'], bonne: 0, explication: 'On mobile data, you come from the Internet: the router refuses.' }
  ],
  retenir: ['By default, you leave freely, and nobody comes in.', 'Opening a port on the router exposes the computer to the whole Internet.', 'Open as little as possible, to as few people as possible.']
});
