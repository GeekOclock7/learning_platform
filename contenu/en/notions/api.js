COURS.registre.notion({
  id: 'api', titre: 'APIs', synonymes: ['api', 'programming interface', 'quota'],
  theme: 'web', niveau: 'débutant', duree: '9 min', avant: ['http', 'json'],
  resume: 'You’ll know how one program asks another for a service, and why there is often a key and a limit.',
  html: String.raw`
<p>A website is made for humans: it has buttons, images, colors. A program doesn’t need any of that, it just wants the information. An <b>API</b> is an entrance designed for programs.</p>
<div class="analogie"><p>At a restaurant, you don’t walk into the kitchen. You pick from the menu and place your order. The API is that menu: it says what you can ask for, how to ask for it and what you’ll get. What happens in the kitchen is none of your business.</p></div>
<h2>An example</h2>
<p>A weather app doesn’t have a thermometer in every city. It queries the API of a specialized service:</p>
<pre>GET https://api.example.com/weather?city=Boston</pre>
<p>The part after <code>?</code> specifies the request: the city is Boston. The response is often in JSON:</p>
<pre>{ "city": "Boston", "temperature": 18, "rain": false }</pre>
<p>The app reads <code>temperature</code> and displays it nicely.</p>
<h2>The key</h2>
<p>Many APIs ask for a <b>key</b>, a long personal code that says who is making the request. Protect it like a password: anyone who finds it can pretend to be you.</p>
<h2>The quota</h2>
<p>Answering costs work. So the service often limits the number of requests, for example 1,000 a day. This limit is called a <b>quota</b>. Beyond it, the API often answers with the code <code>429</code>, “too many requests”.</p>`,
  ateliers: [{
    id: 'lire-reponse', type: 'javascript', titre: 'Use an API response',
    consigne: '<p>An API response is already stored under the name <code>response</code>, thanks to <code>const</code>. Display only the temperature. To read one field of a record, write the record’s name, a dot, then the field’s name.</p>',
    indice: 'The city is read with <code>response.city</code>. Do the same with the <code>temperature</code> field.',
    depart: 'const response = { "city": "Boston", "temperature": 18, "rain": false };\nconsole.log(response.city);',
    solution: 'const response = { "city": "Boston", "temperature": 18, "rain": false };\nconsole.log(response.temperature);', attendu: { sortie: '18' }
  }],
  pieges: String.raw`<ul><li><b>Publishing your key.</b> A key put online by mistake must be replaced at the service. Deleting it from the file isn’t enough, because someone may have copied it.</li>
<li><b>Counting on a perfect response.</b> The other service can be down, slow, or change. A good program plans for that.</li></ul>`,
  questions: [
    { id: 'role', q: 'Who is an API mainly meant for?', choix: ['Programs', 'Visitors of a site', 'Graphic designers'], bonne: 0, explication: 'It returns information that’s easy for a program to use, with no layout.' },
    { id: 'cle', q: 'Your API key was published by mistake. What should you do?', choix: ['Delete it from the file, that’s enough', 'Replace it with a new one at the service', 'Wait'], bonne: 1, explication: 'It may have been copied. The old one has to stop working.' },
    { id: 'quota', q: 'An API answers <code>429</code>. What’s going on?', choix: ['The page doesn’t exist', 'There were too many requests', 'The response is empty'], bonne: 1, explication: 'The quota or the maximum speed has been exceeded. You have to wait or make fewer requests.' }
  ],
  retenir: ['An API lets one program ask another for a service.', 'An API key is protected like a password.', 'A quota limits the number of requests.']
});
