const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {
    navMenu.style.display = navMenu.style.display === "flex" ? "none" : "flex";
});


// CONTACT FORM VALIDATION
const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let message = document.getElementById("message").value.trim();
        let msgBox = document.getElementById("formMsg");

        if (!name || !email || !message) {
            msgBox.style.color = "red";
            msgBox.textContent = "Please fill out all fields.";
            return;
        }

        msgBox.style.color = "green";
        msgBox.textContent = "Message sent successfully!";
        
        form.reset();
    });
}