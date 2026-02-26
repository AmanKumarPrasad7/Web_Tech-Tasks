document.getElementById("regForm")?.addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("message").textContent =
        "Registration Successful! See you at Hack O'Clock.";
});