// EmailJS Initialization
emailjs.init({
    publicKey: "oaRDo4FadgccI4QYf",
});

// Contact Form Handler
window.addEventListener("load", function() {
    const form = document.getElementById("contact-form");
    const timeInput = document.getElementById("time");

    if (timeInput) {
        const now = new Date();
        timeInput.value = now.toLocaleDateString("tr-TR");
    }

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        emailjs
            .sendForm(
                "service_q3zpipn",
                "template_na5m1fh",
                form
            )
            .then(
                function() {
                    alert("Message sent!");
                    form.reset();
                },
                function(error) {
                    console.log("FAILED...", error);
                    alert("Failed to send email");
                }
            );
    });
});

// Scroll to Contact Section
function scrollToContact() {
    document.querySelector("#contact").scrollIntoView({
        behavior: "smooth"
    });
}

// Navigate to Project Section
function goToSection(sectionId) {
    const target = document.getElementById(sectionId);
    if (!target) return;

    const offset = 80;
    const top = target.getBoundingClientRect().top + window.pageYOffset - offset;

    window.scrollTo({
        top: top,
        behavior: "smooth"
    });
}
