
const formulaire = document.getElementById("formulaire");

const nom = document.getElementById("nom");
const email = document.getElementById("email");
const message = document.getElementById("message");

const resultat = document.getElementById("resultat");

// Verification du formulaire

formulaire.addEventListener("submit", function (event) {

    event.preventDefault();

    resultat.textContent = "";

    // Champs obligatoires

    if (nom.value === "" || email.value === "" || message.value === "") {

        resultat.textContent = "Veuillez remplir tous les champs.";
        resultat.style.color = "red";

        return;
    }

    // Verification de l'email

    if (!email.value.includes("@") || !email.value.includes(".")) {

        resultat.textContent = "Veuillez saisir une adresse email valide.";
        resultat.style.color = "red";

        return;
    }

    // Succes

    resultat.textContent = "Votre message a été envoyé avec succès.";
    resultat.style.color = "green";

    formulaire.reset();

});