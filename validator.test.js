const isValidPassword = require('./validator');

test('deve rejeitar senha com menos de 8 caracteres', () => {
    expect(isValidPassword('Abc1@')).toBe(false);
});