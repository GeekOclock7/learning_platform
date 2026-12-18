COURS.registre.chapitre({
  id: 'assistant', projet: 'site-notation', titre: 'The writing assistant',
  resume: 'You’ll know how an AI installed on a PC helps a site located elsewhere.',
  notions: ['ia-locale', 'proxy-tunnel', 'file-attente', 'consignes-ia'],
  exemples: {
    'ia-locale': { section: 'an-ai-at-home', texte: 'a model running on the administrator’s computer.' },
    'proxy-tunnel': { section: 'a-bridge-between-the-pc-and-the-server', texte: 'a tunnel opened from home.' },
    'file-attente': { section: 'one-request-at-a-time', texte: 'a “busy” answer rather than a frozen computer.' },
    'consignes-ia': { section: 'the-writing-tools', texte: 'instructions, tone examples, and a temperature per task.' }
  },
  html: String.raw`
<h2>An AI at home</h2>
<p>The administrator can ask for help with writing: rephrasing, summarizing, correcting. The language model runs with Ollama on <b>their</b> computer, which has a good graphics card. There is nothing to pay per request, and the texts don’t go to another company.</p>
<h2>A bridge between the PC and the server</h2>
<p>The site is on a rented server, the AI on the PC. How do they talk? The PC itself opens an <b>SSH tunnel</b> to the server. The server can then reach the AI as if it were right there.</p>
<pre>browser ──► site’s server ──► tunnel ──► PC: model</pre>
<p>Nothing is open on the Internet, and only the administrator can use this feature. If the PC goes to sleep, the tunnel reconnects by itself when it wakes up.</p>
<h2>One request at a time</h2>
<p>A graphics card handling two long texts together slows both down. During an answer, a new request gets a clear message: “the assistant is already writing”.</p>
<h2>A hundred seconds of silence</h2>
<p>Long texts always failed at the same moment. The intermediary that connects visitors to the site cuts off a request that stays <b>100 seconds</b> without any response. The AI was still thinking.</p>
<p>The solution: send the answer as it is written. The first word leaves quickly, then the others follow. The connection is never silent again, and you see the text being written.</p>
<p>Another clue to remember: a failure that always comes after the <b>same amount of time</b> often comes from a time limit.</p>
<h2>If the PC is off</h2>
<p>The assistant says it’s unavailable, and the rest of the site works. Nobody else notices. And in every case, a person rereads before publishing.</p>
<h2>The writing tools</h2>
<ul><li><b>Checking the French</b>: the text goes to the grammar checker only on a click. If the text was edited by hand in the meantime, the list of mistakes is removed: their positions are no longer reliable.</li><li><b>Missing translations</b>: a box counts the games without an English summary and offers to translate them in one go. It disappears when there are none left.</li><li><b>Writing assistant</b>: the model’s suggestion is shown separately. Nothing changes until the administrator clicks “Use”, and nothing is published without them.</li></ul><p>The model’s instructions follow simple rules: careful French, “you only suggest”, “never invent precise facts”, no introductory sentence, and a few published verdicts as tone examples. Each task has its temperature: 0.1 to correct, up to 0.7 for a draft.</p><p>The “Rate” button on game cards is a real form: it works even before the JavaScript has loaded.</p>`,
  ateliers: [],
  questions: [
    { id: 'eteint', q: 'The administrator’s PC is off. What happens?', choix: ['Only the assistant is unavailable', 'The whole site stops', 'The database is lost'], bonne: 0, explication: 'This help is optional.' },
    { id: 'flux', q: 'Why send the answer as it is written?', choix: ['To make it more accurate', 'So the connection isn’t cut', 'To hide it'], bonne: 1, explication: 'Too long a silence gets the request cut off.' },
    { id: 'relire', q: 'A text written with the AI’s help is reread by a person.', vf: true, explication: 'A model can be confidently wrong.' },
    { id: 'outils-clic', q: 'When does the text go to the grammar checker?', choix: ['Only on a click', 'At every letter typed', 'Every night'], bonne: 0, explication: 'Nothing is sent unintentionally.' },
    { id: 'outils-temperature', q: 'Why a temperature of 0.1 to correct?', choix: ['For more imagination', 'For predictable output, without initiative', 'To go faster'], bonne: 1, explication: 'You want corrections, not a rewrite.' },
    { id: 'outils-publier', q: 'The assistant can publish on its own.', vf: false, explication: 'Its suggestion only replaces the text after “Use”, then the usual save.' }
  ]
});
