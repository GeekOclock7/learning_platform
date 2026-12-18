COURS.registre.notion({
  id: 'virtualisation', titre: 'A computer inside the computer', synonymes: ['virtualization', 'virtual machine', 'VM', 'WSL', 'hypervisor'],
  theme: 'exploitation', niveau: 'intermédiaire', duree: '9 min', avant: ['materiel', 'service'],
  resume: 'You’ll know what a virtual machine is, and how Linux can run inside Windows.',
  html: String.raw`
<p>A piece of software can pretend to be a whole computer: processor, memory, disk. Inside it, you install a real system. This is called a <b>virtual machine</b>, or <b>VM</b>. The software that runs it is called a <b>hypervisor</b>.</p>
<div class="analogie"><p>A dollhouse has its rooms, its furniture and its doors, but it fits in your bedroom. You can rearrange it without touching your own house.</p></div>
<h2>What it’s for</h2>
<ul><li>running Linux on a Windows PC, without erasing anything;</li><li>trying something risky, then throwing it all away;</li><li>sharing a large server among several customers: a rented server is often a VM.</li></ul>
<h2>WSL: Linux inside Windows</h2>
<p>Windows offers <b>WSL</b>, the “Windows Subsystem for Linux”. A single command installs a real Linux, for example Debian:</p>
<pre>wsl --install -d Debian</pre>
<p>You then open a Debian terminal, with the same commands as on a Linux server. Windows files show up in <code>/mnt/c</code>.</p>
<h2>What to know</h2>
<ul><li>The VM takes memory. A small settings file, <code>.wslconfig</code>, can set a maximum.</li><li>Reading Windows files from Linux, in <code>/mnt/c</code>, is slow. A database doesn’t belong there: keep it in Linux’s folders.</li><li><code>wsl --shutdown</code> turns off the whole VM, and every program running inside it.</li><li>For a service to start on its own, Linux needs systemd, the program that starts services. Under WSL, you sometimes have to turn it on in a setting.</li></ul>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Keeping your data in the Windows folder.</b> From Linux, access is slow, and an open database can be damaged.</li>
<li><b>Forgetting that the VM turns off.</b> If nobody uses it, Windows may stop it, and the services with it. You have to keep it on on purpose.</li></ul>`,
  questions: [
    { id: 'vm', q: 'What is a virtual machine?', choix: ['A very fast computer', 'A computer simulated by software', 'A cable'], bonne: 1, explication: 'You install a real system in it, as on a machine.' },
    { id: 'wsl', q: 'What does WSL allow?', choix: ['Running Linux inside Windows', 'Speeding up the Internet', 'Replacing Windows'], bonne: 0, explication: 'Windows keeps working alongside it.' },
    { id: 'chemin', q: 'Where should a database used by Linux under WSL be stored?', choix: ['In /mnt/c', 'On the Windows desktop', 'In Linux’s folders'], bonne: 2, explication: 'Accessing Windows files is slow and can damage an open database.' }
  ],
  retenir: ['A virtual machine is a computer simulated by software.', 'WSL runs Linux inside Windows.', 'Linux’s data stays in Linux’s folders.']
});
