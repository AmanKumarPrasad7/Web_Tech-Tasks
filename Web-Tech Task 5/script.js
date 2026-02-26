window.onload = function () {
    const form = document.getElementById("contactForm");

    if (!form) return;

    form.onsubmit = function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const mobile = document.getElementById("mob").value.trim();
        const subject = document.getElementById("subject").value;
        const message = document.getElementById("message").value.trim();

        if (name.length < 3) {
            alert("Name must be at least 3 characters long.");
            return;
        }

        const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}$/;
        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        const mobilePattern = /^[0-9]{10}$/;
        if (!mobilePattern.test(mobile)) {
            alert("Mobile number must be exactly 10 digits.");
            return;
        }

        if (subject === "") {
            alert("Please select a subject.");
            return;
        }

        alert("Thank you! Your message has been submitted.");
        form.reset(); 
    };
};