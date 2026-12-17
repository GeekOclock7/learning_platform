COURS.registre.notion({
  id: 'nom-de-domaine', titre: 'Domain names', synonymes: ['domain', 'dns', 'subdomain'],
  theme: 'web', niveau: 'débutant', duree: '7 min', avant: ['adresse-ip'],
  resume: 'You’ll know how a name like example.com leads to the right machine.',
  html: String.raw`
<p>An IP address is hard to remember. So we use a <b>domain name</b>, like <code>example.com</code>.</p>
<p>Machines, however, always need the IP address. A service does the translation: the <b>DNS</b>.</p>
<div class="analogie"><p>In your phone, you pick “Lea” and it dials the number. The DNS is the Internet’s address book: you give a name, it gives back the IP address.</p></div>
<h2>What happens</h2>
<ol><li>You type <code>example.com</code>.</li><li>Your browser asks the DNS for the IP address of this name.</li><li>The DNS answers, for example, <code>192.0.2.10</code>.</li><li>Your browser sends its request to that machine.</li></ol>
<h2>Reading a name</h2>
<p>A name is read <b>from right to left</b>. Take <code>courses.example.com</code>:</p>
<ul><li><code>com</code> is the ending, chosen from a list: <code>org</code>, <code>net</code>…;</li><li><code>example</code> is the name chosen by the owner;</li>
<li><code>courses</code> is a <b>subdomain</b>. The owner of <code>example.com</code> can create as many as they like, without buying them.</li></ul>
<p>The DNS can also answer with <b>another name</b> instead of an IP address. This alias is called a <b>CNAME</b>. It’s like a post office forwarding mail: if the final address changes, the alias still works.</p>
<p>A domain name is rented, usually by the year, from a specialized company. If it isn’t renewed, someone else can take it.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Fake sites.</b> <code>mybank.example.com</code> belongs to <code>example.com</code>, not to your bank. Always look at the end of the name, just before the first <code>/</code>.</li>
<li><b>A change isn’t instant.</b> DNS answers are kept in memory for a while. A change can take from a few minutes to a day or two to be seen everywhere.</li></ul>`,
  questions: [
    { id: 'dns', q: 'What is the DNS for?', choix: ['To draw the page', 'To find the IP address that matches a name', 'To protect passwords'], bonne: 1, explication: 'It’s the Internet’s directory: a name goes in, an IP address comes out.' },
    { id: 'sous', q: 'In <code>blog.example.com</code>, what is the subdomain?', choix: ['<code>blog</code>', '<code>example</code>', '<code>com</code>'], bonne: 0, explication: 'It sits in front of the main name, <code>example.com</code>.' },
    { id: 'arnaque', q: 'Who owns <code>taxes.free-gift.com</code>?', choix: ['The tax office', 'The owner of <code>free-gift.com</code>', 'Nobody'], bonne: 1, explication: 'You read from right to left. Any owner can create a subdomain with any word they like.' }
  ],
  retenir: ['A domain name is an easy-to-remember name for reaching a machine.', 'The DNS translates this name into an IP address.', 'A name is read from right to left: the end tells you who the owner is.']
});
