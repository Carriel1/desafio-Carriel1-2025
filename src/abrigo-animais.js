import { normalizaLista } from "./helpers/normalizacao.js";
import { validaBrinquedos, validaAnimais } from "./helpers/validacoes.js";
import { pessoaAtendeOrdem, pessoaAtendeSemOrdem } from "./helpers/regras.js";

// Classe principal do abrigo de animais
class AbrigoAnimais {
  // Inicializa os animais disponíveis e a lista de brinquedos válidos
  constructor() {
    this.animais = {
      "REX":  { tipo: "cão",   brinquedos: ["RATO", "BOLA"] },
      "MIMI": { tipo: "gato",  brinquedos: ["BOLA", "LASER"] },
      "FOFO": { tipo: "gato",  brinquedos: ["BOLA", "RATO", "LASER"] },
      "ZERO": { tipo: "gato",  brinquedos: ["RATO", "BOLA"] },
      "BOLA": { tipo: "cão",   brinquedos: ["CAIXA", "NOVELO"] },
      "BEBE": { tipo: "cão",   brinquedos: ["LASER", "RATO", "BOLA"] },
      "LOCO": { tipo: "jabuti", brinquedos: ["SKATE", "RATO"] }
    };

    this.brinquedosValidos = new Set([
      "RATO", "BOLA", "LASER", "CAIXA", "NOVELO", "SKATE"
    ]);
  }

  // Função principal que encontra pessoas aptas a adotar os animais
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    // Normaliza entradas para listas maiúsculas
    const lista1 = normalizaLista(brinquedosPessoa1);
    const lista2 = normalizaLista(brinquedosPessoa2);
    const listaAnimais = normalizaLista(ordemAnimais);

    // Verifica se os brinquedos são válidos
    if (!validaBrinquedos(lista1, this.brinquedosValidos) ||
        !validaBrinquedos(lista2, this.brinquedosValidos)) {
      return { erro: "Brinquedo inválido" };
    }

    // Verifica se os animais são válidos
    if (!validaAnimais(listaAnimais, this.animais)) {
      return { erro: "Animal inválido" };
    }

    const resultados = [];
    const adotados = { p1: 0, p2: 0 };

    // Para cada animal, decide quem pode adotar
    for (let animal of listaAnimais) {
      const info = this.animais[animal];
      let destino = "abrigo";

      // Regras especiais para o Loco
      if (animal === "LOCO") {
        // Checa se a pessoa tem todos os brinquedos do Loco, ordem não importa
        const p1Loco = pessoaAtendeSemOrdem(lista1, info.brinquedos);
        const p2Loco = pessoaAtendeSemOrdem(lista2, info.brinquedos);

        // Só adota se já tiver outro animal adotado
        if (adotados.p1 > 0 && p1Loco && adotados.p1 < 3) {
          destino = "pessoa 1";
          adotados.p1++;
        } else if (adotados.p2 > 0 && p2Loco && adotados.p2 < 3) {
          destino = "pessoa 2";
          adotados.p2++;
        }

      } else {
        // Checa se a pessoa atende aos brinquedos na ordem
        const p1 = pessoaAtendeOrdem(lista1, info.brinquedos);
        const p2 = pessoaAtendeOrdem(lista2, info.brinquedos);

        // Decide quem leva baseado nas regras de empate e limite de 3 animais
        if (p1 && !p2 && adotados.p1 < 3) {
          destino = "pessoa 1";
          adotados.p1++;
        } else if (p2 && !p1 && adotados.p2 < 3) {
          destino = "pessoa 2";
          adotados.p2++;
        } else if (p1 && p2) {
          // Empate: gatos vão para abrigo, cães para pessoa 1 se possível
          if (info.tipo === "gato") {
            destino = "abrigo";
          } else {
            if (adotados.p1 < 3) {
              destino = "pessoa 1";
              adotados.p1++;
            } else if (adotados.p2 < 3) {
              destino = "pessoa 2";
              adotados.p2++;
            }
          }
        }
      }

      // Adiciona resultado final da adoção
      resultados.push(`${animal[0] + animal.slice(1).toLowerCase()} - ${destino}`);
    }

    // Retorna lista em ordem alfabética e sem erro
    return {
      lista: resultados.sort((a, b) => a.localeCompare(b)),
      erro: undefined
    };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
