// Small script for mobile nav toggle and contact form validation
document.addEventListener('DOMContentLoaded', function () {
    // set year in footer
    const yearEls = document.querySelectorAll('#year');
    yearEls.forEach(el => el.textContent = new Date().getFullYear());

    // mobile nav toggle
    const navToggle = document.getElementById('nav-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    if (navToggle && mobileNav) {
        navToggle.addEventListener('click', () => {
            mobileNav.classList.toggle('hidden');
        });
    }

    // contact form validation (client-side only)
    const form = document.getElementById('contact-form');
    if (form) {
        const alertEl = document.getElementById('form-alert');
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            alertEl.classList.add('hidden');
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            const errors = [];
            if (!name) errors.push('Please enter your name.');
            if (!email) errors.push('Please enter your email.');
            else if (!/^\S+@\S+\.\S+$/.test(email)) errors.push('Please enter a valid email.');
            if (!message) errors.push('Please enter a message.');

            if (errors.length) {
                alertEl.textContent = errors.join(' ');
                alertEl.className = 'mt-2 text-sm text-red-700';
                alertEl.classList.remove('hidden');
                return;
            }

            // No backend — show success message and reset form
            alertEl.textContent = 'Thanks — your message was prepared locally. Replace this with your backend endpoint to send messages.';
            alertEl.className = 'mt-2 text-sm text-green-700';
            alertEl.classList.remove('hidden');
            form.reset();
        });
    }
});
