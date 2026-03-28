function showSection(sectionId) {
    const sections = document.querySelectorAll(".tab");

    sections.forEach(section => {
        section.classList.remove("active");
    });

    document.getElementById(sectionId).classList.add("active");

    localStorage.setItem("activeTab", sectionId);
}

window.onload = function () {
    const savedTab = localStorage.getItem("activeTab") || "about";
    showSection(savedTab);

    const savedName = localStorage.getItem("username");
    if (savedName) {
        document.getElementById("greeting").textContent =
            "Welcome back, " + savedName + "!";
    }
};

function saveName() {
    const name = document.getElementById("nameInput").value;

    if (name === "") {
        alert("⚠️ Please enter your name");
        return;
    }

    localStorage.setItem("username", name);

    document.getElementById("greeting").textContent =
        "Hello, " + name + "!";
}

function validateForm() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    if (name === "" || email === "") {
        document.getElementById("formMessage").textContent =
            "⚠️ Please fill in all required fields.";
        return false;
    }

    document.getElementById("formMessage").textContent =
        "✅ Message sent successfully!";

    return false;
}