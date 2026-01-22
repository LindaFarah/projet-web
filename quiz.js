// Réponses correctes
const bonnesReponses = {
  //cle : bonne reponse
  q1: "structure",
  q2: "style",
  q3: "interaction",
  q4: "div",
  q5: "js",
  q6: ".css",
  q7: "body",
  q8: ".",
  q9: "html",
  q10: "css"
};

const bouton = document.getElementById("btnQuiz");
// « Quand l’utilisateur clique sur le bouton, exécute le code qui suit »
bouton.addEventListener("click", function () {

  let score = 0;
  let nonRepondu = [];//tableau qui va contenir les numéros des questions non répondues

  for (let question in bonnesReponses) {
    const reponse = document.querySelector(`input[name="${question}"]:checked`);

    if (!reponse) {//aucune réponse cochée donc inzidouha il NonRepondu
      nonRepondu.push(question.replace("q", ""));
      //Bonne reponsse 
    } else if (reponse.value === bonnesReponses[question]) {
      score++;
    }
  }

  if (nonRepondu.length > 0) {
    alert(
      "⚠️ Attention !\n\nVeuillez répondre à toutes les questions.\nQuestions manquantes : " +
      nonRepondu.join(", ")
    );
    return;
  }

  alert(
    "🎉 Quiz terminé !\n\nVotre score : " + score + " / 10"
  );
});
