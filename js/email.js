
    emailjs.init({
      publicKey: "-iznVIZipn0y07Swi",
    });

    // Contact Form
    document.getElementById("contactForm")
        .addEventListener("submit", function(event) {

        event.preventDefault();

        emailjs
          .sendForm("service_fit9ykf", "template_k7bxawi", this)
          .then(() => {
            alert("Message sent successfully!");

            document.getElementById("contactForm").reset();
          })
          .catch((error) => {
            alert("Failed to send message. Please try again.");
            console.log(error);
          });

    });
