const isValidPassword = require('../../src/service/validator');

test('deve rejeitar senha com menos de 8 caracteres', () => {
    expect(isValidPassword('Senha1*')).toBe(false);
});

test('deve rejeitar senha sem letra maiúscula', () => {
    expect(isValidPassword('senha123*')).toBe(false);
});

test('deve rejeitar senha sem letra minúscula', () => {
    expect(isValidPassword('SENHA123*')).toBe(false);
});

test('deve rejeitar senha sem número', () => {
    expect(isValidPassword('Senhaaaa*')).toBe(false);
});

test('deve rejeitar senha sem caractere especial', () => {
    expect(isValidPassword('Senha123')).toBe(false);
});

test('deve rejeitar senha com espaços em branco', () => {
    expect(isValidPassword('Se nha123*')).toBe(false);
});

test('deve aceitar uma senha válida', () => {
    expect(isValidPassword('Senha123*')).toBe(true);
});