document.addEventListener("DOMContentLoaded", function() {
    const heading = document.getElementById("floating-heading");

    heading.addEventListener("mouseenter", function() {
        heading.style.transform = "translateY(-10px)";
    });

    heading.addEventListener("mouseleave", function() {
        heading.style.transform = "translateY(0)";
    });
});