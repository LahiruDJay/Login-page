// Helpers
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showError(inputId, errorId) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);
    input.classList.add('error');
    error.classList.add('show');
    setTimeout(() => { input.classList.remove('error'); }, 500);
}

function hideError(errorId) {
    const error = document.getElementById(errorId);
    error.classList.remove('show');
}

function showSuccess(successId) {
    const success = document.getElementById(successId);
    success.classList.add('show');
    setTimeout(() => { success.classList.remove('show'); }, 3000);
}

// Signup handling
const signupForm = document.getElementById('signupForm');

signupForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    let isValid = true;

    hideError('signupNameError');
    hideError('signupEmailError');
    hideError('signupPasswordError');
    hideError('confirmPasswordError');

    if (name.length < 2) {
        showError('signupName', 'signupNameError');
        isValid = false;
    }

    if (!validateEmail(email)) {
        showError('signupEmail', 'signupEmailError');
        isValid = false;
    }

    if (password.length < 6) {
        showError('signupPassword', 'signupPasswordError');
        isValid = false;
    }

    if (password !== confirmPassword) {
        showError('confirmPassword', 'confirmPasswordError');
        isValid = false;
    }

    if (isValid) {
        fetch('php/register.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        })
        .then(async (res) => {
            const data = await res.json().catch(() => ({}));
            if (!res.ok || !data.ok) {
                throw new Error(data.error || 'Signup failed');
            }
            showSuccess('signupSuccess');
            setTimeout(() => { window.location.href = 'login.html'; }, 1500);
        })
        .catch((err) => {
            console.error(err);
            // Likely email conflict or validation from server
            showError('signupEmail', 'signupEmailError');
        });
    }
});

// Clear error on input
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('input', () => {
        input.classList.remove('error');
    });
});

// Social button handlers
document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        console.log('Social signup clicked:', btn.textContent.trim());
    });
});


