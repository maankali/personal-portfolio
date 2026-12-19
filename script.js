
console.log("Welcome to Mohamed's Portfolio!");


const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;

    alert("Thank you, " + name + "! Your form was submitted.");

    contactForm.reset();
});
