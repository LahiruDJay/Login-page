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

// Login handling
const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    let isValid = true;

    hideError('loginEmailError');
    hideError('loginPasswordError');

    if (!validateEmail(email)) {
        showError('loginEmail', 'loginEmailError');
        isValid = false;
    }

    if (password.length < 6) {
        showError('loginPassword', 'loginPasswordError');
        isValid = false;
    }

    if (isValid) {
        fetch('php/login.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        })
        .then(async (res) => {
            const data = await res.json().catch(() => ({}));
            if (!res.ok || !data.ok) {
                throw new Error(data.error || 'Login failed');
            }
            showSuccess('loginSuccess');
            console.log('Login successful:', data.user);
            loginForm.reset();
        })
        .catch((err) => {
            console.error(err);
            showError('loginEmail', 'loginEmailError');
            showError('loginPassword', 'loginPasswordError');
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
        console.log('Social login clicked:', btn.textContent.trim());
    });
});


