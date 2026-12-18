COURS.registre.notion({
  id: 'integration-continue', titre: 'Automatic checks on every push', synonymes: ['continuous integration', 'CI', 'GitHub Actions', 'workflow'],
  theme: 'git', niveau: 'intermédiaire', duree: '6 min', avant: ['git', 'tester', 'github'],
  resume: 'You’ll know what continuous integration is, and be able to read a small check file.',
  html: String.raw`
<p>You’ve written tests. You still have to remember to run them. <b>Continuous integration</b> (<i>CI</i>) runs them for you: on every push to GitHub, a computer lent by the service fetches the code, installs what’s needed and runs the checks.</p>
<h2>A file that describes the steps</h2>
<p>On GitHub, these checks are called <b>GitHub Actions</b>. They’re described in a file in the <code>.github/workflows/</code> folder:</p>
<pre>name: Tests
on: [push, pull_request]
jobs:
  tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm test</pre>
<p>Read it from top to bottom: on every push or proposed change, on an Ubuntu machine, fetch the code, install the libraries, run the tests.</p>
<h2>Green or red</h2>
<p>GitHub shows a green check mark if everything passes, a red cross otherwise, next to each push. You see right away which change broke something, before visitors find out.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Ignoring the red cross.</b> Errors pile up, and nobody knows which one matters anymore.</li>
<li><b>Putting a secret in the file.</b> The file is in the repository. Secrets go in the repository’s settings.</li></ul>`,
  questions: [
    { id: 'quoi', q: 'What does continuous integration do?', choix: ['It runs the checks on every push', 'It writes the tests', 'It puts the site online without tests'], bonne: 0, explication: 'A lent computer runs your tests for you.' },
    { id: 'quand', q: 'With <code>on: [push]</code>, when do the checks run?', choix: ['Once a month', 'On every push to GitHub', 'Never'], bonne: 1, explication: '<code>push</code> means sending your commits.' },
    { id: 'rouge', q: 'A red cross next to a push means…', choix: ['everything is fine', 'the repository is private', 'a check failed'], bonne: 2, explication: 'Look at which one before going on.' }
  ],
  retenir: ['Continuous integration runs the tests on every push.', 'On GitHub, it’s described in <code>.github/workflows/</code>.', 'A red cross gets fixed right away.']
});
