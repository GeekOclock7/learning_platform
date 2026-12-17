COURS.registre.notion({
  id: 'plusieurs-langues', titre: 'A site in several languages', synonymes: ['internationalization', 'i18n', 'translation', 'multilingual', 'hreflang'],
  theme: 'page-web', niveau: 'intermédiaire', duree: '8 min', avant: ['objet', 'adresse-web', 'dates-fuseaux'],
  resume: 'You’ll be able to offer several languages without writing the site twice.',
  html: String.raw`
<p>Copying a site to translate it means fixing everything twice. So you separate the <b>texts</b> from the rest. This preparation is called <b>internationalization</b>, or <b>i18n</b>: an i, 18 letters, an n.</p>
<h2>Storing texts by language</h2>
<pre>const texts = {
  hello: { en: "Hello", es: "Hola" }
};
const t = (key, language) =&gt; texts[key][language] ?? texts[key].en;</pre>
<p>The <code>??</code> sign gives a fallback value when there is nothing on the left. Here, if a translation is missing, English is shown.</p>
<div class="analogie"><p>A restaurant menu in two columns: the dishes are the same, only the words change.</p></div>
<h2>One address per language</h2>
<p>With <code>/contact</code> and <code>/es/contact</code>, each language has its page. You can share the right one, and search engines find both. The <code>hreflang</code> tags tell them it’s the same page in two languages.</p>
<h2>Numbers and dates too</h2>
<pre>(1234.5).toLocaleString("en-US")   // 1,234.5
(1234.5).toLocaleString("de-DE")   // 1.234,5</pre>
<p>A date like 03/04 means March 4 in the United States, and April 3 in France. Let JavaScript format it with <code>toLocaleDateString</code>.</p>`,
  ateliers: [
    { id: 'secours', type: 'javascript', titre: 'A fallback translation', consigne: '<p>Complete <code>translate</code>: it returns the text in the requested language, or the <b>English</b> text if there is no translation.</p>', indice: '<code>return texts[key][language] ?? texts[key].en;</code>', depart: 'const texts = {\n  home: { en: "Home", es: "Inicio" },\n  cart: { en: "Cart" }\n};\n\nfunction translate(key, language) {\n  return texts[key][language];\n}\n\nconsole.log(translate("home", "es"), translate("cart", "es"));', solution: 'const texts = {\n  home: { en: "Home", es: "Inicio" },\n  cart: { en: "Cart" }\n};\n\nfunction translate(key, language) {\n  return texts[key][language] ?? texts[key].en;\n}\n\nconsole.log(translate("home", "es"), translate("cart", "es"));', attendu: { tests: [{ expression: 'translate("home", "es")', vaut: 'Inicio', message: 'In Spanish, “Home” is “Inicio”.' }, { expression: 'translate("cart", "es")', vaut: 'Cart', message: 'Without a translation, the English text must be shown.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Gluing pieces of sentences.</b> Word order changes from one language to another. Translate the whole sentence, with a blank for the value.</li>
<li><b>Translating only the words.</b> An example, a currency or a pun sometimes has to change.</li></ul>`,
  questions: [
    { id: 'sigle', q: 'What does i18n mean?', choix: ['Internationalization', 'Identifier number 18', 'Artificial intelligence'], bonne: 0, explication: 'An i, 18 letters, then an n.' },
    { id: 'morceaux', q: 'Why avoid gluing “There are”, a number and “messages” translated separately?', choix: ['It’s slower', 'Word order changes depending on the language', 'It’s forbidden'], bonne: 1, explication: 'You translate whole sentences.' },
    { id: 'adresse', q: 'Why give each language an address?', choix: ['To share and find the right version', 'To hide the site', 'To pay for two domains'], bonne: 0, explication: 'Search engines can then show the right one.' }
  ],
  retenir: ['Texts are stored apart, by language.', 'Each language has its own address.', 'Numbers and dates are formatted for the language.']
});
