COURS.registre.notion({
  id: 'proxy-tunnel', titre: 'Proxy and tunnel', synonymes: ['proxy', 'reverse proxy', 'tunnel', 'cloudflare', 'certificate'],
  theme: 'exploitation', niveau: 'intermédiaire', duree: '9 min', avant: ['http', 'nom-de-domaine', 'port'],
  resume: 'You’ll understand how a site hosted at home can be visible on the Internet without opening your house to everyone.',
  html: String.raw`
<p>At home, your router lets requests go out, but blocks the ones that arrive from outside. That’s good protection. So how do you show the world a site hosted at home?</p>
<h2>Opening a port</h2>
<p>You can ask the router to let visits through to one machine. It’s simple, but your home address becomes visible and the machine takes every attack directly.</p>
<h2>Going through an intermediary</h2>
<p>A <b>proxy</b> is an intermediary. Placed in front of a site, it’s called a <i>reverse proxy</i>. Visitors talk to the proxy, which passes the request to the site and brings back the response.</p>
<div class="analogie"><p>In a hotel, you ask the front desk for the person in room 12. The desk calls them and answers you. You don’t know where the room is, and troublemakers stay at the lobby.</p></div>
<p>It can also keep copies of frequently requested files, filter attacks, and handle HTTPS.</p>
<p>To the site, every visit then seems to come from the proxy. So the proxy adds the visitor’s address in a header, often named <code>X-Forwarded-For</code>. The site must only trust it if it really is behind that proxy: otherwise, anyone could write it.</p>
<h2>The tunnel</h2>
<p>That leaves the router, which blocks incoming connections. The trick: the machine at home <b>calls</b> the intermediary and keeps the line open. Since the call starts from the inside, the router accepts it. Visits then travel over this line: that’s a <b>tunnel</b>. Cloudflare offers this service.</p>
<pre>Visitor → intermediary ⇄ tunnel ⇄ machine at home</pre>
<h2>The certificate</h2>
<p>For HTTPS, you need to prove that the site really is the one it claims to be. A <b>certificate</b> is an ID card, issued by an organization that browsers recognize. The intermediary can take care of it.</p>
<h2>Reading a failure</h2>
<p>A <code>502</code> code often means: “the intermediary works, but the site behind it isn’t responding properly.” The problem is then on your side, not the visitor’s.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Thinking everything is protected.</b> The tunnel also brings visitors all the way to the site. Passwords and checks remain essential.</li>
<li><b>Seeing the same address everywhere.</b> The site receives every visit from the intermediary. To learn the real visitor, it reads a piece of information added by the intermediary, and should believe it only if it really comes from there.</li></ul>`,
  questions: [
    { id: 'tunnel', q: 'Why does the router accept the tunnel?', choix: ['Because it’s opened from the inside', 'Because it’s free', 'Because the router is off'], bonne: 0, explication: 'The router lets connections out. It’s the machine at home that makes the call.' },
    { id: 'p502', q: 'A site behind a proxy shows 502. Where do you look first?', choix: ['On the visitor’s computer', 'On the site’s side, behind the proxy', 'In the search engine'], bonne: 1, explication: 'The proxy did receive the visit, but doesn’t get a good response from the site.' },
    { id: 'certificat', q: 'What is a certificate for?', choix: ['To prove the site’s identity', 'To speed up the page', 'To guarantee the site is honest'], bonne: 0, explication: 'It proves the site’s name, not the good faith of its owner.' }
  ],
  retenir: ['A proxy receives visits in place of the site.', 'A tunnel starts from the inside: no port to open.', '502: the intermediary works, the site behind it doesn’t.']
});
