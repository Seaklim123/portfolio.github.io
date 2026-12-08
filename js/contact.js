const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    emailjs.send("service_fit9ykf", "template_gby4x17", {

        from_name: document.getElementById("name").value,

        from_email: document.getElementById("email").value,

        subject: document.getElementById("subject").value,

        message: document.getElementById("message").value

    })

    .then(() => {

        alert("Message sent successfully!");

        form.reset();

    })

    .catch((error) => {

        alert("Failed to send message.");

        console.log(error);

    });

});