COURS.registre.notion({
  id: 'installer-logiciel', titre: 'Installing software with one command', synonymes: ['apt', 'winget', 'package manager', 'installation'],
  theme: 'terminal', niveau: 'débutant', duree: '7 min', avant: ['lire-commande'],
  resume: 'You’ll be able to read an install command and understand where the software comes from.',
  html: String.raw`
<p>Instead of finding a website, downloading a file and clicking “Next”, you can ask for software by name. The program that handles this is a <b>package manager</b>. A <b>package</b> is software that is ready to install.</p>
<div class="analogie"><p>It’s your phone’s app store, but with commands: a catalog, a name, and the installation runs by itself.</p></div>
<table><tr><th>System</th><th>Tool</th><th>Example</th></tr><tr><td>Debian, Ubuntu (Linux)</td><td><code>apt</code></td><td><code>sudo apt install curl</code></td></tr><tr><td>Windows</td><td><code>winget</code></td><td><code>winget install --id Git.Git -e</code></td></tr></table>
<h2>Two steps on Linux</h2>
<pre>sudo apt update          # read the catalog again
sudo apt install curl    # install the software</pre>
<p><code>apt update</code> installs nothing: it refreshes the <b>list</b> of what exists. Without it, <code>apt</code> may look for a version that is gone. <code>sudo</code> is needed because installing changes the whole system.</p>
<h2>After the installation</h2>
<p>Check by asking for the version, for example <code>git --version</code>. If it isn’t found, first check its spelling and the install message. On Windows, also close the terminal and open it again: it then reads the list of folders where programs live. This list is called the <b>PATH</b>.</p>
<h2>What about npm?</h2>
<p><code>apt</code> and <code>winget</code> install software for the computer. <code>npm</code> installs libraries for a JavaScript project. They are two different catalogs.</p>
<h2>A publisher’s repositories</h2>
<p>Some software isn’t in Debian’s or Ubuntu’s list. Its publisher then provides its own <b>repository</b>. You download its <b>signing key</b>, then add a line to <code>apt</code>’s sources with <code>signed-by=</code>: <code>apt</code> will only accept packages from that repository signed with that key. A package changed on the way would be refused.</p>
<p>A <code>.deb</code> file downloaded by hand also installs, with <code>sudo apt install ./file.deb</code>, but it won’t update on its own.</p>
<h2>Download, read, then run</h2>
<p>Many guides offer a line that downloads a script and runs it at once. It’s quick, but you run a program you haven’t read, often with <code>sudo</code>. The right habit: download the script, read it, then run it, and only from the software’s official site.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Copying a random install command.</b> With <code>sudo</code>, it can do anything. Check the software’s name and prefer the official catalog.</li>
<li><b>Using the wrong system’s tool.</b> <code>apt</code> doesn’t exist on Windows, and <code>winget</code> doesn’t exist on Linux.</li></ul>`,
  questions: [
    { id: 'source', q: 'Where does software installed with <code>apt</code> come from?', choix: ['An online catalog', 'A USB drive', 'The browser'], bonne: 0, explication: 'The system knows the address of these catalogs and checks what it receives.' },
    { id: 'apt', q: 'What does <code>sudo apt update</code> do?', choix: ['It installs all software', 'It refreshes the list of available software', 'It restarts the machine'], bonne: 1, explication: 'Installing comes next, with <code>apt install</code>.' },
    { id: 'introuvable', q: 'On Windows, right after a successful install, the command is “not found”. What do you try first?', choix: ['Reinstall the system', 'Delete the software', 'Close the terminal and open it again'], bonne: 2, explication: 'The terminal then reads again the folders where programs live.' }
  ],
  retenir: ['A package manager installs software by name.', '<code>apt</code> for Debian and Ubuntu, <code>winget</code> for Windows.', 'Then check with the command that shows the version.']
});
