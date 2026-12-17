COURS.registre.notion({
  id: 'client-serveur', titre: 'Client and server', synonymes: ['client', 'server', 'browser'],
  theme: 'web', niveau: 'débutant', duree: '7 min', avant: ['programme'],
  resume: 'You’ll know what happens between your device and a website when you open a page.',
  html: String.raw`
<p>Opening a website means making two programs talk to each other across a <a href="#/glossaire/network">network</a>:</p>
<ul><li>the <b>client</b> asks for something. For a website, that’s your <b>browser</b>: Chrome, Firefox, Edge or Safari;</li>
<li>the <b>server</b> waits for requests and answers them.</li></ul>
<div class="analogie"><p>At a restaurant, you place an order and the kitchen prepares it. You are the client. The kitchen is the computer server: it waits for orders and sends back dishes. It can serve many tables.</p></div>
<h2>Step by step</h2>
<ol><li>You click a link.</li><li>Your browser sends a demand, called a <b>request</b>.</li>
<li>The server receives it and finds or builds the page.</li><li>It sends back a <b>response</b>.</li><li>Your browser displays it.</li></ol>
<p>All of this often takes less than a second.</p>
<h2>A server is first of all a program</h2>
<p>The word “server” also refers to the machine where this program runs. It doesn’t have to be big: an old laptop can be enough for a small site. But it has to stay on and connected, or nobody gets an answer.</p>
<div class="note"><p>The same program can play both roles. A server that asks another server for the weather is, at that moment, a client.</p></div>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>“The site isn’t working” has several possible causes.</b> The problem can come from your device, the network or the server. Opening another site helps you tell which.</li>
<li><b>These lessons have no server.</b> Your browser reads the files directly from your computer. That’s why they work without a connection.</li></ul>`,
  questions: [
    { id: 'role', q: 'What is the server’s role?', choix: ['To wait for requests and answer them', 'To display the page on your screen', 'To speed up your connection'], bonne: 0, explication: 'Displaying is the client’s job, that is, the browser’s.' },
    { id: 'client', q: 'When you read a website on your phone, which one is the client?', choix: ['The owner of the site', 'The phone’s browser', 'The machine that holds the site'], bonne: 1, explication: 'In computing, the client is the program that asks. Here, it’s your browser.' },
    { id: 'machine', q: 'A server is always a very big machine.', vf: false, explication: 'It’s first of all a program that waits for requests. It can run on a small computer.' }
  ],
  retenir: ['The client asks, the server answers.', 'Your browser is a client.', 'A server is first of all a program that waits for requests.']
});
