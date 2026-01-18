document.getElementById("supportForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const category = document.getElementById("category").value;
    const message = document.getElementById("message").value.toLowerCase();
    const responseBox = document.getElementById("responseBox");

    let response = "";

    if (category === "fever" || message.includes("fever")) {
        response = "🤒 For fever-related concerns, please rest, stay hydrated, and consult a doctor if symptoms persist.";
    } else if (category === "appointment" || message.includes("appointment")) {
        response = "📅 Our team will help you schedule an appointment with a nearby healthcare provider.";
    } else if (category === "medicine" || message.includes("medicine")) {
        response = "💊 Please take medicines only as prescribed. A volunteer will guide you further.";
    } else if (category === "emergency" || message.includes("emergency")) {
        response = "🚑 This seems urgent. Please contact emergency services or visit the nearest hospital immediately.";
    } else {
        response = "✅ Thank you for reaching out. Our NGO team will review your request and respond soon.";
    }

    responseBox.style.display = "block";
    responseBox.innerText = response;
});
