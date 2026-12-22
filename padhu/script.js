
// Mobile Navigation Menu

function toggleMenu() {
    document.getElementById("navLinks")
        .classList.toggle("active");
}

// Contact Form

document.getElementById("contactForm")
    .addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("visitorName").value;
    let email = document.getElementById("visitorEmail").value;
    let message = document.getElementById("message").value;

    if (name && email && message) {

        document.getElementById("response").innerHTML =
            "Thank you " + name +
            "! Your message has been entered successfully.";

        document.getElementById("response").style.color = "green";

        this.reset();

    } else {

        document.getElementById("response").innerHTML =
            "Please fill all the fields.";

        document.getElementById("response").style.color = "red";
    }
});

// Close mobile menu after clicking a link

document.querySelectorAll("#navLinks a").forEach(function(link) {

    link.addEventListener("click", function() {
        document.getElementById("navLinks")
            .classList.remove("active");
    });

});
