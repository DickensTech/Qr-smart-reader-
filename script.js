// QR SMART READER - DARK MODE

document.addEventListener("DOMContentLoaded", function () {

    const themeToggle = document.getElementById("themeToggle");

    // Load previously saved theme
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }

    // Update button text
    function updateButton() {
        if (document.body.classList.contains("dark-mode")) {
            themeToggle.textContent = "☀️ Light Mode";
        } else {
            themeToggle.textContent = "🌙 Dark Mode";
        }
    }

    updateButton();

    // Toggle theme
    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        const currentTheme =
            document.body.classList.contains("dark-mode")
                ? "dark"
                : "light";

        localStorage.setItem("theme", currentTheme);

        updateButton();

    });

});

// QR CODE GENERATOR

document.addEventListener("DOMContentLoaded", function () {

    // Get HTML elements
        const qrInput = document.getElementById("qrInput");
            const generateBtn = document.getElementById("generateBtn");
                const qrResult = document.getElementById("qrResult");
                    const downloadBtn = document.getElementById("downloadBtn");
                        const qrMessage = document.getElementById("qrMessage");

                            // Generate QR code
                                generateBtn.addEventListener("click", function () {

                                        const text = qrInput.value.trim();

                                                // Validate input
                                                        if (text === "") {
                                                                    qrMessage.textContent = "Please enter some text or a URL.";
                                                                                downloadBtn.hidden = true;
                                                                                            qrResult.innerHTML = "";
                                                                                                        return;
                                                                                                                }

                                                                                                                        // Check if library loaded
                                                                                                                                if (typeof QRCode === "undefined") {
                                                                                                                                            qrMessage.textContent = "QR library failed to load. Check your internet connection.";
                                                                                                                                                        return;
                                                                                                                                                                }

                                                                                                                                                                        // Clear previous QR code
                                                                                                                                                                                qrResult.innerHTML = "";
                                                                                                                                                                                        downloadBtn.hidden = true;

                                                                                                                                                                                                // Generate new QR code
                                                                                                                                                                                                        new QRCode(qrResult, {
                                                                                                                                                                                                                    text: text,
                                                                                                                                                                                                                                width: 220,
                                                                                                                                                                                                                                            height: 220,
                                                                                                                                                                                                                                                        colorDark: "#000000",
                                                                                                                                                                                                                                                                    colorLight: "#ffffff",
                                                                                                                                                                                                                                                                                correctLevel: QRCode.CorrectLevel.H
                                                                                                                                                                                                                                                                                        });

                                                                                                                                                                                                                                                                                                qrMessage.textContent = "QR code generated successfully!";

                                                                                                                                                                                                                                                                                                        downloadBtn.hidden = false;

                                                                                                                                                                                                                                                                                                            });

                                                                                                                                                                                                                                                                                                                // Download QR code as PNG
                                                                                                                                                                                                                                                                                                                    downloadBtn.addEventListener("click", function () {

                                                                                                                                                                                                                                                                                                                            const canvas = qrResult.querySelector("canvas");

                                                                                                                                                                                                                                                                                                                                    if (!canvas) {
                                                                                                                                                                                                                                                                                                                                                qrMessage.textContent = "QR code is not ready.";
                                                                                                                                                                                                                                                                                                                                                            return;
                                                                                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                                                                                            const image = canvas.toDataURL("image/png");

                                                                                                                                                                                                                                                                                                                                                                                    const link = document.createElement("a");

                                                                                                                                                                                                                                                                                                                                                                                            link.href = image;
                                                                                                                                                                                                                                                                                                                                                                                                    link.download = "my-qr-code.png";

                                                                                                                                                                                                                                                                                                                                                                                                            link.click();

                                                                                                                                                                                                                                                                                                                                                                                                                    qrMessage.textContent = "QR code downloaded!";

                                                                                                                                                                                                                                                                                                                                                                                                                        });

                                                                                                                                                                                                                                                                                                                                                                                                                        });
                                                                                                                                                                                                                                                                                                                                                                                                                        
