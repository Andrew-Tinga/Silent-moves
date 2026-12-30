// SILENT MOVES
// School Management System

function showPage(pageId) {
    const sections = document.querySelectorAll("main section");

    sections.forEach(section => {
        section.hidden = true;
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.hidden = false;
    }
}

// School registration validation
document.addEventListener("DOMContentLoaded", () => {

    const schoolForm = document.getElementById("schoolForm");

    if (schoolForm) {
        schoolForm.addEventListener("submit", function(event) {
            event.preventDefault();

            const password =
                document.getElementById("adminPassword").value;

            const confirmPassword =
                document.getElementById("confirmPassword").value;

            if (password !== confirmPassword) {
                alert("Passwords do not match!");
                return;
            }

            alert("Passwords match! Registration validation successful.");
        });
    }

});

console.log("Silent Moves navigation loaded!");
0

