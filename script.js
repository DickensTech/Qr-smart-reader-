
document.addEventListener("DOMContentLoaded", function () {

    // ==================================
    // 1. DARK MODE
    // ==================================

    const themeToggle = document.getElementById("themeToggle");

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }

    function updateThemeButton() {
        themeToggle.textContent =
            document.body.classList.contains("dark-mode")
                ? "☀️ Light Mode"
                : "🌙 Dark Mode";
    }

    updateThemeButton();

    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        const currentTheme =
            document.body.classList.contains("dark-mode")
                ? "dark"
                : "light";

        localStorage.setItem("theme", currentTheme);

        updateThemeButton();
    });


    // ==================================
    // 2. QR CODE GENERATOR
    // ==================================

    const qrInput = document.getElementById("qrInput");
    const generateBtn = document.getElementById("generateBtn");
    const qrResult = document.getElementById("qrResult");
    const downloadBtn = document.getElementById("downloadBtn");
    const qrMessage = document.getElementById("qrMessage");

    generateBtn.addEventListener("click", function () {

        const text = qrInput.value.trim();

        if (text === "") {
            qrMessage.textContent =
                "Please enter some text or a URL.";

            downloadBtn.hidden = true;
            qrResult.innerHTML = "";
            return;
        }

        if (typeof QRCode === "undefined") {
            qrMessage.textContent =
                "QR library failed to load. Check your internet connection.";

            return;
        }

        qrResult.innerHTML = "";
        downloadBtn.hidden = true;

        new QRCode(qrResult, {
            text: text,
            width: 220,
            height: 220,
            colorDark: "#000000",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });

        qrMessage.textContent =
            "QR code generated successfully!";

        downloadBtn.hidden = false;
    });


    // ==================================
    // 3. DOWNLOAD QR CODE
    // ==================================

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


    // ==================================
    // 4. HOMEPAGE GENERATE BUTTON
    // ==================================

    const homeGenerateBtn =
        document.getElementById("homeGenerateBtn");

    const generatorSection =
        document.getElementById("generatorSection");

    homeGenerateBtn.addEventListener("click", function () {

        generatorSection.scrollIntoView({
            behavior: "smooth"
        });

        qrInput.focus();
    });


    // ==================================
    // 5. QR CODE SCANNER
    // ==================================

    const startScanBtn =
        document.getElementById("startScanBtn");

    const stopScanBtn =
        document.getElementById("stopScanBtn");

    const scannerSection =
        document.getElementById("scannerSection");

    const scanMessage =
        document.getElementById("scanMessage");

    const scanResult =
        document.getElementById("scanResult");

    const scannedText =
        document.getElementById("scannedText");

    const openLinkBtn =
        document.getElementById("openLinkBtn");

    let html5QrCode = null;
    let scannerRunning = false;
    let lastScannedText = "";


    // Start camera scanning

    async function startScanner() {

        scannerSection.hidden = false;

        scannerSection.scrollIntoView({
            behavior: "smooth"
        });

        scanResult.hidden = true;
        openLinkBtn.hidden = true;
        stopScanBtn.hidden = true;

        if (typeof Html5Qrcode === "undefined") {
            scanMessage.textContent =
                "Scanner library failed to load. Check your internet connection.";

            return;
        }

        if (scannerRunning) {
            return;
        }

        scanMessage.textContent =
            "Requesting camera permission...";

        try {

            if (!html5QrCode) {
                html5QrCode =
                    new Html5Qrcode("reader");
            }

            await html5QrCode.start(
                { facingMode: "environment" },

                {
                    fps: 10,
                    qrbox: {
                        width: 250,
                        height: 250
                    }
                },

                function (decodedText) {

                    if (decodedText === lastScannedText) {
                        return;
                    }

                    lastScannedText = decodedText;

                    scannedText.textContent = decodedText;

                    scanResult.hidden = false;

                    // Only allow normal website links

                    try {

                        const url = new URL(decodedText);

                        if (
                            url.protocol === "http:" ||
                            url.protocol === "https:"
                        ) {
                            openLinkBtn.hidden = false;
                        } else {
                            openLinkBtn.hidden = true;
                        }

                    } catch (error) {

                        openLinkBtn.hidden = true;
                    }

                    scanMessage.textContent =
                        "QR code scanned successfully!";

                    // Stop camera after successful scan

                    stopScanner();
                }
            );

            scannerRunning = true;

            stopScanBtn.hidden = false;

            scanMessage.textContent =
                "Camera is running. Point it at a QR code.";

        } catch (error) {

            scannerRunning = false;

            scanMessage.textContent =
                "Unable to start camera. Allow camera permission and try again.";

            console.error("Scanner error:", error);
        }
    }


    // Stop camera scanning

    async function stopScanner() {

        if (!html5QrCode || !scannerRunning) {
            return;
        }

        try {

            await html5QrCode.stop();

            scannerRunning = false;

            stopScanBtn.hidden = true;

            scanMessage.textContent =
                "Camera stopped.";

        } catch (error) {

            console.error("Camera stop error:", error);
        }
    }


    // Homepage scanner button

    startScanBtn.addEventListener("click", function () {

        lastScannedText = "";

        startScanner();
    });


    // Stop camera button

    stopScanBtn.addEventListener("click", function () {

        stopScanner();
    });


    // Open scanned website

    openLinkBtn.addEventListener("click", function () {

        try {

            const url = new URL(lastScannedText);

            if (
                url.protocol === "http:" ||
                url.protocol === "https:"
            ) {
                window.open(
                    url.href,
                    "_blank",
                    "noopener,noreferrer"
                );
            }

        } catch (error) {

            scanMessage.textContent =
                "This is not a valid website URL.";
        }
    });

});
