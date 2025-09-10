// Transforma uma string separada por vírgulas em uma lista maiúscula, removendo espaços
function normalizaLista(texto) {
  if (!texto) return [];
  return texto.split(",").map(t => t.trim().toUpperCase());
}

export { normalizaLista };
