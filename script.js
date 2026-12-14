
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
                                                                                                                                                                                    