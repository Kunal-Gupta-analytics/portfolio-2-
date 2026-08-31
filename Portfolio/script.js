const form = document.getElementById("contact-form");
const button = form.querySelector("button");

form.addEventListener("submit", function (e) {
    e.preventDefault();
    button.disabled = true;
    button.textContent = "Sending...";

    emailjs.sendForm(
        "service_m3sbjij",
        "template_f0g73mh",
        this
    )
    .then(function () {
        alert("✅ Thank you! Your message has been sent successfully.");
        form.reset();
        button.disabled = false;
        button.textContent = "Send Message";
    })
    .catch(function (error) {
        console.log(error);
        alert(JSON.stringify(error));
        button.disabled = false;
        button.textContent = "Send Message";
    });
});


