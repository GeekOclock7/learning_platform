COURS.registre.notion({
  id: 'bac-a-sable', titre: 'The sandbox', synonymes: ['sandbox', 'isolation', 'iframe sandbox'],
  theme: 'securite', niveau: 'intermédiaire', duree: '6 min', avant: ['programme', 'injection'],
  resume: 'You’ll know why code you don’t know gets locked in, and what you lose by letting it out.',
  html: String.raw`
<p>Every day, your browser runs code written by strangers: the code of the sites you visit. So it locks it in a <b>sandbox</b>, an area with no access to the rest of the computer. A malicious page can neither read your files nor start a program.</p>
<div class="analogie"><p>In a sandbox, a child builds and knocks down whatever they want. The sand stays in the box, and the garden around it isn’t damaged.</p></div>
<h2>Wherever other people’s code runs</h2>
<ul><li>a <b>browser controlled by a program</b>, which visits pages for it;</li><li>a <b>frame</b> (<code>iframe</code>) that shows a page within a page: the <code>sandbox</code> attribute takes rights away from it;</li><li>a <b>worker</b>, a separate program that runs a calculation without touching the page.</li></ul>
<p>These courses use the last two: your exercise code runs in a worker or in an isolated frame. It can’t read your progress.</p>
<h2>The option to avoid</h2>
<p>Some guides suggest starting a browser with <code>--no-sandbox</code>, because it’s easier to install. That removes the protection. Only do it as a last resort, knowing why, and never to visit just any page.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Removing the sandbox to make an installation work.</b> First look for the real cause. Otherwise, note it and plan to put it back.</li>
<li><b>Believing a well-known site is risk-free.</b> A page may show an ad or a text written by someone else.</li></ul>`,
  questions: [
    { id: 'role', q: 'What is a sandbox for?', choix: ['Speeding up code', 'Keeping code from touching the rest of the computer', 'Backing up'], bonne: 1, explication: 'It limits the damage of malicious code.' },
    { id: 'retirer', q: 'Starting a browser with <code>--no-sandbox</code> has no consequences.', vf: false, explication: 'It removes its main protection.' },
    { id: 'cadre', q: 'What does the <code>sandbox</code> attribute do on a frame?', choix: ['It takes rights away from the page shown', 'It enlarges the frame', 'It hides it'], bonne: 0, explication: 'The page inside is locked in.' }
  ],
  retenir: ['A sandbox locks in code you don’t know.', 'Removing it means removing the protection.', 'Keep other people’s code locked in.']
});
