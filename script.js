
document.addEventListener("DOMContentLoaded", () => {
    console.log("JAICHA TECH is running successfully.");

    // Smooth scrolling for homepage navigation
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {
            const target = document.querySelector(
                link.getAttribute("href")
            );

            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });
});
