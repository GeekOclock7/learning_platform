COURS.registre.chapitre({
  id: 'acces', projet: 'pokebot', titre: 'Being visible from the Internet',
  resume: 'You’ll learn how PokéBot can be opened from a phone on 4G, even though it sits behind a home router.',
  notions: ['proxy-tunnel', 'nom-de-domaine', 'adresse-ip', 'http', 'pare-feu', 'cache'],
  exemples: {
    'proxy-tunnel': { section: 'the-path-of-a-visit', texte: 'a Cloudflare tunnel, without opening the router.' },
    'nom-de-domaine': { section: 'an-address-that-doesn-t-change', texte: 'a subdomain that stays the same when the machine changes.' },
    'adresse-ip': { section: 'finding-the-real-visitor', texte: 'every visit seemed to come from the machine itself.' },
    http: { section: 'reading-the-error-code', texte: '502 or 530: two different failures, two places to look.' },
    'pare-feu': { section: 'from-home', texte: 'a rule that opens a single port, to the private network only.' },
    'cache': { section: 'a-too-faithful-copy', texte: 'an intermediary that keeps serving the old file.' }
  },
  html: String.raw`
<h2>Two ways to open a site to the world</h2>
<p>PokéBot runs at home, behind a router that refuses connections from the Internet. There were two solutions:</p><table><tr><th>Method</th><th>Advantage</th><th>Drawback</th></tr><tr><td>Open a port on the router</td><td>no intermediary</td><td>the home address is visible, and the machine receives every attack</td></tr><tr><td>Go through a tunnel</td><td>no open port, hidden address, HTTPS included</td><td>you depend on the intermediary</td></tr></table><p>The project chose the tunnel. The connection starts from home, so the router lets it through.</p>
<h2>The path of a visit</h2>
<pre>Phone
   │  https://bot.example.com
   ▼
Cloudflare (the intermediary)
   │  through the tunnel
   ▼
cloudflared, on the site’s machine
   │  http://localhost:3333
   ▼
PokéBot</pre>
<p><code>cloudflared</code> is a small program installed next to PokéBot. It calls Cloudflare and keeps the line open. Visits arrive over this line. No port is opened on the router, and the home address appears nowhere.</p>
<p>A secret token proves that this machine has the right to serve this tunnel. It must be protected like a password: with it, someone could plug in their own machine in your place.</p>
<h2>An address that doesn’t change</h2>
<p>The first version used a free link that changed at every restart. You had to find it again each time. The project then used a subdomain, linked to the tunnel in the DNS. If the site moves to another machine, you just install the tunnel there: the address stays the same.</p>
<h2>A name that hides another</h2>
<p>In the DNS, the subdomain isn’t linked to an IP address, but to <b>another name</b>, the tunnel’s. That’s a <b>CNAME</b>, an alias, like a post office forwarding mail. The visitor never sees the home address.</p>
<h2>The padlock, without effort</h2>
<p>For HTTPS, a site must present a <b>certificate</b>, an ID card issued by a recognized organization. Cloudflare provides and renews it. The visit is encrypted from the phone to Cloudflare, then through the tunnel to the machine. There, <code>cloudflared</code> hands it to PokéBot over plain HTTP: it no longer leaves the computer.</p>
<h2>Finding the real visitor</h2>
<p>To PokéBot, every visit comes from <code>cloudflared</code>, so from <code>localhost</code>. That’s a problem: to limit login attempts, you need to tell visitors apart.</p>
<p>So Cloudflare adds the original address to every request, in a header. The server uses it only if it knows it is behind an intermediary:</p>
<pre>if (BEHIND_PROXY) app.set('trust proxy', 1);</pre>
<p>Why this condition? Without an intermediary, anyone could write this header themselves and pass for someone else.</p>
<h2>A too-faithful copy</h2>
<p>Cloudflare keeps copies of files to serve them faster. One day, after an update, it kept serving the old JavaScript, and part of the site stopped working. This is what gave rise to the hashes in addresses, seen in <a href="#/projet/pokebot/interface">The site’s interface</a>.</p>
<h2>Checking what visitors really get</h2>
<p>Since that incident, a script downloads each file twice: on the machine, then through the public address. Both must be identical. It runs after every startup and sends a warning on Discord if there’s a difference.</p>
<h2>Reading the error code</h2>
<table><tr><th>Code</th><th>Meaning</th><th>Where to look</th></tr><tr><td><code>502</code></td><td>the tunnel works, PokéBot doesn’t respond</td><td>the site’s service</td></tr><tr><td><code>530</code></td><td>Cloudflare can no longer reach the machine</td><td>the tunnel, or the machine being off</td></tr></table>
<h2>From home</h2>
<p>On the home network, you can open the site without going through the Internet, using the machine’s name and port 3333. On Windows, this takes a firewall rule, limited to the <b>private</b> network:</p><pre>New-NetFirewallRule -DisplayName 'PokeBot 3333' -Direction Inbound &#96;
  -Protocol TCP -LocalPort 3333 -Action Allow -Profile Private</pre><p>The login cookie is tied to the site’s address. So you have to log in once on each of the two.</p>
<h2>One tunnel, two machines?</h2>
<p>If two machines open the same tunnel, Cloudflare splits the visits between them. One page would come from one, the next from the other, with two different databases. So you have to cut off the old one before connecting the new one.</p>`,
  ateliers: [{ id: 'diagnostic', type: 'javascript', titre: 'Translate an error code', consigne: '<p>Complete <code>lead</code>: <code>502</code> returns <code>"look at the site"</code>, <code>530</code> returns <code>"look at the tunnel"</code>, and any other code returns <code>"other problem"</code>.</p>', indice: 'Two conditions with <code>===</code>, then a final <code>return</code>.',
    depart: 'function lead(code) {\n  return "other problem";\n}\n\nconsole.log(lead(502));\nconsole.log(lead(530));', solution: 'function lead(code) {\n  if (code === 502) { return "look at the site"; }\n  if (code === 530) { return "look at the tunnel"; }\n  return "other problem";\n}\n\nconsole.log(lead(502));\nconsole.log(lead(530));',
    attendu: { tests: [{ expression: 'lead(502)', vaut: 'look at the site', message: '502: the tunnel works, it’s the site that doesn’t respond.' }, { expression: 'lead(530)', vaut: 'look at the tunnel', message: '530: Cloudflare can no longer reach the machine.' }, { expression: 'lead(404)', vaut: 'other problem', message: 'Other codes must give “other problem.”' }] } }],
  questions: [
    { id: 'box', q: 'Why didn’t we configure anything on the router?', choix: ['The connection starts from the site’s machine', 'The router is broken', 'Cloudflare owns the router'], bonne: 0, explication: 'The router lets connections out: the tunnel is one of them.' },
    { id: 'croire', q: 'Why not always believe the header that gives the visitor’s address?', choix: ['It’s too long', 'Without an intermediary, a visitor can make it up', 'It’s in English'], bonne: 1, explication: 'You only believe it when it comes from a known intermediary.' },
    { id: 'c530', q: 'The site shows 530. What do you check first?', choix: ['That the machine is on and the tunnel is running', 'The password', 'The theme color'], bonne: 0, explication: 'Cloudflare can no longer reach the machine.' },
    { id: 'sortante', q: 'Why does the router let the tunnel through?', choix: ['It knows Cloudflare', 'The connection starts from home', 'Its firewall is off'], bonne: 1, explication: 'An outgoing connection is usually accepted.' },
    { id: 'alias', q: 'What is a CNAME?', choix: ['A name that points to another name', 'A password', 'An IP address'], bonne: 0, explication: 'It’s an alias in the DNS.' }
  ]
});
