COURS.registre.chapitre({
  id: 'discord', projet: 'pokebot', titre: 'The Discord bot',
  resume: 'You’ll learn how a good deal makes your phone ring, and what happens when you click.',
  notions: ['bot', 'authentification', 'evenement'],
  exemples: {
    bot: { section: 'a-bot-rather-than-a-webhook', texte: 'it sends alerts, but also answers commands.' },
    evenement: { section: 'reacting-to-a-click', texte: 'a Discord button is listened to like a web page button.' },
    authentification: { section: 'who-clicked', texte: 'the bot checks permissions before acting.' }
  },
  html: String.raw`
<h2>A bot rather than a webhook</h2>
<p>PokéBot sends alerts to several channels, but it also answers two commands: <code>/cote</code> (French for “market value”) gives the price of a card, and <code>/manque</code> (“missing”) lists the cards missing from a goal. A webhook can only send; so a bot was needed.</p>
<p>When it connects, it announces what it wants to receive from Discord. Here, only the list of channels. It does <b>not</b> ask to read members’ messages: it doesn’t need to.</p>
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
<h2>Who clicked?</h2>
<p>Anyone who sees the message also sees the button. So the bot checks their permissions <b>at the moment of the click</b>. Replies to commands are visible only to the person who requested them.</p>
<h2>Three seconds to answer</h2>
<p>Discord expects an answer within 3 seconds, otherwise it shows an error. So the bot immediately answers “thinking,” does its work, then completes its message. It’s a good habit everywhere: show quickly that the request arrived.</p>
<h2>Duplicate alerts</h2>
<p>If PokéBot runs on two machines at once, the bot is connected twice and everything arrives in duplicate. The project’s rule is strict: <b>only one machine at a time</b>.</p>`,
  ateliers: [{ id: 'etiquette', type: 'javascript', titre: 'Read a button’s label', consigne: '<p>The label <code>transfer_42</code> contains a number. Complete <code>getNumber</code> to return that number <b>as a number</b>, or <code>null</code> if the label doesn’t start with <code>transfer_</code>.</p>',
    indice: '<code>split("_")</code> cuts a text at each underscore: <code>"transfer_42".split("_")</code> gives <code>["transfer", "42"]</code>. <code>Number("42")</code> gives the number 42.',
    depart: 'function getNumber(label) {\n  if (!label.startsWith("transfer_")) {\n    return null;\n  }\n  return 0;\n}\n\nconsole.log(getNumber("transfer_42"));', solution: 'function getNumber(label) {\n  if (!label.startsWith("transfer_")) {\n    return null;\n  }\n  return Number(label.split("_")[1]);\n}\n\nconsole.log(getNumber("transfer_42"));',
    attendu: { tests: [{ expression: 'getNumber("transfer_42")', vaut: 42, message: 'transfer_42 should give the number 42.' }, { expression: 'getNumber("transfer_7")', vaut: 7, message: 'transfer_7 should give 7.' }, { expression: 'getNumber("other_42")', vaut: null, message: 'Any other label should give null.' }] } }],
  questions: [
    { id: 'pourquoi', q: 'Why a bot and not a webhook?', choix: ['Because it has to answer commands', 'Because it’s cheaper', 'Because Discord forbids webhooks'], bonne: 0, explication: 'A webhook only sends.' },
    { id: 'lecture', q: 'The bot doesn’t ask to read members’ messages. Why is that good?', choix: ['It uses less ink', 'It doesn’t need to: fewer permissions, fewer risks', 'It’s a mistake'], bonne: 1, explication: 'You only ask for the permissions that are useful.' },
    { id: 'reflechis', q: 'Why answer “thinking” first?', choix: ['To meet the 3-second deadline', 'To make a joke', 'To count clicks'], bonne: 0, explication: 'The real result then replaces that first message.' }
  ]
});
