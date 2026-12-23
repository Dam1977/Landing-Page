const DICIONARIO_ACORDES = {
  G: {
    notas: "Sol – Si – Ré",
    violao: "3-2-0-0-0-3",
    teclado: "G3 – B3 – D4",
    ukulele: "0-2-3-2",
  },
  B7: {
    notas: "Si – Ré# – Fá# – Lá",
    violao: "X-2-1-2-0-2",
    teclado: "B3 – D#4 – F#4 – A4",
    ukulele: "2-3-2-2",
  },
  C7M: {
    notas: "Dó – Mi – Sol – Si",
    violao: "X-3-2-0-0-0",
    teclado: "C4 – E4 – G4 – B4",
    ukulele: "0-0-0-2",
  },
  Bm7: {
    notas: "Si – Ré – Fá# – Lá",
    violao: "X-2-4-2-3-2",
    teclado: "B3 – D4 – F#4 – A4",
    ukulele: "2-2-2-2",
  },
  Am7: {
    notas: "Lá – Dó – Mi – Sol",
    violao: "X-0-2-0-1-0",
    teclado: "A3 – C4 – E4 – G4",
    ukulele: "0-0-0-0",
  },
  "G/B": {
    notas: "Si (baixo) – Ré – Sol",
    violao: "X-2-0-0-3-3",
    teclado: "B2 + D4 – G4 – B4",
    ukulele: "0-2-3-2",
  },
  C: {
    notas: "Dó – Mi – Sol",
    violao: "X-3-2-0-1-0",
    teclado: "C4 – E4 – G4",
    ukulele: "0-0-0-3",
  },
  "G/D": {
    notas: "Ré (baixo) – Sol – Si",
    violao: "X-X-0-0-0-3",
    teclado: "D3 + G3 – B3 – D4",
    ukulele: "0-2-3-2",
  },
  "C/D": {
    notas: "Ré (baixo) – Dó – Mi – Sol",
    violao: "X-X-0-0-1-0",
    teclado: "D3 + C4 – E4 – G4",
    ukulele: "2-0-0-3",
  },
  C9: {
    notas: "Dó – Mi – Sol – Ré",
    violao: "X-3-2-0-3-0",
    teclado: "C4 – D4 – E4 – G4",
    ukulele: "0-2-0-3",
  },
  Am: {
    notas: "Lá – Dó – Mi",
    violao: "X-0-2-2-1-0",
    teclado: "A3 – C4 – E4",
    ukulele: "2-0-0-0",
  },
  Em7: {
    notas: "Mi – Sol – Si – Ré",
    violao: "0-2-2-0-3-0",
    teclado: "E3 – G3 – B3 – D4",
    ukulele: "0-2-0-2",
  },
  "F/G": {
    notas: "Sol (baixo) – Fá – Lá – Dó",
    violao: "3-X-3-2-1-1",
    teclado: "G2 + F3 – A3 – C4",
    ukulele: "2-0-1-0",
  },
  G7: {
    notas: "Sol – Si – Ré – Fá",
    violao: "3-2-0-0-0-1",
    teclado: "G3 – B3 – D4 – F4",
    ukulele: "0-2-1-2",
  },
  "C#dim": {
    notas: "Dó# – Mi – Sol – Sib",
    violao: "X-4-5-3-5-X",
    teclado: "C#4 – E4 – G4 – Bb4",
    ukulele: "0-1-0-1",
  },
  Bb7M: {
    notas: "Sib – Ré – Fá – Lá",
    violao: "X-1-3-2-3-1",
    teclado: "Bb3 – D4 – F4 – A4",
    ukulele: "3-2-1-0",
  },
  Eb7M: {
    notas: "Mib – Sol – Sib – Ré",
    violao: "X-6-8-7-8-6",
    teclado: "Eb4 – G4 – Bb4 – D5",
    ukulele: "3-3-3-5",
  },
  D: {
    notas: "Ré – Fá# – Lá",
    violao: "X-X-0-2-3-2",
    teclado: "D4 – F#4 – A4",
    ukulele: "2-2-2-0",
  },
  Bbdim: {
    notas: "Sib – Réb – Fá – Sol",
    violao: "X-1-2-0-2-0",
    teclado: "Bb3 – Db4 – E4 – G4",
    ukulele: "0-1-0-1",
  },
  E7: {
    notas: "Mi – Sol# – Si – Ré",
    violao: "0-2-0-1-0-0",
    teclado: "E3 – G#3 – B3 – D4",
    ukulele: "1-2-0-2",
  },
  "D7/4": {
    notas: "Ré – Sol – Lá – Dó",
    violao: "X-X-0-2-1-3",
    teclado: "D4 – G4 – A4 – C5",
    ukulele: "2-2-3-3",
  },
  Cm6: {
    notas: "Dó – Mib – Sol – Lá",
    violao: "X-3-1-2-1-X",
    teclado: "C4 – Eb4 – G4 – A4",
    ukulele: "2-3-3-3",
  },
  "C/G": {
    notas: "Sol (baixo) – Dó – Mi",
    violao: "3-3-2-0-1-0",
    teclado: "G3 + C4 – E4 – G4",
    ukulele: "0-0-0-3",
  },
  G7M: {
    notas: "Sol – Si – Ré – Fá#",
    violao: "3-X-4-4-3-X",
    teclado: "G3 – B3 – D4 – F#4",
    ukulele: "0-2-2-2",
  },
  F: {
    notas: "Fá – Lá – Dó",
    violao: "1-3-3-2-1-1",
    teclado: "F3 – A3 – C4",
    ukulele: "2-0-1-0",
  },
  E: {
    notas: "Mi – Sol# – Si",
    violao: "0-2-2-1-0-0",
    teclado: "E3 – G#3 – B3",
    ukulele: "4-4-4-2",
  },
  "D/F#": {
    notas: "Fá# (baixo) – Ré – Lá",
    violao: "2-X-0-2-3-2",
    teclado: "F#3 + D4 – F#4 – A4",
    ukulele: "2-2-2-0",
  },
  Em: {
    notas: "Mi – Sol – Si",
    violao: "0-2-2-0-0-0",
    teclado: "E3 – G3 – B3",
    ukulele: "0-4-3-2",
  },
  "Am7/G": {
    notas: "Sol (baixo) – Lá – Dó – Mi",
    violao: "3-X-2-0-1-0",
    teclado: "G3 + A3 – C4 – E4",
    ukulele: "0-0-0-0",
  },
  "F#dim": {
    notas: "Fá# – Lá – Dó – Mib",
    violao: "2-X-1-2-1-X",
    teclado: "F#3 – A3 – C4 – Eb4",
    ukulele: "2-3-2-3",
  },
  "G7M(9)": {
    notas: "Sol – Si – Ré – Fá# – Lá",
    violao: "3-X-4-2-3-X",
    teclado: "G3 – B3 – D4 – F#4 – A4",
    ukulele: "2-2-2-2",
  },
  B: {
    notas: "Si – Ré# – Fá#",
    violao: "X-2-4-4-4-2",
    teclado: "B3 – D#4 – F#4",
    ukulele: "4-3-2-2",
  },
  B9: {
    notas: "Si – Ré# – Fá# – Dó#",
    violao: "X-2-4-4-2-2",
    teclado: "B3 – C#4 – D#4 – F#4",
    ukulele: "4-3-2-4",
  },
  B7M: {
    notas: "Si – Ré# – Fá# – Lá#",
    violao: "X-2-4-3-4-2",
    teclado: "B3 – D#4 – F#4 – A#4",
    ukulele: "3-3-2-2",
  },
  "B/D#": {
    notas: "Ré# (baixo) – Si – Fá#",
    violao: "X-6-4-4-4-X",
    teclado: "D#3 + B3 – D#4 – F#4",
    ukulele: "4-3-2-2",
  },
  "C#m": {
    notas: "Dó# – Mi – Sol#",
    violao: "X-4-6-6-5-4",
    teclado: "C#4 – E4 – G#4",
    ukulele: "6-4-4-4",
  },
  "C#m7": {
    notas: "Dó# – Mi – Sol# – Si",
    violao: "X-4-6-4-5-4",
    teclado: "C#4 – E4 – G#4 – B4",
    ukulele: "4-4-4-4",
  },
  "D#m": {
    notas: "Ré# – Fá# – Lá#",
    violao: "X-6-8-8-7-6",
    teclado: "D#4 – F#4 – A#4",
    ukulele: "3-3-2-1",
  },
  "D#m7": {
    notas: "Ré# – Fá# – Lá# – Dó#",
    violao: "X-6-8-6-7-6",
    teclado: "D#4 – F#4 – A#4 – C#5",
    ukulele: "3-3-2-4",
  },
  E7M: {
    notas: "Mi – Sol# – Si – Ré#",
    violao: "0-2-1-1-0-0",
    teclado: "E3 – G#3 – B3 – D#4",
    ukulele: "1-3-0-2",
  },
  E9: {
    notas: "Mi – Sol# – Si – Fá#",
    violao: "0-2-2-1-0-2",
    teclado: "E3 – F#3 – G#3 – B3",
    ukulele: "1-2-0-2",
  },
  "E/G#": {
    notas: "Sol# (baixo) – Mi – Si",
    violao: "4-X-2-4-5-X",
    teclado: "G#3 + E4 – G#4 – B4",
    ukulele: "4-4-4-2",
  },
  "F#": {
    notas: "Fá# – Lá# – Dó#",
    violao: "2-4-4-3-2-2",
    teclado: "F#3 – A#3 – C#4",
    ukulele: "3-1-2-1",
  },
  "F#4": {
    notas: "Fá# – Si – Dó#",
    violao: "2-4-4-4-2-2",
    teclado: "F#3 – B3 – C#4",
    ukulele: "4-1-2-1",
  },
  "F#7": {
    notas: "Fá# – Lá# – Dó# – Mi",
    violao: "2-4-2-3-2-2",
    teclado: "F#3 – A#3 – C#4 – E4",
    ukulele: "3-4-2-4",
  },
  "F#7/4": {
    notas: "Fá# – Si – Dó# – Mi",
    violao: "2-4-2-4-2-2",
    teclado: "F#3 – B3 – C#4 – E4",
    ukulele: "4-4-2-4",
  },
  "F#/A#": {
    notas: "Lá# (baixo) – Fá# – Dó#",
    violao: "X-1-4-3-2-X",
    teclado: "A#2 + F#3 – A#3 – C#4",
    ukulele: "3-1-2-1",
  },
  "G#m": {
    notas: "Sol# – Si – Ré#",
    violao: "4-6-6-4-4-4",
    teclado: "G#3 – B3 – D#4",
    ukulele: "4-3-4-2",
  },
  "G#m7": {
    notas: "Sol# – Si – Ré# – Fá#",
    violao: "4-6-4-4-4-4",
    teclado: "G#3 – B3 – D#4 – F#4",
    ukulele: "1-3-2-2",
  },
  A: {
    notas: "Lá – Dó# – Mi",
    violao: "X-0-2-2-2-0",
    teclado: "A3 – C#4 – E4",
    ukulele: "2-1-0-0",
  },
  A9: {
    notas: "Lá – Dó# – Mi – Si",
    violao: "X-0-2-4-2-0",
    teclado: "A3 – B3 – C#4 – E4",
    ukulele: "2-1-0-2",
  },
  Eb: {
    formacao: "Mib – Sol – Sib",
    violao: "X-6-8-8-8-6",
    ukulele: "0-3-3-1",
  },
  Eb7M: {
    formacao: "Mib – Sol – Sib – Ré",
    violao: "X-6-8-7-8-6",
    ukulele: "0-3-3-5",
  },
  Edim: {
    formacao: "Mi – Sol – Sib",
    violao: "X-7-8-9-8-X",
    ukulele: "0-4-0-1",
  },
  Fm: {
    formacao: "Fá – Láb – Dó",
    violao: "1-3-3-1-1-1",
    ukulele: "1-0-1-3",
  },
  Fm7: {
    formacao: "Fá – Láb – Dó – Mib",
    violao: "1-3-1-1-1-1",
    ukulele: "1-3-1-3",
  },
  F: {
    formacao: "Fá – Lá – Dó",
    violao: "1-3-3-2-1-1",
    ukulele: "2-0-1-0",
  },
  Gm: {
    formacao: "Sol – Sib – Ré",
    violao: "3-5-5-3-3-3",
    ukulele: "0-2-3-1",
  },
  Gm7: {
    formacao: "Sol – Sib – Ré – Fá",
    violao: "3-5-3-3-3-3",
    ukulele: "0-2-1-1",
  },
  Ab: {
    formacao: "Láb – Dó – Mib",
    violao: "4-6-6-5-4-4",
    ukulele: "5-3-4-3",
  },
  Ab7M: {
    formacao: "Láb – Dó – Mib – Sol",
    violao: "4-X-5-5-4-X",
    ukulele: "1-3-3-3",
  },
  Abm: {
    formacao: "Láb – Dób – Mib",
    violao: "4-6-6-4-4-4",
    ukulele: "1-3-4-2",
  },
  Abm6: {
    formacao: "Láb – Dób – Mib – Fá",
    violao: "4-X-3-4-4-X",
    ukulele: "1-3-1-2",
  },
  "Ab/Bb": {
    formacao: "Sib – Láb – Dó – Mib",
    violao: "X-1-1-1-1-X",
    ukulele: "3-3-4-3",
  },
  Adim: {
    formacao: "Lá – Dó – Mib",
    violao: "X-0-1-2-1-2",
    ukulele: "2-3-2-3",
  },
  Bb: {
    formacao: "Sib – Ré – Fá",
    violao: "X-1-3-3-3-1",
    ukulele: "3-2-1-1",
  },
  Bb7: {
    formacao: "Sib – Ré – Fá – Láb",
    violao: "X-1-3-1-3-1",
    ukulele: "1-2-1-1",
  },
  "Bb7(b9)": {
    formacao: "Sib – Ré – Fá – Láb – Dób",
    violao: "X-1-0-1-0-X",
    ukulele: "1-2-1-2",
  },
  "Bb/D": {
    formacao: "Ré – Sib – Fá",
    violao: "X-5-3-3-3-X",
    ukulele: "2-2-1-1",
  },
  Cm: {
    formacao: "Dó – Mib – Sol",
    violao: "X-3-5-5-4-3",
    ukulele: "0-3-3-3",
  },
  Cm7: {
    formacao: "Dó – Mib – Sol – Sib",
    violao: "X-3-5-3-4-3",
    ukulele: "3-3-3-3",
  },
  Db7M: {
    formacao: "Réb – Fá – Láb – Dó",
    violao: "X-4-6-5-6-4",
    ukulele: "1-1-1-3",
  },
};

