COURS.registre.notion({
  id: 'conteneurs', titre: 'Containers (Docker)', synonymes: ['container', 'Docker', 'Docker image', 'Dockerfile', 'docker compose'],
  theme: 'exploitation', niveau: 'avancé', duree: '9 min', avant: ['virtualisation', 'service', 'installer-logiciel'],
  resume: 'You’ll know what a container is, how it differs from a virtual machine, and be able to read a small Dockerfile.',
  html: String.raw`
<p>“It works on my machine!” A program needs a precise version of Node.js, libraries, settings. On another machine, something is always missing. A <b>container</b> packs the program <b>with everything it needs</b>, its <b>dependencies</b>: libraries, tools, settings, so it runs the same everywhere.</p>
<div class="analogie"><p>The shipping container: whatever’s inside, it has the same shape, and every port knows how to load it. Whatever the ship, the goods arrive intact.</p></div>
<h2>Lighter than a virtual machine</h2>
<table><tr><th></th><th>Virtual machine</th><th>Container</th></tr><tr><td>Contains</td><td>a whole system</td><td>the program and its dependencies</td></tr><tr><td>Start time</td><td>about a minute</td><td>about a second</td></tr><tr><td>Size</td><td>several GB</td><td>often a few hundred MB</td></tr></table>
<p>Containers share the <b>kernel</b> of the system hosting them, the core that manages memory and programs, instead of each simulating one. So you can run many on a single machine. On Windows and macOS, Docker Desktop runs them inside a small Linux virtual machine.</p>
<h2>Image and container</h2>
<p>An <b>image</b> is the template, frozen. A <b>container</b> is an image that’s running. An image is described in a <code>Dockerfile</code>:</p>
<pre>FROM node:24
WORKDIR /app
COPY . .
RUN npm ci
CMD ["node", "server.js"]</pre>
<p>The dot in <code>docker build -t my-site .</code>, below, means “the current folder”. Read the file from top to bottom: start from an image containing Node.js 24, move into <code>/app</code>, copy the project, install the libraries, then start the server.</p>
<pre>docker build -t my-site .              # builds the image
docker run -p 3000:3000 my-site       # starts a container, port 3000</pre>
<h2>Data kept apart</h2>
<p>A container is disposable: you delete it and start a fresh one at each update. What it wrote inside disappears with it. So a database is stored in a <b>volume</b>, a folder kept outside the container.</p>
<p>When a site needs several containers (the site, a database, a cache), a <code>docker-compose.yml</code> file describes them together, and <code>docker compose up</code> starts them in one go.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Storing your data in the container.</b> It disappears at the next update. Use a volume.</li>
<li><b>Putting secrets in the image.</b> Anyone who gets the image can read them. They’re given at startup, as settings.</li></ul>`,
  questions: [
    { id: 'difference', q: 'What’s the difference from a virtual machine?', choix: ['None', 'The container shares the system’s kernel and doesn’t simulate a whole computer', 'The container is slower'], bonne: 1, explication: 'That’s why it’s light and fast.' },
    { id: 'image', q: 'What is a Docker image?', choix: ['The frozen template containers are started from', 'A photo of the site', 'A stopped container'], bonne: 0, explication: 'It’s described in a Dockerfile.' },
    { id: 'donnees', q: 'You can safely keep a database inside the container.', vf: false, explication: 'It disappears when the container is replaced. It goes in a volume.' }
  ],
  retenir: ['A container packs a program with everything it needs.', 'An image is the template, a container is an image that runs.', 'Data goes in a volume, outside the container.']
});
