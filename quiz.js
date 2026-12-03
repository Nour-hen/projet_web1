const bonnesReponses = ["1", "1", "1", "2", "0", "1", "1", "1", "2", "2"];

const formulaire = document.getElementById("quiz-form");
const resultat = document.getElementById("resultat");

formulaire.addEventListener("submit", (event) => {
    event.preventDefault();

    let score = 0;

    bonnesReponses.forEach((bonne, i) => {
        const choix = document.querySelectorAll(`input[name="q${i + 1}"]`);
        const choisie = document.querySelector(`input[name="q${i + 1}"]:checked`);

        choix.forEach((reponse) => {
            if (reponse.value === bonne) {
                reponse.parentElement.classList.add("correct");
            } else if (reponse === choisie) {
                reponse.parentElement.classList.add("incorrect");
            }
            reponse.disabled = true;
        });

        if (choisie && choisie.value === bonne) score += 2;
    });

    resultat.innerHTML = `
        <h2>Votre résultat</h2>
        <p>Votre note est : ${score} / 20</p>
        <p>${score >= 10 ? "Bravo ! Vous avez réussi !" : "Continuez à vous entraîner !"}</p>
    `;
});

formulaire.addEventListener("reset", () => {
    resultat.innerHTML = "";

    document.querySelectorAll(".question label").forEach((label) => {
        label.classList.remove("correct", "incorrect");
    });

    document.querySelectorAll(".question input").forEach((input) => {
        input.disabled = false;
    });
});