const NOTAS_PARA_SEMITOM = {
  C: 0,
  "B#": 0,
  "C#": 1,
  Db: 1,
  D: 2,
  "D#": 3,
  Eb: 3,
  E: 4,
  Fb: 4,
  F: 5,
  "E#": 5,
  "F#": 6,
  Gb: 6,
  G: 7,
  "G#": 8,
  Ab: 8,
  A: 9,
  "A#": 10,
  Bb: 10,
  B: 11,
  Cb: 11,
};

const TECLAS_BRANCAS_OITAVA = Array.of(0, 2, 4, 5, 7, 9, 11);
const TECLAS_PRETAS_OITAVA = Array.of(
  { semitom: 1, aposBranca: 0 },
  { semitom: 3, aposBranca: 1 },
  { semitom: 6, aposBranca: 3 },
  { semitom: 8, aposBranca: 4 },
  { semitom: 10, aposBranca: 5 },
);

function extrairIndicesTeclado(textoTeclado) {
  const partes = textoTeclado.split("+");
  const temBaixoSeparado = partes.length > 1;
  const baixo = new Set();
  const acorde = new Set();

  const converter = (trecho, destino) => {
    const matches = trecho.match(/[A-G][#b]?[2-5]/g) || [];
    matches.forEach((nota) => {
      const match = nota.match(/^([A-G][#b]?)([2-5])$/);
      if (!match) return;
      const semitom = NOTAS_PARA_SEMITOM[match[1]];
      let oitava = Number(match[2]);
      if (oitava < 3) oitava = 3;
      if (oitava > 4) oitava = 4;
      destino.add((oitava - 3) * 12 + semitom);
    });
  };

  if (temBaixoSeparado) {
    converter(partes[0], baixo);
    converter(partes.slice(1).join(" "), acorde);
  } else {
    converter(textoTeclado, acorde);
  }

  return { baixo, acorde };
}

function gerarSvgTeclado(textoTeclado) {
  const { baixo, acorde } = extrairIndicesTeclado(textoTeclado);
  const larguraBranca = 16;
  const alturaBranca = 58;
  const larguraPreta = 10;
  const alturaPreta = 36;
  const totalBrancas = 14;
  const larguraTotal = totalBrancas * larguraBranca;

  let brancasHtml = "";
  let pretasHtml = "";

  for (let oitava = 0; oitava < 2; oitava++) {
    TECLAS_BRANCAS_OITAVA.forEach((semitom, idx) => {
      const indice = oitava * 12 + semitom;
      const x = (oitava * 7 + idx) * larguraBranca;
      const cor = baixo.has(indice)
        ? "#f59e0b"
        : acorde.has(indice)
          ? "#2563eb"
          : "#f8fafc";
      brancasHtml += `<rect x="${x}" y="0" width="${larguraBranca}" height="${alturaBranca}" fill="${cor}" stroke="#334155" stroke-width="1" rx="2"/>`;
    });

    TECLAS_PRETAS_OITAVA.forEach(({ semitom, aposBranca }) => {
      const indice = oitava * 12 + semitom;
      const x =
        (oitava * 7 + aposBranca + 1) * larguraBranca - larguraPreta / 2;
      const cor = baixo.has(indice)
        ? "#d97706"
        : acorde.has(indice)
          ? "#1d4ed8"
          : "#0f172a";
      pretasHtml += `<rect x="${x}" y="0" width="${larguraPreta}" height="${alturaPreta}" fill="${cor}" stroke="#020617" stroke-width="1" rx="1.5"/>`;
    });
  }

  return `
    <svg class="svg-teclado" viewBox="0 0 ${larguraTotal} ${alturaBranca}" role="img" aria-label="Teclado para ${textoTeclado}">
      ${brancasHtml}
      ${pretasHtml}
    </svg>
  `;
}

function calcularDedosAutomatico(casas, menorCasa) {
  const dedos = new Array(casas.length).fill(0);
  const posicoes = new Array();

  casas.forEach((casa, idx) => {
    if (typeof casa === "number" && casa > 0) {
      posicoes.push({ idx, casa });
    }
  });

  if (posicoes.length === 0) return dedos;

  const naMenorCasa = posicoes.filter((p) => p.casa === menorCasa);
  let proximoDedo = 1;

  if (naMenorCasa.length >= 2 && posicoes.length >= 4) {
    naMenorCasa.forEach((p) => {
      dedos[p.idx] = 1;
    });
    proximoDedo = 2;
  }

  posicoes
    .filter((p) => dedos[p.idx] === 0)
    .sort((a, b) => a.casa - b.casa || a.idx - b.idx)
    .forEach((p) => {
      dedos[p.idx] = Math.min(proximoDedo, 4);
      proximoDedo++;
    });

  return dedos;
}

function gerarSvgBraco(textoCasas, totalCordas) {
  const casas = textoCasas
    .trim()
    .split("-")
    .map((item) => (item.toUpperCase() === "X" ? "X" : Number(item)));

  const presas = casas.filter((c) => typeof c === "number" && c > 0);
  const menorCasa = presas.length ? Math.min(...presas) : 1;
  const maiorCasa = presas.length ? Math.max(...presas) : 1;
  const casaInicial = maiorCasa <= 5 ? 1 : menorCasa;
  const numTrastes = 5;
  const dedos = calcularDedosAutomatico(casas, menorCasa);

  const espacoCorda = 18;
  const espacoTraste = 20;
  const margemEsq = casaInicial > 1 ? 26 : 16;
  const margemTopo = 20;
  const margemDir = 14;
  const margemBase = 10;

  const larguraGrade = (totalCordas - 1) * espacoCorda;
  const alturaGrade = numTrastes * espacoTraste;
  const larguraTotal = margemEsq + larguraGrade + margemDir;
  const alturaTotal = margemTopo + alturaGrade + margemBase;

  let linhasHtml = "";

  for (let t = 0; t <= numTrastes; t++) {
    const y = margemTopo + t * espacoTraste;
    const espessura = t === 0 && casaInicial === 1 ? 3.5 : 1;
    const corLinha = t === 0 && casaInicial === 1 ? "#f8fafc" : "#475569";
    linhasHtml += `<line x1="${margemEsq}" y1="${y}" x2="${margemEsq + larguraGrade}" y2="${y}" stroke="${corLinha}" stroke-width="${espessura}"/>`;
  }

  for (let c = 0; c < totalCordas; c++) {
    const x = margemEsq + c * espacoCorda;
    linhasHtml += `<line x1="${x}" y1="${margemTopo}" x2="${x}" y2="${margemTopo + alturaGrade}" stroke="#64748b" stroke-width="1.2"/>`;
  }

  let marcacoesHtml = "";

  if (casaInicial > 1) {
    marcacoesHtml += `<text x="${margemEsq - 6}" y="${margemTopo + espacoTraste * 0.68}" text-anchor="end" fill="#cbd5e1" font-size="10" font-weight="600">${casaInicial}ª</text>`;
  }

  casas.forEach((casa, idx) => {
    const x = margemEsq + idx * espacoCorda;
    if (casa === "X") {
      marcacoesHtml += `<text x="${x}" y="${margemTopo - 6}" text-anchor="middle" fill="#f87171" font-size="11" font-weight="700">×</text>`;
    } else if (casa === 0) {
      marcacoesHtml += `<circle cx="${x}" cy="${margemTopo - 9}" r="3.5" fill="none" stroke="#93c5fd" stroke-width="1.4"/>`;
    } else {
      const trasteRelativo = casa - casaInicial + 1;
      if (trasteRelativo >= 1 && trasteRelativo <= numTrastes) {
        const y = margemTopo + (trasteRelativo - 0.5) * espacoTraste;
        const numeroDedo = dedos[idx] || "";
        marcacoesHtml += `<circle cx="${x}" cy="${y}" r="6.8" fill="#2563eb" stroke="#dbeafe" stroke-width="1"/>`;
        marcacoesHtml += `<text x="${x}" y="${y + 3.2}" text-anchor="middle" fill="#ffffff" font-size="8.8" font-weight="700">${numeroDedo}</text>`;
      }
    }
  });

  const nomeInst = totalCordas === 6 ? "violão" : "ukulele";
  return `
    <svg class="svg-braco" viewBox="0 0 ${larguraTotal} ${alturaTotal}" role="img" aria-label="Diagrama de ${nomeInst}: ${textoCasas}">
      ${linhasHtml}
      ${marcacoesHtml}
    </svg>
  `;
}

function injetarEstilosAcordes() {
  if (document.getElementById("estilos-acordes-auto")) return;
  const style = document.createElement("style");
  style.id = "estilos-acordes-auto";
  style.textContent = `
    .acordes-musica { margin: 2rem 0; padding: 1.5rem; border-radius: 12px; background: #141821; color: #f1f5f9; }
    .acordes-musica h2 { margin: 0 0 0.75rem; font-size: 1.3rem; color: #f8fafc !important; }
    .abas-instrumento { display: flex; gap: 0.5rem; margin-bottom: 1.25rem; flex-wrap: wrap; }
    .aba-inst { padding: 0.5rem 1rem; border: 1px solid #334155; border-radius: 8px; background: transparent; color: #cbd5e1; cursor: pointer; font-weight: 600; }
    .aba-inst.ativa { background: #2563eb; border-color: #2563eb; color: #ffffff; }
        .grade-acordes { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 260px)); gap: 0.9rem; }
    .card-acorde { padding: 0.9rem 1rem; border-radius: 10px; background: #1e293b; border: 1px solid #334155; display: flex; flex-direction: column; }
    .card-acorde h3 { margin: 0 0 0.35rem; font-size: 1.15rem; color: #93c5fd !important; }
    .card-acorde p { margin: 0.25rem 0; font-size: 0.9rem; line-height: 1.45; color: #e2e8f0; }
    .svg-teclado { width: 100%; height: auto; margin-top: auto; padding-top: 0.75rem; display: block; border-radius: 4px; }
    .svg-braco { width: 100%; max-width: 145px; height: auto; margin: auto auto 0; padding-top: 0.75rem; display: block; }
`;
  document.head.appendChild(style);
}
function detectarAcordesNaTela() {
  const encontrados = new Array();
  const area =
    document.querySelector("pre, .cifra, #cifra, .conteudo-cifra") ||
    document.querySelector("main") ||
    document.body;
  area.querySelectorAll("b, span").forEach((el) => {
    const nome = el.textContent.trim();
    if (DICIONARIO_ACORDES[nome] && !encontrados.includes(nome)) {
      encontrados.push(nome);
    }
  });
  if (encontrados.length <= 3) {
    const texto = area.innerText || "";
    Object.keys(DICIONARIO_ACORDES)
      .sort((a, b) => b.length - a.length)
      .forEach((acorde) => {
        const escapado = acorde.replace(/[.*+?^${}()|[]\]/g, "$&");
        const regex = new RegExp(`(^|[\\s([,;])${escapado}(?=$|[\\s)\\],;])`);
        if (regex.test(texto) && !encontrados.includes(acorde)) {
          encontrados.push(acorde);
        }
      });
  }

  return encontrados;
}

let assinaturaAnterior = "";
let instrumentoSelecionado = "violao";

function atualizarAcordesNaTela() {
  const acordes = detectarAcordesNaTela();
  if (acordes.length === 0) return;

  const assinaturaAtual = `${instrumentoSelecionado}:${acordes.join(",")}`;
  if (assinaturaAtual === assinaturaAnterior) return;
  assinaturaAnterior = assinaturaAtual;

  injetarEstilosAcordes();

  let secao = document.getElementById("secao-acordes-auto");
  if (!secao) {
    const containerCifra =
      document.querySelector("pre, .cifra, #cifra, .conteudo-cifra") ||
      document.querySelector("b")?.closest("div, section, article, main");

    if (!containerCifra) return;

    secao = document.createElement("section");
    secao.id = "secao-acordes-auto";
    secao.className = "acordes-musica";
    secao.innerHTML = `
      <h2>Como fazer os acordes desta música</h2>
      <div class="abas-instrumento" role="tablist">
        <button type="button" class="aba-inst ativa" data-inst="violao">Violão</button>
        <button type="button" class="aba-inst" data-inst="teclado">Teclado</button>
        <button type="button" class="aba-inst" data-inst="ukulele">Ukulele</button>
      </div>
      <div class="grade-acordes" id="grade-acordes-auto"></div>
    `;
    containerCifra.insertAdjacentElement("afterend", secao);

    secao.querySelectorAll(".aba-inst").forEach((botao) => {
      botao.onclick = () => {
        instrumentoSelecionado = botao.dataset.inst;
        secao
          .querySelectorAll(".aba-inst")
          .forEach((b) => b.classList.remove("ativa"));
        botao.classList.add("ativa");
        assinaturaAnterior = "";
        atualizarAcordesNaTela();
      };
    });
  }

  const grade = secao.querySelector("#grade-acordes-auto");
  const rotulos = {
    violao: "Cordas (6ª à 1ª)",
    teclado: "Notas / Mão direita",
    ukulele: "Cordas (4ª à 1ª)",
  };

  grade.innerHTML = acordes
    .map((nome) => {
      const a = DICIONARIO_ACORDES[nome];
      let diagrama = "";
      if (instrumentoSelecionado === "teclado") {
        diagrama = gerarSvgTeclado(a.teclado);
      } else if (instrumentoSelecionado === "violao") {
        diagrama = gerarSvgBraco(a.violao, 6);
      } else if (instrumentoSelecionado === "ukulele") {
        diagrama = gerarSvgBraco(a.ukulele, 4);
      }

      return `
        <article class="card-acorde">
          <h3>${nome}</h3>
          <p><strong>Formação:</strong> ${a.notas}</p>
          <p><strong>${rotulos[instrumentoSelecionado]}:</strong> ${a[instrumentoSelecionado]}</p>
          ${diagrama}
        </article>
      `;
    })
    .join("");
}

document.addEventListener("DOMContentLoaded", () => {
  atualizarAcordesNaTela();
  const obs = new MutationObserver(() => atualizarAcordesNaTela());
  obs.observe(document.body, { childList: true, subtree: true });
});
