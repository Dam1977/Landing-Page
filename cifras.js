function mudarTom(semitons) {
  const acordes = document.querySelectorAll("#cifra-texto b");
  acordes.forEach((el) => {
    const texto = el.textContent.trim();
    // Ignora marcadores como [Refrão] ou [Estrofes]
    if (texto.startsWith("[")) return;

    // Trata acordes com baixo invertido (ex: G/B) ou parênteses (ex: (D/A))
    const temParenteses = texto.startsWith("(") && texto.endsWith(")");
    const acordeLimpo = temParenteses ? texto.slice(1, -1) : texto;

    let transposto = "";
    if (acordeLimpo.includes("/")) {
      const partes = acordeLimpo.split("/");
      transposto =
        transporNota(partes[0], semitons) +
        "/" +
        transporNota(partes[1], semitons);
    } else {
      transposto = transporNota(acordeLimpo, semitons);
    }

    el.textContent = temParenteses ? `(${transposto})` : transposto;
  });

  const tomEl = document.getElementById("tom-atual");
  if (tomEl) {
    tomEl.textContent = transporNota(tomEl.textContent.trim(), semitons);
  }

  // Realinha os acordes logo após transpor o tom!
  const cifraContainer = document.getElementById("cifra-texto");
  if (cifraContainer) {
    alinharCifrasPeloSublinhado(cifraContainer);
  }
}

function alinharCifrasPeloSublinhado(containerElement) {
  if (!containerElement) return;
  const linhas = containerElement.innerHTML.split("\n");

  for (let i = 0; i < linhas.length - 1; i++) {
    const linhaAcordes = linhas[i];
    const linhaLetra = linhas[i + 1];

    // Verifica se a linha atual tem acordes (<b>) e a linha de baixo tem sublinhados (<u>)
    if (linhaAcordes.includes("<b>") && linhaLetra.includes("<u>")) {
      const textoAcordesLimpo = linhaAcordes
        .replace(/<\/?[^>]+(>|$)/g, "")
        .trim();
      const acordes = textoAcordesLimpo.split(/\s+/);

      // Descobre a posição exata (índice de caractere) de cada <u> na linha da letra
      const posicoes = [];
      let textoSemTags = "";
      let dentroDeTag = false;

      for (let j = 0; j < linhaLetra.length; j++) {
        if (linhaLetra.slice(j, j + 3) === "<u>") {
          posicoes.push(textoSemTags.length);
          j += 2;
          continue;
        }
        if (linhaLetra[j] === "<") {
          dentroDeTag = true;
          continue;
        }
        if (linhaLetra[j] === ">") {
          dentroDeTag = false;
          continue;
        }
        if (!dentroDeTag) {
          textoSemTags += linhaLetra[j];
        }
      }

      // Reconstrói a linha colocando cada acorde individualmente em <b> na coluna exata do <u>
      if (posicoes.length > 0) {
        let novaLinhaAcordes = "";
        let cursor = 0;

        acordes.forEach((acorde, idx) => {
          const alvo = posicoes[idx] !== undefined ? posicoes[idx] : cursor + 2;
          const espacosNecessarios = Math.max(idx === 0 ? 0 : 1, alvo - cursor);
          novaLinhaAcordes +=
            " ".repeat(espacosNecessarios) + `<b>${acorde}</b>`;
          cursor += espacosNecessarios + acorde.length;
        });

        linhas[i] = novaLinhaAcordes;
      }
    }
  }

  containerElement.innerHTML = linhas.join("\n");
}

// Ativa o alinhamento automaticamente assim que o hino aparece na tela
(function ativarAlinhamentoAutomatico() {
  const iniciar = () => {
    const alvoCifra = document.getElementById("cifra-texto");
    if (!alvoCifra) return;

    let bloqueado = false;
    const executar = () => {
      if (bloqueado) return;
      bloqueado = true;
      alinharCifrasPeloSublinhado(alvoCifra);
      bloqueado = false;
    };

    const observador = new MutationObserver(executar);
    observador.observe(alvoCifra, { childList: true, subtree: true });

    if (alvoCifra.innerHTML.trim() !== "") {
      executar();
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
