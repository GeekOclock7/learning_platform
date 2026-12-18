COURS.registre.notion({
  id: 'trajet-adresse', titre: 'What happens when you type an address', synonymes: ['journey of a page', 'page load', 'rendering'],
  theme: 'web', niveau: 'débutant', duree: '8 min', avant: ['nom-de-domaine', 'http', 'langages-web', 'port'],
  resume: 'You’ll be able to tell, step by step, a page’s journey between the server and your screen.',
  html: String.raw`
<p>You type <code>https://example.com/games</code> and press Enter. In less than a second, many things happen. This lesson ties together the others in the “Web and networks” theme.</p>
<h2>The journey, step by step</h2>
<ol><li><b>Finding the IP address.</b> The browser asks a DNS server which IP address matches <code>example.com</code>. It’s the Internet’s phone book.</li><li><b>Connecting.</b> It opens a connection to that address, on port 443, the HTTPS one.</li><li><b>Securing.</b> The server shows its certificate, and both agree on an encryption key. The browser shows it next to the address, with a padlock or a small icon.</li><li><b>Requesting.</b> The browser sends an HTTP request: <code>GET /games</code>.</li><li><b>Answering.</b> The server prepares the page, sometimes by reading a database, and sends back a code (<code>200</code>) with HTML.</li><li><b>Loading the rest.</b> While reading this HTML, the browser discovers the CSS, the JavaScript and the images: it sends a request for each.</li><li><b>Displaying.</b> It builds the page, applies the style, then runs the JavaScript, which may request more data.</li></ol>
<div class="analogie"><p>It’s like ordering by mail: you look up the store’s address in the phone book, you send your order in a sealed envelope, the parcel arrives, then you assemble the furniture with the instructions.</p></div>
<h2>Where it can get stuck</h2>
<table><tr><th>Symptom</th><th>Likely step</th></tr><tr><td>“Address not found”</td><td>1, DNS</td></tr><tr><td>“Connection refused” or very slow</td><td>2, the server or a firewall</td></tr><tr><td>Security warning</td><td>3, the certificate</td></tr><tr><td>Error 404 or 500</td><td>5, the server</td></tr><tr><td>Page without style or a button that doesn’t work</td><td>6 or 7, a missing file or a JavaScript error</td></tr></table>
<p>The Network tab of the browser tools shows this whole journey, request by request.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Believing a page arrives in one go.</b> It arrives in dozens of pieces: HTML, CSS, scripts, images.</li>
<li><b>Blaming the site for “address not found”.</b> Often the name is misspelled, or DNS isn’t answering.</li></ul>`,
  questions: [
    { id: 'dns', q: 'What is the first step?', choix: ['Displaying the page', 'Finding the IP address through DNS', 'Running the JavaScript'], bonne: 1, explication: 'Without an IP address, the server can’t be reached.' },
    { id: 'ordre', q: 'After receiving the HTML, what does the browser do?', choix: ['It requests the CSS, JavaScript and images', 'It stops', 'It asks DNS again'], bonne: 0, explication: 'Each file is one more request.' },
    { id: 'cadenas', q: 'At which step does the connection become secure?', choix: ['After displaying', 'During the DNS request', 'When the server shows its certificate'], bonne: 2, explication: 'Even before sending the page request.' }
  ],
  retenir: ['DNS, connection, securing, request, response, extra files, display.', 'A page arrives in many pieces.', 'Each symptom points to a step.']
});
