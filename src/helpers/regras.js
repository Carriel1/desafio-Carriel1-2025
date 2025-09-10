// src/helpers/regras.js

// Pessoa atende os desejos do animal respeitando a ORDEM
function pessoaAtendeOrdem(listaPessoa, desejosAnimal) {
  let i = 0;
  for (const brinquedo of listaPessoa) {
    if (brinquedo === desejosAnimal[i]) {
      i++;
      if (i === desejosAnimal.length) return true;
    }
  }
  return i === desejosAnimal.length;
}

// Pessoa atende, mas ORDEM não importa (caso LOCO)
function pessoaAtendeSemOrdem(listaPessoa, desejosAnimal) {
  return desejosAnimal.every(b => listaPessoa.includes(b));
}

export { pessoaAtendeOrdem, pessoaAtendeSemOrdem };