function isValidPassword(password) {
    if (password.length < 8 || password.includes(" ")) {
        return false;
    }

    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasDigit = /\d/.test(password);
    const hasSpecial = /[!@#$%^&*]/.test(password);

    return hasUpper && hasLower && hasDigit && hasSpecial;
}

module.exports = isValidPassword;