const isValidPassword = require('./validator');

test('deve rejeitar senha com menos de 8 caracteres', () => {
    expect(isValidPassword('Abc1@')).toBe(false);
});

test('deve rejeitar senha sem letra maiúscula', () => {
    expect(isValidPassword('abcde123@')).toBe(false);
});

test('deve rejeitar senha sem letra minúscula', () => {
    expect(isValidPassword('ABCDE123@')).toBe(false);
});

test('deve rejeitar senha sem número', () => {
    expect(isValidPassword('Abcdefgh@')).toBe(false);
});