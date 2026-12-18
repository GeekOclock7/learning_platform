COURS.registre.notion({
  id: 'bac-a-sable', titre: 'Le bac à sable', synonymes: ['sandbox', 'isolation', 'iframe sandbox'],
  theme: 'securite', niveau: 'intermédiaire', duree: '6 min', avant: ['programme', 'injection'],
  resume: 'Tu sauras pourquoi on enferme un code qu’on ne connaît pas, et ce que l’on perd à l’en sortir.',
  html: String.raw`
<p>Ton navigateur exécute chaque jour du code écrit par des inconnus : celui des sites que tu visites. Il l’enferme donc dans un <b>bac à sable</b>, une zone qui n’a pas accès au reste de l’ordinateur. Une page piégée ne peut ni lire tes fichiers ni lancer un programme.</p>
<div class="analogie"><p>Dans un bac à sable, l’enfant construit et détruit ce qu’il veut. Le sable reste dans le bac, et le jardin autour n’est pas abîmé.</p></div>
<h2>Partout où l’on exécute le code des autres</h2>
<ul><li>un <b>navigateur piloté par un programme</b>, qui visite des pages pour lui ;</li><li>un <b>cadre</b> (<code>iframe</code>) qui affiche une page dans une page : l’attribut <code>sandbox</code> lui retire des droits ;</li><li>un <b>worker</b>, un programme à part qui exécute un calcul sans toucher à la page.</li></ul>
<p>Ces cours utilisent les deux derniers : ton code d’exercice tourne dans un worker ou dans un cadre isolé. Il ne peut pas lire ta progression.</p>
<h2>L’option à éviter</h2>
<p>Certains guides conseillent de lancer un navigateur avec <code>--no-sandbox</code>, parce que c’est plus simple à installer. C’est retirer la protection. On ne le fait qu’en dernier recours, en sachant pourquoi, et jamais pour visiter n’importe quelle page.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Retirer le bac à sable pour faire marcher une installation.</b> Cherche d’abord la vraie cause. Sinon, note-le et prévois de le remettre.</li>
<li><b>Croire qu’un site connu est sans risque.</b> Une page peut afficher une publicité ou un texte écrit par quelqu’un d’autre.</li></ul>`,
  questions: [
    { id: 'role', q: 'À quoi sert un bac à sable ?', choix: ['À accélérer le code', 'À empêcher un code de toucher au reste de l’ordinateur', 'À sauvegarder'], bonne: 1, explication: 'Il limite les dégâts d’un code piégé.' },
    { id: 'retirer', q: 'Lancer un navigateur avec <code>--no-sandbox</code> est sans conséquence.', vf: false, explication: 'C’est retirer sa protection principale.' },
    { id: 'cadre', q: 'Que fait l’attribut <code>sandbox</code> sur un cadre ?', choix: ['Il retire des droits à la page affichée', 'Il agrandit le cadre', 'Il le cache'], bonne: 0, explication: 'La page à l’intérieur est enfermée.' }
  ],
  retenir: ['Un bac à sable enferme un code qu’on ne connaît pas.', 'Le retirer, c’est retirer la protection.', 'Garde le code des autres enfermé.']
});
