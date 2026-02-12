// Function to check if an element is in the viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Function to add the 'visible' class to steps when they enter the viewport
function animateSteps() {
    const steps = document.querySelectorAll('.step');
    steps.forEach(step => {
        if (isInViewport(step)) {
            step.classList.add('visible');
        }
    });
}

// Add event listener for scroll to trigger animations
window.addEventListener('scroll', animateSteps);

// Trigger animations on page load
document.addEventListener('DOMContentLoaded', animateSteps);