import { AbrigoAnimais } from "./abrigo-animais";

describe('Abrigo de Animais', () => {

  // Verifica se o sistema rejeita animais inválidos
  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  // Verifica se encontra pessoa correta para um animal
  test('Deve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo'
    );
    expect(resultado.lista[0]).toBe('Fofo - abrigo');
    expect(resultado.lista[1]).toBe('Rex - pessoa 1');
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });

  // Verifica se encontra pessoas intercalando brinquedos
  test('Deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'BOLA,LASER', 'BOLA,NOVELO,RATO,LASER', 'Mimi,Fofo,Rex,Bola'
    );
    expect(resultado.lista[0]).toBe('Bola - abrigo');
    expect(resultado.lista[1]).toBe('Fofo - pessoa 2');
    expect(resultado.lista[2]).toBe('Mimi - abrigo');
    expect(resultado.lista[3]).toBe('Rex - abrigo');
    expect(resultado.lista.length).toBe(4);
    expect(resultado.erro).toBeFalsy();
  });

  // Verifica se respeita limite de 3 animais por pessoa
  test('Deve respeitar limite de 3 animais por pessoa', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'CAIXA,NOVELO,LASER,RATO,BOLA,SKATE',
      'BOLA,RATO,LASER,SKATE',
      'Fofo,Bola,Bebe,Rex,Loco'
    );
    expect(resultado.lista).toEqual([
      'Bebe - pessoa 1',
      'Bola - pessoa 1',
      'Fofo - pessoa 2',
      'Loco - pessoa 2',
      'Rex - pessoa 1',
    ]);
    expect(resultado.erro).toBeFalsy();
  });

  // Verifica se empate entre pessoas é resolvido corretamente
  test('Deve tratar empate entre pessoa 1 e 2 (cão vai para pessoa 1)', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA',
      'RATO,BOLA',
      'Rex'
    );
    expect(resultado.lista[0]).toBe('Rex - pessoa 1');
    expect(resultado.erro).toBeFalsy();
  });

  // Verifica se o sistema rejeita brinquedos inválidos
  test('Deve rejeitar brinquedo inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'BOLA,INVALIDO', 'RATO', 'Rex'
    );
    expect(resultado.erro).toBe('Brinquedo inválido');
    expect(resultado.lista).toBeFalsy();
  });

  // Verifica que Loco não é adotado se ninguém tem seus brinquedos
  test('Loco não deve ser adotado se nenhuma pessoa tem os brinquedos dele', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'BOLA,RATO', 'LASER', 'Loco'
    );
    expect(resultado.lista[0]).toBe('Loco - abrigo');
  });

  // Verifica que Loco não é adotado se pessoa tem brinquedos mas não adotou outro antes
  test('Loco não deve ser adotado se pessoa tem os brinquedos mas não adotou outro antes', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'SKATE,RATO', 'LASER', 'Loco'
    );
    expect(resultado.lista[0]).toBe('Loco - abrigo');
  });

  // Verifica que Loco é adotado se pessoa tem brinquedos e já adotou outro
  test('Loco deve ser adotado se pessoa tem os brinquedos e já adotou outro', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA,SKATE', 'LASER', 'Rex,Loco'
    );
    expect(resultado.lista).toContain('Rex - pessoa 1');
    expect(resultado.lista).toContain('Loco - pessoa 1');
  });

  // ------------------------------
  // Testes extras para regras de gatos
  // ------------------------------

  // Verifica que empate entre pessoas para gato envia o gato para o abrigo
  test('Empate entre pessoa 1 e 2 para gato → gato vai para abrigo', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'BOLA,RATO,LASER',
      'BOLA,RATO,LASER',
      'Fofo'
    );
    expect(resultado.lista[0]).toBe('Fofo - abrigo');
    expect(resultado.erro).toBeFalsy();
  });

});
