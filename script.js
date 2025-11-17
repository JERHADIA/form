const form = document.getElementById('contact-form');

let fields = {
    firstNameInput: document.getElementById('first-name'),
    lastNameInput: document.getElementById('last-name'),
    emailInput: document.getElementById('email'),
    messageInput: document.getElementById('message'),
    consentCheckbox: document.getElementById('consent'),
    queryInputs: document.querySelectorAll('input[name="query-type"]'),
};

// ✅ Validation function
function validateField(input) {
    // First Name
    if (input === fields.firstNameInput) {
        if (!input.value.trim()) {
            document.getElementById('first-name-error').style.display = 'block';
            return false;
        } else {
            document.getElementById('first-name-error').style.display = 'none';
            return true;
        }
    }

    // Last Name
    if (input === fields.lastNameInput) {
        if (!input.value.trim()) {
            document.getElementById('last-name-error').style.display = 'block';
            return false;
        } else {
            document.getElementById('last-name-error').style.display = 'none';
            return true;
        }
    }

    // Email
    if (input === fields.emailInput) {
        const email = input.value.trim();
        if (!email) {
            document.getElementById('email-required-error').style.display = 'block';
            document.getElementById('email-error').style.display = 'none';
            return false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            document.getElementById('email-error').style.display = 'block';
            document.getElementById('email-required-error').style.display = 'none';
            return false;
        } else {
            document.getElementById('email-error').style.display = 'none';
            document.getElementById('email-required-error').style.display = 'none';
            return true;
        }
    }

    // Message
    if (input === fields.messageInput) {
        if (!input.value.trim()) {
            document.getElementById('message-error').style.display = 'block';
            return false;
        } else {
            document.getElementById('message-error').style.display = 'none';
            return true;
        }
    }

    // Consent checkbox
    if (input === fields.consentCheckbox) {
        if (!input.checked) {
            document.getElementById('consent-error').style.display = 'block';
            return false;
        } else {
            document.getElementById('consent-error').style.display = 'none';
            return true;
        }
    }

    // Query type (radio buttons)
    if (input === fields.queryInputs) {
        const checked = document.querySelector('input[name="query-type"]:checked');
        if (!checked) {
            document.getElementById('query-type-error').style.display = 'block';
            return false;
        } else {
            document.getElementById('query-type-error').style.display = 'none';
            return true;
        }
    }
}

// ✅ Event listeners for inputs
fields.firstNameInput.addEventListener('input', () => validateField(fields.firstNameInput));
fields.lastNameInput.addEventListener('input', () => validateField(fields.lastNameInput));
fields.emailInput.addEventListener('input', () => validateField(fields.emailInput));
fields.messageInput.addEventListener('input', () => validateField(fields.messageInput));
fields.consentCheckbox.addEventListener('change', () => validateField(fields.consentCheckbox));
fields.queryInputs.forEach(radio => {
    radio.addEventListener('change', () => validateField(fields.queryInputs));
});

// ✅ Form submit
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const validFirst = validateField(fields.firstNameInput);
    const validLast = validateField(fields.lastNameInput);
    const validEmail = validateField(fields.emailInput);
    const validMessage = validateField(fields.messageInput);
    const validConsent = validateField(fields.consentCheckbox);
    const validQuery = validateField(fields.queryInputs);

    if (validFirst && validLast && validEmail && validMessage && validConsent && validQuery) {
        document.getElementById('success-message').style.display = 'block';
        form.reset();
    } else {
        document.getElementById('success-message').style.display = 'none';
    }
});
