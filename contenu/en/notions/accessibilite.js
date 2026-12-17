COURS.registre.notion({
  id: 'accessibilite', titre: 'A site everyone can use', synonymes: ['accessibility', 'a11y', 'screen reader', 'alternative text', 'aria-label', 'contrast'],
  theme: 'page-web', niveau: 'débutant', duree: '8 min', avant: ['page-html', 'css-adaptable'],
  resume: 'You’ll be able to check that a page works with a keyboard, a finger and a screen reader.',
  html: String.raw`
<p>Some people can’t see the screen, don’t use a mouse, or read in bright sunlight. An <b>accessible</b> site works for them too. And what helps them often makes the page better for everyone.</p>
<div class="analogie"><p>A ramp next to a staircase helps a wheelchair, but also a stroller and a suitcase.</p></div>
<h2>Five simple checks</h2>
<ul><li><b>The keyboard</b>: with the Tab key, you must be able to reach every button and see where you are.</li><li><b>Images</b>: the <code>alt</code> attribute describes the image. A <b>screen reader</b>, which reads the page aloud, uses it.</li><li><b>Icons</b>: a button without text needs a name, given with <code>aria-label</code>.</li><li><b>Colors</b>: the text stands out clearly from the background. Information never depends on color alone.</li><li><b>Fingers</b>: on a phone, an area to touch measures about 44 pixels.</li></ul>
<h2>Using the right tag</h2>
<pre>&lt;button aria-label="Close"&gt;×&lt;/button&gt;
&lt;img src="lighthouse.jpg" alt="A lighthouse by the sea"&gt;</pre>
<p>A <code>&lt;button&gt;</code> already works with the keyboard and announces itself as a button. A <code>&lt;div&gt;</code> you click on does neither.</p>
<p>Headings matter too: a screen reader can jump from one to the next, as in a table of contents.</p>`,
  ateliers: [
    { id: 'reparer', type: 'page', titre: 'Repair a page', consigne: '<p>Two flaws to fix: the fake button must become a real <code>&lt;button&gt;</code> tag, and the image needs a description.</p>', indice: 'Replace <code>div</code> with <code>button</code>, at the start and at the end. Add <code>alt="A lighthouse"</code> in the <code>img</code> tag.', depart: '<img src="lighthouse.jpg">\n<div id="submit">Submit</div>', solution: '<img src="lighthouse.jpg" alt="A lighthouse by the sea">\n<button id="submit">Submit</button>', attendu: { tests: [{ expression: 'document.querySelectorAll("button").length === 1 && document.querySelector("button").textContent.trim()', vaut: 'Submit', message: 'You need a real button, with the text “Submit”.' }, { expression: '(document.querySelector("img").getAttribute("alt") || "").trim().length > 2', vaut: true, message: 'The image needs a description in alt.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Describing a decorative image.</b> If it adds nothing, write <code>alt=""</code>: the screen reader skips it.</li>
<li><b>Writing “click here”.</b> Read on its own, that link means nothing. Write where it leads.</li></ul>`,
  questions: [
    { id: 'bouton', q: 'Which tag do you use for an action on click?', choix: ['<code>&lt;button&gt;</code>', '<code>&lt;div&gt;</code>', '<code>&lt;p&gt;</code>'], bonne: 0, explication: 'It works with the keyboard without adding anything.' },
    { id: 'couleur', q: 'A form shows an error only in red. What’s the problem?', choix: ['Red is ugly', 'Some people can’t tell that color apart', 'None'], bonne: 1, explication: 'Add text or a symbol.' },
    { id: 'image', q: 'The <code>alt</code> attribute helps people who can’t see the image.', vf: true, explication: 'It’s also shown when the image doesn’t load.' }
  ],
  retenir: ['A page must work with a keyboard and a finger.', 'Describe images and name buttons that have no text.', 'Color alone is never enough to convey information.']
});
