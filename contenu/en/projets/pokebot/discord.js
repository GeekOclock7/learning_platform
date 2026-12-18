COURS.registre.chapitre({
  id: 'discord', projet: 'pokebot', titre: 'The Discord bot',
  resume: 'You’ll learn how a good deal makes your phone ring, and what happens when you click.',
  notions: ['bot', 'authentification', 'evenement', 'texte', 'script', 'tester'],
  exemples: {
    bot: { section: 'a-bot-rather-than-a-webhook', texte: 'it sends alerts, but also answers commands.' },
    evenement: { section: 'reacting-to-a-click', texte: 'a Discord button is listened to like a web page button.' },
    authentification: { section: 'who-clicked', texte: 'the bot checks permissions before acting.' },
    'texte': { section: 'finding-a-channel-by-its-name', texte: 'a name stripped of its accents and capital letters.' },
    'script': { section: 'preparing-the-channels-safely', texte: 'a script that shows before it acts.' },
    'tester': { section: 'the-weekly-report', texte: 'messages checked without sending anything.' }
  },
  html: String.raw`
<h2>A bot rather than a webhook</h2>
<p>PokéBot sends alerts to several channels, but it also answers two commands: <code>/cote</code> (French for “market value”) gives the price of a card, and <code>/manque</code> (“missing”) lists the cards missing from a goal. A webhook can only send; so a bot was needed.</p>
<p>When it connects, it announces what it wants to receive from Discord. Here, only the list of channels. It does <b>not</b> ask to read members’ messages: it doesn’t need to.</p>
<h2>What the bot announces</h2>
<table><tr><th>Message</th><th>Channel</th></tr><tr><td>Vinted alert, with the photo, price and verdict</td><td>chosen for each alert</td></tr><tr><td>a product back in stock</td><td>chosen for each store</td></tr><tr><td>market value that changed by more than 15% in 7 days</td><td>found by its name</td></tr><tr><td>weekly report</td><td>one channel per set</td></tr><tr><td>reminder to renew a listing</td><td>chosen for the reminder</td></tr><tr><td>disk almost full, late backup</td><td>a channel reserved for the site</td></tr></table><p>The chosen channel comes from the browser. So the server checks that it really belongs to the right Discord space before writing there.</p>
<h2>A clear alert</h2>
<p>A message can be formatted with a title, an image and a color. Discord calls this an <i>embed</i>. The code builds it step by step:</p>
<pre>const embed = new EmbedBuilder()
  .setTitle(name)
  .setURL(alert.url)
  .setDescription(prix + verdict);</pre>
<p>(<code>prix</code> is French for “price.”) This formatting is written in a single function, used everywhere. All alerts look alike, and a change is made in just one place.</p>
<h2>Reacting to a click</h2>
<pre>discordClient.on('interactionCreate', handleVintedTransferButton);</pre>
<p>You recognize the idea of <code>addEventListener</code>: “when someone acts, run this function.” Each button carries an invisible label, such as <code>vinted_transfer_42</code>. On click, the bot reads the number 42, finds the alert in the database and moves it to the right channel.</p>
<h2>Two commands</h2>
<p><code>/cote Dracaufeu ex 006</code> gives a card’s price, its versions and its latest sales. The last word containing a digit is taken as the number, the rest as the name. <code>/manque</code> lists the cards missing from a goal, with their cost.</p><p>Each command is described once, at startup:</p><pre>{ name: 'cote', description: "A card's market value",
  options: [{ type: 3, name: 'carte', required: true }] }</pre><p>The answers come from the database, without any request to eBay. Discord limits a message to 2,000 characters: the bot cuts a little before that.</p>
<h2>Who clicked?</h2>
<p>Anyone who sees the message also sees the button. So the bot checks their permissions <b>at the moment of the click</b>. Replies to commands are visible only to the person who requested them.</p>
<h2>Three seconds to answer</h2>
<p>Discord expects an answer within 3 seconds, otherwise it shows an error. So the bot immediately answers “thinking,” does its work, then completes its message. It’s a good habit everywhere: show quickly that the request arrived.</p>
<h2>Duplicate alerts</h2>
<p>If PokéBot runs on two machines at once, the bot is connected twice and everything arrives in duplicate. The project’s rule is strict: <b>only one machine at a time</b>.</p>
<h2>Finding a channel by its name</h2>
<p>The bot doesn’t keep each channel’s number. It searches by <b>name</b>, after removing accents, capital letters and signs:</p><pre>const n = x =&gt; String(x || '').toLowerCase().normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');</pre><p>“Daily Prices” and “daily-prices” then become identical. If you recreate a channel, there’s nothing to set up.</p>
<h2>The weekly report</h2>
<p>Every Monday morning, the bot sends one report per set, one every 20 seconds. It keeps the previous report to show what changed.</p><p>The functions that compose the text are <b>pure</b>: you give them market values, they give back a message, without reading the database or talking to Discord. So you can check them without sending anything.</p>
<h2>Not repeating itself</h2>
<p>A card whose price moved is announced once a week at most. A table remembers the date of each message. If the channel can’t be found, nothing is recorded as sent: the alert will go out later.</p>
<h2>Preparing the channels safely</h2>
<p>A script creates the missing channels. By default, it only does a <b>dry run</b>: it shows what it would do. You have to add an option to make it act. It never deletes or renames anything.</p><p>The bot only gets useful permissions: see the channels, write, attach links. It isn’t an administrator. If it needs one more right to create channels, that right is removed afterward.</p>`,
  ateliers: [{ id: 'etiquette', type: 'javascript', titre: 'Read a button’s label', consigne: '<p>The label <code>transfer_42</code> contains a number. Complete <code>getNumber</code> to return that number <b>as a number</b>, or <code>null</code> if the label doesn’t start with <code>transfer_</code>.</p>',
    indice: '<code>split("_")</code> cuts a text at each underscore: <code>"transfer_42".split("_")</code> gives <code>["transfer", "42"]</code>. <code>Number("42")</code> gives the number 42.',
    depart: 'function getNumber(label) {\n  if (!label.startsWith("transfer_")) {\n    return null;\n  }\n  return 0;\n}\n\nconsole.log(getNumber("transfer_42"));', solution: 'function getNumber(label) {\n  if (!label.startsWith("transfer_")) {\n    return null;\n  }\n  return Number(label.split("_")[1]);\n}\n\nconsole.log(getNumber("transfer_42"));',
    attendu: { tests: [{ expression: 'getNumber("transfer_42")', vaut: 42, message: 'transfer_42 should give the number 42.' }, { expression: 'getNumber("transfer_7")', vaut: 7, message: 'transfer_7 should give 7.' }, { expression: 'getNumber("other_42")', vaut: null, message: 'Any other label should give null.' }] } }],
  questions: [
    { id: 'pourquoi', q: 'Why a bot and not a webhook?', choix: ['Because it has to answer commands', 'Because it’s cheaper', 'Because Discord forbids webhooks'], bonne: 0, explication: 'A webhook only sends.' },
    { id: 'lecture', q: 'The bot doesn’t ask to read members’ messages. Why is that good?', choix: ['It uses less ink', 'It doesn’t need to: fewer permissions, fewer risks', 'It’s a mistake'], bonne: 1, explication: 'You only ask for the permissions that are useful.' },
    { id: 'reflechis', q: 'Why answer “thinking” first?', choix: ['To meet the 3-second deadline', 'To make a joke', 'To count clicks'], bonne: 0, explication: 'The real result then replaces that first message.' },
    { id: 'nom', q: 'What is the advantage of finding a channel by its name?', choix: ['You can recreate it without any setup', 'It is more secret', 'Discord requires it'], bonne: 0, explication: 'Its number changes, not its name.' },
    { id: 'simulation', q: 'What does the preparation script do by default?', choix: ['It deletes old channels', 'It shows what it would do, without changing anything', 'It creates everything'], bonne: 1, explication: 'You check first, then act.' }
  ]
});
