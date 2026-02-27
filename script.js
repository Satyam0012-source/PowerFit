// Smooth Scroll Function
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: 'smooth'
    });
}

// Plan Selection Alert
const buttons = document.querySelectorAll('.plan-card button');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        alert("Thank you for choosing a membership plan! Our team will contact you soon.");
    });
});