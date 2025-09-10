// Verifica se os brinquedos da pessoa são válidos e não têm duplicados
function validaBrinquedos(brinquedos, brinquedosValidos) {
  const set = new Set();
  for (let b of brinquedos) {
    if (!brinquedosValidos.has(b)) return false;
    if (set.has(b)) return false; 
    set.add(b);
  }
  return true;
}

// Verifica se os animais existem no abrigo e não estão duplicados
function validaAnimais(animais, animaisDisponiveis) {
  const set = new Set();
  for (let a of animais) {
    if (!animaisDisponiveis[a]) return false;
    if (set.has(a)) return false; 
    set.add(a);
  }
  return true;
}

export { validaBrinquedos, validaAnimais };
