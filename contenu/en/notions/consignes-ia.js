COURS.registre.notion({
  id: 'consignes-ia', titre: 'Writing instructions for an AI', synonymes: ['prompt', 'instruction', 'temperature', 'generative AI'],
  theme: 'services', niveau: 'intermédiaire', duree: '8 min', avant: ['ia-locale'],
  resume: 'You’ll be able to write a clear prompt for a language model, and tune how creative its answers are.',
  html: String.raw`
<p>A language model, like those behind chat assistants, writes the most likely continuation of a text. What you give it, the <b>prompt</b>, decides almost everything about the quality of the answer.</p>
<h2>A good prompt</h2>
<ul><li><b>The role and the task</b>: “You correct the mistakes in a French text.”</li><li><b>The limits</b>: “Don’t change the meaning. Don’t invent any facts. No introductory sentence.”</li><li><b>The expected format</b>: “Return only the corrected text.”</li><li><b>Examples</b>: two or three texts in the desired tone are worth more than a long description.</li></ul>
<h2>Temperature</h2>
<p>The <b>temperature</b> sets how unpredictable it is. Close to 0, the model almost always picks the most likely word: stable answers, good for correcting. Higher, it dares less expected choices: useful for a draft, risky for facts.</p>
<h2>Always reread</h2>
<p>A model can confidently write something false. Its suggestion must stay a <b>suggestion</b>: a human reads it, corrects it, and decides to use it. And you don’t hand it private data if the model runs on someone else’s machine.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Writing a vague prompt.</b> “Improve this text” lets the model change everything. Say what it may touch, and what it must not.</li>
<li><b>Publishing without rereading.</b> A mistake stated confidently is still a mistake, and it carries your name.</li></ul>`,
  questions: [
    { id: 'exemple', q: 'What helps a model most to strike the right tone?', choix: ['A few examples in that tone', 'A prompt in capitals', 'A very high temperature'], bonne: 0, explication: 'It imitates what you show it.' },
    { id: 'temperature', q: 'Which temperature for correcting mistakes?', choix: ['Very high', 'Low, close to 0', 'It doesn’t matter'], bonne: 1, explication: 'You want stable output, without initiative.' },
    { id: 'verifier', q: 'You can publish what the model writes directly.', vf: false, explication: 'It can be confidently wrong. A human rereads and decides.' }
  ],
  retenir: ['A prompt states the role, the task, the limits and the format.', 'Low temperature to correct, higher to create.', 'The answer stays a suggestion a human rereads.']
});
