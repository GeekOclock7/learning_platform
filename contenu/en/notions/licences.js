COURS.registre.notion({
  id: 'licences', titre: 'Licenses and a project’s files', synonymes: ['license', 'licence', 'MIT', 'Creative Commons', 'LICENSE', 'copyright'],
  theme: 'git', niveau: 'débutant', duree: '6 min', avant: ['github', 'markdown'],
  resume: 'You’ll know what a license says, and which files go with a shared project.',
  html: String.raw`
<p>Everything you write is protected by <b>copyright</b>, even when published. Without permission, nobody may copy or change it. A <b>license</b> is that permission: it says what others may do, and on what conditions.</p>
<h2>The most common ones</h2>
<table><tr><th>License</th><th>In short</th></tr><tr><td>MIT</td><td>do what you want with it, just keep the author’s name and the license text</td></tr><tr><td>GPL</td><td>free too, but what you build from it must stay free</td></tr><tr><td>CC BY</td><td>for texts and images: free reuse, crediting the author</td></tr><tr><td>OFL</td><td>for fonts: free, with their license attached</td></tr></table>
<p>These courses, for example, are under MIT for the code and CC BY for the texts.</p>
<h2>A project’s files</h2>
<ul><li><code>README.md</code>: what the project is for, how to run it;</li><li><code>LICENSE</code>: the license text;</li><li><code>.gitignore</code>: what Git must not track;</li><li>sometimes <code>AGENTS.md</code>: instructions for coding assistants that change the project.</li></ul>
<p>When you use someone else’s font, image or library, keep its license file next to it: it’s often the only condition.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Believing public code is free to reuse.</b> Without a license, it’s visible, but not reusable.</li>
<li><b>Removing a font’s license file.</b> The license usually requires it to go along.</li></ul>`,
  questions: [
    { id: 'sans', q: 'Can a public repository without a license be copied freely?', choix: ['Yes, it’s public', 'Yes, after a year', 'No, copyright applies'], bonne: 2, explication: 'Visible doesn’t mean reusable.' },
    { id: 'mit', q: 'What does the MIT license mainly ask?', choix: ['To keep the author’s name and the license', 'To pay', 'To change nothing'], bonne: 0, explication: 'It’s one of the most permissive.' },
    { id: 'police', q: 'A free font often has to come with its license file.', vf: true, explication: 'That’s the case with the OFL license.' }
  ],
  retenir: ['Without a license, nothing is reusable.', 'MIT for code, CC BY for texts, OFL for fonts.', 'README, LICENSE and .gitignore go with a project.']
});
