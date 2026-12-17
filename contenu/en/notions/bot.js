COURS.registre.notion({
  id: 'bot', titre: 'Bots', synonymes: ['webhook', 'robot', 'chatbot'],
  theme: 'services', niveau: 'débutant', duree: '7 min', avant: ['api', 'jeton-acces'],
  resume: 'You’ll understand how a program sends messages and answers commands in a chat app.',
  html: String.raw`
<p>A <b>bot</b> is an account run by a program. In a chat app like Discord or Telegram, it can send alerts, answer a command, or react to a button.</p>
<div class="analogie"><p>It’s a clerk at a counter who follows a precise instruction: “if someone asks for the schedule, answer this.” Outside that instruction, it can’t do anything.</p></div>
<h2>Two ways to send a message in Discord</h2>
<table><tr><th></th><th>Webhook</th><th>Bot</th></tr><tr><td>It is…</td><td>a secret web address</td><td>an account with a token</td></tr><tr><td>It can…</td><td>only send</td><td>send, listen, answer</td></tr><tr><td>For…</td><td>a simple alert</td><td>commands and buttons</td></tr></table>
<p>The word <i>webhook</i> changes meaning a little from one service to another: it’s always an address that one program calls to notify another. With some services, it’s your program that gets notified.</p>
<h2>How it reacts</h2>
<p>The program stays connected to the chat app. When someone types <code>/weather Lyon</code>, the chat app notifies it, and it runs the function set up for that. You already know this principle: it’s the one behind a button that waits for a click.</p>
<h2>Ask for the minimum</h2>
<p>When you create a bot, you choose its <b>permissions</b>. If it only sends messages, it doesn’t need to be able to delete them. The fewer rights it has, the less damage a mistake or a stolen token can do.</p>`,
  ateliers: [{ id: 'commande', type: 'javascript', titre: 'Answer a command', consigne: '<p>The bot knows <code>/hello</code>. Add the command <code>/help</code>, which answers <code>Commands: /hello, /help</code>. For any other message, it answers nothing (<code>null</code>).</p>',
    indice: 'Add a second <code>if</code>, modeled on the first one, before <code>return null</code>.',
    depart: 'function reply(message) {\n  if (message === "/hello") {\n    return "Hello!";\n  }\n  return null;\n}\n\nconsole.log(reply("/help"));', solution: 'function reply(message) {\n  if (message === "/hello") {\n    return "Hello!";\n  }\n  if (message === "/help") {\n    return "Commands: /hello, /help";\n  }\n  return null;\n}\n\nconsole.log(reply("/help"));',
    attendu: { tests: [{ expression: 'reply("/help")', vaut: 'Commands: /hello, /help', message: 'The answer to /help isn’t right yet.' }, { expression: 'reply("/hello")', vaut: 'Hello!', message: '/hello must keep working.' }, { expression: 'reply("hi everyone")', vaut: null, message: 'The bot must not answer ordinary messages.' }] } }],
  pieges: String.raw`<ul><li><b>Running two copies of the program.</b> The bot is connected twice and every alert arrives in duplicate.</li>
<li><b>Not checking who clicks.</b> An important action must check the person’s rights, not just display the button.</li></ul>`,
  questions: [
    { id: 'webhook', q: 'You only want to receive an alert in a Discord channel. The simplest option is…', choix: ['a webhook', 'a bot with every permission', 'a new website'], bonne: 0, explication: 'It only sends, and that’s enough here.' },
    { id: 'double', q: 'Every alert arrives twice. What’s the most likely cause?', choix: ['The chat app is down', 'The program is running as two copies', 'The token has expired'], bonne: 1, explication: 'Both copies are connected and each one sends the message.' },
    { id: 'droits', q: 'You should give a bot every permission, to be safe.', vf: false, explication: 'Give it only what it needs: that’s the principle of least privilege.' }
  ],
  retenir: ['A bot is an account run by a program.', 'In Discord, a webhook sends; a bot sends and answers.', 'Give it the minimum permissions.']
});
