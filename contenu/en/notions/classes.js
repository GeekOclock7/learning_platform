COURS.registre.notion({
  id: 'classes', titre: 'Classes: a mold for objects', synonymes: ['class', 'this', 'new', 'instance'],
  theme: 'programmation', niveau: 'intermédiaire', duree: '7 min', avant: ['objet', 'fonction'],
  resume: 'You’ll be able to read a class, build objects with it, and understand <code>this</code>.',
  html: String.raw`
<p>When you build many similar objects, you write a <b>mold</b> once: a <b>class</b>. Each object made with it is called an <b>instance</b>.</p>
<pre>class Counter {
  constructor(start) {
    this.value = start;
  }
  add() {
    this.value = this.value + 1;
    return this.value;
  }
}

const c = new Counter(10);
c.add();   // 11</pre>
<ul><li><code>constructor</code> runs when the object is made, with <code>new</code>.</li><li><code>this</code> means “the object being used”. Two counters each have their own <code>value</code>.</li><li><code>add</code> is a <b>method</b>: a function stored in the object.</li></ul>
<div class="analogie"><p>The cake tin is the class. Each cake out of the oven is an instance: same shape, but you can decorate each one differently.</p></div>
<h2>Where you meet them</h2>
<p>Many tools provide some: <code>new Map()</code>, <code>new Date()</code>, <code>new URL(…)</code> are classes. You write your own when an object keeps a state and has several actions, for example a client that keeps its connection open.</p>`,
  ateliers: [
    { id: 'tirelire', type: 'javascript', titre: 'A piggy bank', consigne: '<p>Complete the <code>deposit</code> method: it adds the amount to <code>this.total</code> and returns the new total.</p>', indice: '<code>this.total = this.total + amount; return this.total;</code>', depart: 'class PiggyBank {\n  constructor() {\n    this.total = 0;\n  }\n  deposit(amount) {\n    // to complete\n  }\n}\n\nconst p = new PiggyBank();\np.deposit(5);\nconsole.log(p.deposit(3));', solution: 'class PiggyBank {\n  constructor() {\n    this.total = 0;\n  }\n  deposit(amount) {\n    this.total = this.total + amount;\n    return this.total;\n  }\n}\n\nconst p = new PiggyBank();\np.deposit(5);\nconsole.log(p.deposit(3));', attendu: { tests: [{ expression: '(() => { const p = new PiggyBank(); p.deposit(5); return p.deposit(3); })()', vaut: 8, message: '5 then 3 make 8.' }, { expression: '(() => { new PiggyBank().deposit(9); return new PiggyBank().total; })()', vaut: 0, message: 'Each piggy bank has its own total.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Forgetting <code>new</code>.</b> Without it, JavaScript refuses to use the class and throws an error.</li>
<li><b>Forgetting <code>this.</code> in a method.</b> <code>value</code> alone looks for a variable, not the object’s field.</li></ul>`,
  questions: [
    { id: 'moule', q: 'What is a class?', choix: ['A mold for building objects', 'A CSS file', 'A loop'], bonne: 0, explication: 'Each object built is an instance.' },
    { id: 'this', q: 'Which word builds an instance?', choix: ['<code>class</code>', '<code>new</code>', '<code>this</code>'], bonne: 1, explication: '<code>new Counter(10)</code>.' },
    { id: 'new', q: 'In a method, what does <code>this</code> refer to?', choix: ['The whole class', 'The page', 'The object it’s called on'], bonne: 2, explication: 'Each instance has its own values.' }
  ],
  retenir: ['A class is a mold, <code>new</code> builds an instance.', '<code>constructor</code> sets the object up.', '<code>this</code> refers to the current object.']
});
