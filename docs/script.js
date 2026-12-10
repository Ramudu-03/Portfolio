/* Dynamic Greeting */

const greeting = document.getElementById("greeting");

const hour = new Date().getHours();

if (hour < 12) {
    greeting.textContent = "Good morning, I am Ramudu";
}
else if (hour < 17) {
    greeting.textContent = "Good afternoon, I am Ramudu";
}
else {
    greeting.textContent = "Good evening, I am Ramudu";
}


/* Skills Array */

const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "Git",
    "Python",
    "SQL"
];

const skillsContainer =
    document.getElementById("skillsContainer");

skills.forEach(function(skill) {

    const card = document.createElement("div");

    card.classList.add("skill-card");

    card.textContent = skill;

    skillsContainer.appendChild(card);

});


/* Dark Mode */

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "Light";
    }
    else {
        themeBtn.textContent = "Dark";
    }

});


/* Contact Form Validation */

const contactForm =
    document.getElementById("contactForm");

const formMessage =
    document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {

        formMessage.textContent = "Please fill all fields.";

        return;
    }

    formMessage.textContent =
        "Thank you, " + name + "! Your form is ready.";

    contactForm.reset();

});


/* Dynamic Footer Year */

document.getElementById("year").textContent =
    new Date().getFullYear();