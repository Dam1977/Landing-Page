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
  "F#m7": {
    notas: "Fá# – Lá – Dó# – Mi",
    violao: "2-X-2-2-2-X",
    teclado: "F#3 – A3 – C#4 – E4",
    ukulele: "2-4-2-4",
  },
  A7: {
    notas: "Lá – Dó# – Mi – Sol",
    violao: "X-0-2-0-2-0",
    teclado: "A3 – C#4 – E4 – G4",
    ukulele: "0-1-0-0",
  },
  D7: {
    notas: "Ré – Fá# – Lá – Dó",
    violao: "X-X-0-2-1-2",
    teclado: "D4 – F#4 – A4 – C5",
    ukulele: "2-2-2-3",
  },
  A4: {
    notas: "Lá – Ré – Mi",
    violao: "X-0-2-2-3-0",
    teclado: "A3 – D4 – E4",
    ukulele: "2-2-0-0",
  },
  "G#dim": {
    notas: "Sol# – Si – Ré – Fá",
    violao: "4-X-3-4-3-X",
    teclado: "G#3 – B3 – D4 – F4",
    ukulele: "1-2-1-2",
  },
  "D/A": {
    notas: "Lá – Ré – Fá#",
    violao: "X-0-0-2-3-2",
    teclado: "A3 – D4 – F#4",
    ukulele: "2-2-2-0",
  },
  "G/A": {
    notas: "Lá – Sol – Si – Ré",
    violao: "X-0-0-0-0-3",
    teclado: "A3 – G4 – B4 – D5",
    ukulele: "2-2-3-2",
  },
  "G/F": {
    notas: "Fá (baixo) – Sol – Si – Ré",
    violao: "1-X-0-0-0-3",
    teclado: "F3 + G3 – B3 – D4",
    ukulele: "0-2-1-2",
  },
  "Eb/G": {
    notas: "Sol (baixo) – Mib – Sib",
    violao: "3-X-1-3-4-3",
    teclado: "G3 + Eb4 – G4 – Bb4",
    ukulele: "0-3-3-1",
  },
  "Db/Eb": {
    notas: "Mib (baixo) – Réb – Fá – Láb",
    violao: "X-6-6-6-6-4",
    teclado: "Eb3 + Db4 – F4 – Ab4",
    ukulele: "1-1-1-4",
  },
  "F#9/Ab": {
    notas: "Láb (baixo) – Fá# – Lá# – Dó# – Sol#",
    violao: "4-X-4-3-2-2",
    teclado: "Ab2 + F#3 – G#3 – A#3 – C#4",
    ukulele: "1-1-2-1",
  },
  "F#m9/Ab": {
    notas: "Láb (baixo) – Fá# – Lá – Dó# – Sol#",
    violao: "4-X-4-2-2-2",
    teclado: "Ab2 + F#3 – G#3 – A3 – C#4",
    ukulele: "1-4-2-4",
  },
  "E/B": {
    notas: "Si (baixo) – Mi – Sol#",
    violao: "X-2-2-1-0-0",
    teclado: "B2 + E3 – G#3 – B3",
    ukulele: "4-4-4-2",
  },
  "Eb7(-9)": {
    notas: "Mib – Sol – Sib – Réb – Fáb",
    violao: "X-6-5-6-5-X",
    teclado: "Eb4 – E4 – G4 – Bb4 – Db5",
    ukulele: "0-1-0-1",
  },
  C7: {
    notas: "Dó – Mi – Sol – Sib",
    violao: "X-3-2-3-1-0",
    teclado: "C4 – E4 – G4 – Bb4",
    ukulele: "0-0-0-1",
  },
  "Cm7(9)": {
    notas: "Dó – Mib – Sol – Sib – Ré",
    violao: "X-3-1-3-3-X",
    teclado: "C4 – D4 – Eb4 – G4 – Bb4",
    ukulele: "0-5-3-3",
  },
  "D#(b5/6)": {
    notas: "Ré# – Sol – Lá – Dó",
    violao: "X-6-5-5-4-X",
    teclado: "D#4 – G4 – A4 – C5",
    ukulele: "3-3-3-3",
  },
  "D7(11)": {
    notas: "Ré – Fá# – Lá – Dó – Sol",
    violao: "X-5-5-5-7-5",
    teclado: "D4 – F#4 – G4 – A4 – C5",
    ukulele: "0-2-1-3",
  },
  "C7/9": {
    notas: "Dó – Mi – Sol – Sib – Ré",
    violao: "X-3-2-3-3-X",
    teclado: "C4 – D4 – E4 – G4 – Bb4",
    ukulele: "0-2-0-1",
  },
  "A/C#": {
    notas: "Dó# (baixo) – Lá – Mi",
    violao: "X-4-2-2-2-0",
    teclado: "C#3 + A3 – C#4 – E4",
    ukulele: "2-1-0-0",
  },
  "A/E": {
    notas: "Mi (baixo) – Lá – Dó#",
    violao: "0-0-2-2-2-0",
    teclado: "E3 + A3 – C#4 – E4",
    ukulele: "2-1-0-0",
  },
  "D/E": {
    notas: "Mi (baixo) – Ré – Fá# – Lá",
    violao: "0-X-0-2-3-2",
    teclado: "E3 + D4 – F#4 – A4",
    ukulele: "2-4-2-0",
  },
  Am7M: {
    notas: "Lá – Dó – Mi – Sol#",
    violao: "X-0-2-1-1-0",
    teclado: "A3 – C4 – E4 – G#4",
    ukulele: "1-0-0-0",
  },
  "F#m(b5)": {
    notas: "Fá# – Lá – Dó",
    violao: "2-X-4-2-1-X",
    teclado: "F#3 – A3 – C4",
    ukulele: "2-3-2-3",
  },
  "A/G": {
    notas: "Sol (baixo) – Lá – Dó# – Mi",
    violao: "3-0-2-2-2-0",
    teclado: "G3 + A3 – C#4 – E4",
    ukulele: "0-1-0-0",
  },
  "F9/A": {
    notas: "Lá (baixo) – Fá – Dó – Sol",
    violao: "X-0-3-0-1-1",
    teclado: "A2 + F3 – G3 – A3 – C4",
    ukulele: "0-0-1-0",
  },
  "D9/F#": {
    notas: "Fá# (baixo) – Ré – Lá – Mi",
    violao: "2-X-0-2-3-0",
    teclado: "F#3 + D4 – E4 – F#4 – A4",
    ukulele: "2-4-2-0",
  },
  D7M: {
    notas: "Ré – Fá# – Lá – Dó#",
    violao: "X-X-0-2-2-2",
    teclado: "D4 – F#4 – A4 – C#5",
    ukulele: "2-2-2-4",
  },
  "A(9/11)": {
    notas: "Lá – Dó# – Mi – Si – Ré",
    violao: "X-0-0-4-2-0",
    teclado: "A3 – B3 – C#4 – D4 – E4",
    ukulele: "2-4-0-0",
  },
  Eb9: {
    notas: "Mib – Sol – Sib – Fá",
    violao: "X-6-5-6-6-X",
    teclado: "Eb4 – F4 – G4 – Bb4",
    ukulele: "0-3-1-1",
  },
  "E7(b9/11)": {
    notas: "Mi – Sol# – Ré – Fá – Lá",
    violao: "0-0-0-1-3-1",
    teclado: "E3 – F3 – G#3 – A3 – D4",
    ukulele: "2-2-0-1",
  },
  "B/A": {
    notas: "Lá (baixo) – Si – Ré# – Fá#",
    violao: "X-0-4-4-4-2",
    teclado: "A2 + B3 – D#4 – F#4",
    ukulele: "2-3-2-2",
  },
  E4: {
    notas: "Mi – Lá – Si",
    violao: "0-2-2-2-0-0",
    teclado: "E3 – A3 – B3",
    ukulele: "2-4-0-2",
  },
  "E7(9/11)": {
    notas: "Mi – Sol# – Ré – Fá# – Lá",
    violao: "0-0-0-1-3-2",
    teclado: "E3 – F#3 – G#3 – A3 – D4",
    ukulele: "2-2-2-2",
  },
  "F7/9": {
    notas: "Fá – Lá – Dó – Mib – Sol",
    violao: "1-0-1-0-1-1",
    teclado: "F3 – G3 – A3 – C4 – Eb4",
    ukulele: "0-3-1-0",
  },
  "C#m7(#5)": {
    notas: "Dó# – Mi – Lá – Si",
    violao: "X-4-6-4-5-5",
    teclado: "C#4 – E4 – A4 – B4",
    ukulele: "2-4-4-4",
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
  // ===== LOTE 2: 151 A 300 (INÉDITOS) =====

  // Menores com décima primeira (m11)
  Cm11: {
    notas: "Dó – Mib – Sol – Sib – Fá",
    violao: "X-3-3-3-4-3",
    teclado: "C4 – Eb4 – F4 – G4 – Bb4",
    ukulele: "3-3-1-3",
  },
  "C#m11": {
    notas: "Dó# – Mi – Sol# – Si – Fá#",
    violao: "X-4-4-4-5-4",
    teclado: "C#4 – E4 – F#4 – G#4 – B4",
    ukulele: "4-4-2-4",
  },
  Dm11: {
    notas: "Ré – Fá – Lá – Dó – Sol",
    violao: "X-5-5-5-6-5",
    teclado: "D4 – F4 – G4 – A4 – C5",
    ukulele: "0-2-1-3",
  },
  Dm7: {
    notas: "Ré – Fá – Lá – Dó",
    violao: "X-X-0-2-1-1",
    teclado: "D4 – F4 – A4 – C5",
    ukulele: "2-2-1-3",
  },
  F7: {
    notas: "Fá – Lá – Dó – Mib",
    violao: "1-3-1-2-1-1",
    teclado: "F3 – A3 – C4 – Eb4",
    ukulele: "2-3-1-0",
  },
  Dbm7: {
    notas: "Réb – Fáb – Láb – Dób",
    violao: "X-4-6-4-5-4",
    teclado: "Db4 – E4 – Ab4 – B4",
    ukulele: "4-4-4-4",
  },
  "F/A": {
    notas: "Lá (baixo) – Fá – Dó",
    violao: "X-0-3-2-1-1",
    teclado: "A2 + F3 – A3 – C4",
    ukulele: "2-0-1-0",
  },
  "Bb/F": {
    notas: "Fá (baixo) – Sib – Ré",
    violao: "1-1-3-3-3-1",
    teclado: "F3 + Bb3 – D4 – F4",
    ukulele: "3-2-1-1",
  },
  Bm: {
    notas: "Si – Ré – Fá#",
    violao: "X-2-4-4-3-2",
    teclado: "B3 – D4 – F#4",
    ukulele: "4-2-2-2",
  },
  "D/C": {
    notas: "Dó (baixo) – Ré – Fá# – Lá",
    violao: "X-3-0-2-3-2",
    teclado: "C3 + D4 – F#4 – A4",
    ukulele: "2-2-2-3",
  },
  G9: {
    notas: "Sol – Si – Ré – Lá",
    violao: "3-2-0-2-0-3",
    teclado: "G3 – A3 – B3 – D4",
    ukulele: "0-2-5-2",
  },
  D9: {
    notas: "Ré – Fá# – Lá – Mi",
    violao: "X-X-0-2-3-0",
    teclado: "D4 – E4 – F#4 – A4",
    ukulele: "2-4-2-0",
  },
  Dm: {
    notas: "Ré – Fá – Lá",
    violao: "X-X-0-2-3-1",
    teclado: "D4 – F4 – A4",
    ukulele: "2-2-1-0",
  },
  Dm7M: {
    notas: "Ré – Fá – Lá – Dó#",
    violao: "X-X-0-2-2-1",
    teclado: "D4 – F4 – A4 – C#5",
    ukulele: "2-1-1-0",
  },
  "Bm7/A": {
    notas: "Lá (baixo) – Si – Ré – Fá#",
    violao: "X-0-4-2-3-2",
    teclado: "A2 + B3 – D4 – F#4",
    ukulele: "2-2-2-2",
  },
  "C/E": {
    notas: "Mi (baixo) – Dó – Sol",
    violao: "0-3-2-0-1-0",
    teclado: "E3 + C4 – E4 – G4",
    ukulele: "0-0-0-3",
  },
  Gdim: {
    notas: "Sol – Sib – Réb – Mi",
    violao: "3-X-2-3-2-X",
    teclado: "G3 – Bb3 – Db4 – E4",
    ukulele: "0-1-0-1",
  },
  "F/C": {
    notas: "Dó (baixo) – Fá – Lá",
    violao: "X-3-3-2-1-1",
    teclado: "C3 + F3 – A3 – C4",
    ukulele: "2-0-1-0",
  },
  "Gm/C": {
    notas: "Dó (baixo) – Sol – Sib – Ré",
    violao: "X-3-5-3-3-3",
    teclado: "C3 + G3 – Bb3 – D4",
    ukulele: "0-2-3-1",
  },
  "Dm/C": {
    notas: "Dó (baixo) – Ré – Fá – Lá",
    violao: "X-3-0-2-3-1",
    teclado: "C3 + D4 – F4 – A4",
    ukulele: "2-2-1-3",
  },
  F4: {
    notas: "Fá – Sib – Dó",
    violao: "1-3-3-3-1-1",
    teclado: "F3 – Bb3 – C4",
    ukulele: "3-0-1-1",
  },
  C4: {
    notas: "Dó – Fá – Sol",
    violao: "X-3-3-0-1-1",
    teclado: "C4 – F4 – G4",
    ukulele: "0-0-1-3",
  },
  "Bb/C": {
    notas: "Dó (baixo) – Sib – Ré – Fá",
    violao: "X-3-3-3-3-1",
    teclado: "C3 + Bb3 – D4 – F4",
    ukulele: "3-2-1-3",
  },
  Ebm6: {
    notas: "Mib – Solb – Sib – Dó",
    violao: "X-6-4-5-4-X",
    teclado: "Eb4 – Gb4 – Bb4 – C5",
    ukulele: "3-3-2-3",
  },
  "Eb/F": {
    notas: "Fá (baixo) – Mib – Sol – Sib",
    violao: "1-X-1-3-4-3",
    teclado: "F3 + Eb4 – G4 – Bb4",
    ukulele: "0-3-1-1",
  },
  Bdim: {
    notas: "Si – Ré – Fá – Láb",
    violao: "X-2-3-1-3-X",
    teclado: "B3 – D4 – F4 – Ab4",
    ukulele: "1-2-1-2",
  },
  F7M: {
    notas: "Fá – Lá – Dó – Mi",
    violao: "1-X-2-2-1-0",
    teclado: "F3 – A3 – C4 – E4",
    ukulele: "2-4-1-0",
  },
  G4: {
    notas: "Sol – Dó – Ré",
    violao: "3-3-0-0-1-3",
    teclado: "G3 – C4 – D4",
    ukulele: "0-2-3-3",
  },
  "F7(9)": {
    notas: "Fá – Lá – Dó – Mib – Sol",
    violao: "1-0-1-0-1-1",
    teclado: "F3 – G3 – A3 – C4 – Eb4",
    ukulele: "0-3-1-0",
  },
  Ebdim: {
    notas: "Mib – Solb – Lá – Dó",
    violao: "X-6-7-5-7-X",
    teclado: "Eb4 – Gb4 – A4 – C5",
    ukulele: "2-3-2-3",
  },
  Cdim: {
    notas: "Dó – Mib – Solb – Lá",
    violao: "X-3-4-2-4-X",
    teclado: "C4 – Eb4 – Gb4 – A4",
    ukulele: "2-3-2-3",
  },
  Fm6: {
    notas: "Fá – Láb – Dó – Ré",
    violao: "1-3-3-1-3-1",
    teclado: "F3 – Ab3 – C4 – D4",
    ukulele: "1-2-1-3",
  },

  Ebm11: {
    notas: "Mib – Solb – Sib – Réb – Láb",
    violao: "X-6-6-6-7-6",
    teclado: "Eb4 – Gb4 – Ab4 – Bb4 – Db5",
    ukulele: "1-3-2-4",
  },
  Em11: {
    notas: "Mi – Sol – Si – Ré – Lá",
    violao: "0-0-0-0-0-0",
    teclado: "E3 – G3 – A3 – B3 – D4",
    ukulele: "2-2-0-2",
  },
  Fm11: {
    notas: "Fá – Láb – Dó – Mib – Sib",
    violao: "1-1-1-1-1-1",
    teclado: "F3 – Ab3 – Bb3 – C4 – Eb4",
    ukulele: "3-3-1-3",
  },
  "F#m11": {
    notas: "Fá# – Lá – Dó# – Mi – Si",
    violao: "2-2-2-2-2-2",
    teclado: "F#3 – A3 – B3 – C#4 – E4",
    ukulele: "4-4-2-4",
  },
  Gm11: {
    notas: "Sol – Sib – Ré – Fá – Dó",
    violao: "3-3-3-3-3-3",
    teclado: "G3 – Bb3 – C4 – D4 – F4",
    ukulele: "0-0-1-1",
  },
  "G#m11": {
    notas: "Sol# – Si – Ré# – Fá# – Dó#",
    violao: "4-4-4-4-4-4",
    teclado: "G#3 – B3 – C#4 – D#4 – F#4",
    ukulele: "1-1-2-2",
  },
  Am11: {
    notas: "Lá – Dó – Mi – Sol – Ré",
    violao: "X-0-0-0-1-0",
    teclado: "A3 – C4 – D4 – E4 – G4",
    ukulele: "0-2-0-0",
  },
  Bbm11: {
    notas: "Sib – Réb – Fá – Láb – Mib",
    violao: "X-1-1-1-2-1",
    teclado: "Bb3 – Db4 – Eb4 – F4 – Ab4",
    ukulele: "1-3-1-1",
  },
  Bm11: {
    notas: "Si – Ré – Fá# – Lá – Mi",
    violao: "X-2-2-2-3-2",
    teclado: "B3 – D4 – E4 – F#4 – A4",
    ukulele: "2-4-2-2",
  },

  // Dominantes com décima terceira (7(13))
  "C7(13)": {
    notas: "Dó – Mi – Sib – Lá",
    violao: "X-3-2-3-5-5",
    teclado: "C4 – E4 – A4 – Bb4",
    ukulele: "0-0-0-1",
  },
  "C#7(13)": {
    notas: "Dó# – Fá – Si – Lá#",
    violao: "X-4-3-4-6-6",
    teclado: "C#4 – F4 – A#4 – B4",
    ukulele: "1-1-1-2",
  },
  "D7(13)": {
    notas: "Ré – Fá# – Dó – Si",
    violao: "X-5-4-5-7-7",
    teclado: "D4 – F#4 – B4 – C5",
    ukulele: "2-2-2-3",
  },
  "Eb7(13)": {
    notas: "Mib – Sol – Réb – Dó",
    violao: "X-6-5-6-8-8",
    teclado: "Eb4 – G4 – C5 – Db5",
    ukulele: "3-3-3-4",
  },
  "E7(13)": {
    notas: "Mi – Sol# – Ré – Dó#",
    violao: "0-2-0-1-2-0",
    teclado: "E3 – G#3 – C#4 – D4",
    ukulele: "1-2-0-4",
  },
  "F7(13)": {
    notas: "Fá – Lá – Mib – Ré",
    violao: "1-X-1-2-3-X",
    teclado: "F3 – A3 – D4 – Eb4",
    ukulele: "2-3-1-3",
  },
  "F#7(13)": {
    notas: "Fá# – Lá# – Mi – Ré#",
    violao: "2-X-2-3-4-X",
    teclado: "F#3 – A#3 – D#4 – E4",
    ukulele: "3-4-2-4",
  },
  "G7(13)": {
    notas: "Sol – Si – Fá – Mi",
    violao: "3-X-3-4-5-X",
    teclado: "G3 – B3 – E4 – F4",
    ukulele: "0-2-1-2",
  },
  "Ab7(13)": {
    notas: "Láb – Dó – Solb – Fá",
    violao: "4-X-4-5-6-X",
    teclado: "Ab3 – C4 – F4 – Gb4",
    ukulele: "1-3-2-3",
  },
  "A7(13)": {
    notas: "Lá – Dó# – Sol – Fá#",
    violao: "X-0-2-0-2-2",
    teclado: "A3 – C#4 – F#4 – G4",
    ukulele: "0-1-2-0",
  },
  "Bb7(13)": {
    notas: "Sib – Ré – Láb – Sol",
    violao: "X-1-0-1-3-X",
    teclado: "Bb3 – D4 – G4 – Ab4",
    ukulele: "1-2-3-1",
  },
  "B7(13)": {
    notas: "Si – Ré# – Lá – Sol#",
    violao: "X-2-1-2-4-X",
    teclado: "B3 – D#4 – G#4 – A4",
    ukulele: "2-3-4-2",
  },

  // Dominantes com décima terceira bemol (7(b13))
  "C7(b13)": {
    notas: "Dó – Mi – Sib – Láb",
    violao: "X-3-2-3-5-4",
    teclado: "C4 – E4 – Ab4 – Bb4",
    ukulele: "1-0-0-1",
  },
  "C#7(b13)": {
    notas: "Dó# – Fá – Si – Lá",
    violao: "X-4-3-4-6-5",
    teclado: "C#4 – F4 – A4 – B4",
    ukulele: "2-1-1-2",
  },
  "D7(b13)": {
    notas: "Ré – Fá# – Dó – Sib",
    violao: "X-5-4-5-7-6",
    teclado: "D4 – F#4 – Bb4 – C5",
    ukulele: "3-2-2-3",
  },
  "Eb7(b13)": {
    notas: "Mib – Sol – Réb – Si",
    violao: "X-6-5-6-8-7",
    teclado: "Eb4 – G4 – B4 – Db5",
    ukulele: "4-3-3-4",
  },
  "E7(b13)": {
    notas: "Mi – Sol# – Ré – Dó",
    violao: "0-2-0-1-1-0",
    teclado: "E3 – G#3 – C4 – D4",
    ukulele: "1-2-0-3",
  },
  "F7(b13)": {
    notas: "Fá – Lá – Mib – Réb",
    violao: "1-X-1-2-2-X",
    teclado: "F3 – A3 – Db4 – Eb4",
    ukulele: "2-1-1-0",
  },
  "F#7(b13)": {
    notas: "Fá# – Lá# – Mi – Ré",
    violao: "2-X-2-3-3-X",
    teclado: "F#3 – A#3 – D4 – E4",
    ukulele: "3-2-2-1",
  },
  "G7(b13)": {
    notas: "Sol – Si – Fá – Mib",
    violao: "3-X-3-4-4-X",
    teclado: "G3 – B3 – Eb4 – F4",
    ukulele: "0-3-1-2",
  },
  "Ab7(b13)": {
    notas: "Láb – Dó – Solb – Mi",
    violao: "4-X-4-5-5-X",
    teclado: "Ab3 – C4 – E4 – Gb4",
    ukulele: "1-4-2-3",
  },
  "A7(b13)": {
    notas: "Lá – Dó# – Sol – Fá",
    violao: "X-0-2-0-2-1",
    teclado: "A3 – C#4 – F4 – G4",
    ukulele: "2-1-1-0",
  },
  "Bb7(b13)": {
    notas: "Sib – Ré – Láb – Solb",
    violao: "X-1-0-1-2-X",
    teclado: "Bb3 – D4 – Gb4 – Ab4",
    ukulele: "3-2-2-1",
  },
  "B7(b13)": {
    notas: "Si – Ré# – Lá – Sol",
    violao: "X-2-1-2-3-X",
    teclado: "B3 – D#4 – G4 – A4",
    ukulele: "0-3-2-2",
  },

  // Maiores com sexta e nona (6/9)
  "C6/9": {
    notas: "Dó – Mi – Lá – Ré",
    violao: "X-3-2-2-3-3",
    teclado: "C4 – D4 – E4 – A4",
    ukulele: "0-2-0-0",
  },
  "C#6/9": {
    notas: "Dó# – Fá – Lá# – Ré#",
    violao: "X-4-3-3-4-4",
    teclado: "C#4 – D#4 – F4 – A#4",
    ukulele: "1-3-1-1",
  },
  "D6/9": {
    notas: "Ré – Fá# – Si – Mi",
    violao: "X-5-4-4-5-5",
    teclado: "D4 – E4 – F#4 – B4",
    ukulele: "2-4-2-2",
  },
  "Eb6/9": {
    notas: "Mib – Sol – Dó – Fá",
    violao: "X-6-5-5-6-6",
    teclado: "Eb4 – F4 – G4 – C5",
    ukulele: "3-5-3-3",
  },
  "E6/9": {
    notas: "Mi – Sol# – Dó# – Fá#",
    violao: "0-2-1-1-2-2",
    teclado: "E3 – F#3 – G#3 – C#4",
    ukulele: "1-1-2-2",
  },
  "F6/9": {
    notas: "Fá – Lá – Ré – Sol",
    violao: "1-0-0-0-1-1",
    teclado: "F3 – G3 – A3 – D4",
    ukulele: "0-2-1-0",
  },
  "F#6/9": {
    notas: "Fá# – Lá# – Ré# – Sol#",
    violao: "2-1-1-1-2-2",
    teclado: "F#3 – G#3 – A#3 – D#4",
    ukulele: "1-3-2-1",
  },
  "G6/9": {
    notas: "Sol – Si – Mi – Lá",
    violao: "3-2-2-2-3-3",
    teclado: "G3 – A3 – B3 – E4",
    ukulele: "0-4-3-0",
  },
  "Ab6/9": {
    notas: "Láb – Dó – Fá – Sib",
    violao: "4-3-3-3-4-4",
    teclado: "Ab3 – Bb3 – C4 – F4",
    ukulele: "1-5-4-1",
  },
  "A6/9": {
    notas: "Lá – Dó# – Fá# – Si",
    violao: "X-0-4-4-2-2",
    teclado: "A3 – B3 – C#4 – F#4",
    ukulele: "2-4-2-2",
  },
  "Bb6/9": {
    notas: "Sib – Ré – Sol – Dó",
    violao: "X-1-0-0-1-1",
    teclado: "Bb3 – C4 – D4 – G4",
    ukulele: "0-2-3-1",
  },
  "B6/9": {
    notas: "Si – Ré# – Sol# – Dó#",
    violao: "X-2-1-1-2-2",
    teclado: "B3 – C#4 – D#4 – G#4",
    ukulele: "1-3-4-2",
  },

  // Suspensos com segunda (sus2)
  Csus2: {
    notas: "Dó – Ré – Sol",
    violao: "X-3-0-0-1-3",
    teclado: "C4 – D4 – G4",
    ukulele: "0-2-3-3",
  },
  "C#sus2": {
    notas: "Dó# – Ré# – Sol#",
    violao: "X-4-6-6-4-4",
    teclado: "C#4 – D#4 – G#4",
    ukulele: "1-3-4-4",
  },
  Dsus2: {
    notas: "Ré – Mi – Lá",
    violao: "X-X-0-2-3-0",
    teclado: "D4 – E4 – A4",
    ukulele: "2-2-0-0",
  },
  Ebsus2: {
    notas: "Mib – Fá – Sib",
    violao: "X-6-8-8-6-6",
    teclado: "Eb4 – F4 – Bb4",
    ukulele: "3-3-1-1",
  },
  Esus2: {
    notas: "Mi – Fá# – Si",
    violao: "0-2-4-4-0-0",
    teclado: "E3 – F#3 – B3",
    ukulele: "4-4-2-2",
  },
  Fsus2: {
    notas: "Fá – Sol – Dó",
    violao: "X-X-3-0-1-1",
    teclado: "F3 – G3 – C4",
    ukulele: "0-0-1-3",
  },
  "F#sus2": {
    notas: "Fá# – Sol# – Dó#",
    violao: "2-4-4-1-2-2",
    teclado: "F#3 – G#3 – C#4",
    ukulele: "1-1-2-4",
  },
  Gsus2: {
    notas: "Sol – Lá – Ré",
    violao: "3-0-0-0-3-3",
    teclado: "G3 – A3 – D4",
    ukulele: "2-2-3-0",
  },
  Absus2: {
    notas: "Láb – Sib – Mib",
    violao: "4-6-6-3-4-4",
    teclado: "Ab3 – Bb3 – Eb4",
    ukulele: "3-3-4-1",
  },
  Asus2: {
    notas: "Lá – Si – Mi",
    violao: "X-0-2-2-0-0",
    teclado: "A3 – B3 – E4",
    ukulele: "2-4-5-2",
  },
  Bbsus2: {
    notas: "Sib – Dó – Fá",
    violao: "X-1-3-3-1-1",
    teclado: "Bb3 – C4 – F4",
    ukulele: "3-0-1-1",
  },
  Bsus2: {
    notas: "Si – Dó# – Fá#",
    violao: "X-2-4-4-2-2",
    teclado: "B3 – C#4 – F#4",
    ukulele: "4-1-2-2",
  },

  // Menores com sétima maior (m(7M))
  "Cm(7M)": {
    notas: "Dó – Mib – Sol – Si",
    violao: "X-3-5-4-4-3",
    teclado: "C4 – Eb4 – G4 – B4",
    ukulele: "0-3-3-2",
  },
  "C#m(7M)": {
    notas: "Dó# – Mi – Sol# – Dó",
    violao: "X-4-6-5-5-4",
    teclado: "C#4 – E4 – G#4 – C5",
    ukulele: "1-4-4-3",
  },
  "Dm(7M)": {
    notas: "Ré – Fá – Lá – Dó#",
    violao: "X-X-0-2-2-1",
    teclado: "D4 – F4 – A4 – C#5",
    ukulele: "2-1-1-0",
  },
  "Ebm(7M)": {
    notas: "Mib – Solb – Sib – Ré",
    violao: "X-6-8-7-7-6",
    teclado: "Eb4 – Gb4 – Bb4 – D5",
    ukulele: "3-2-2-1",
  },
  "Em(7M)": {
    notas: "Mi – Sol – Si – Ré#",
    violao: "0-2-1-0-0-0",
    teclado: "E3 – G3 – B3 – D#4",
    ukulele: "0-3-3-2",
  },
  "Fm(7M)": {
    notas: "Fá – Láb – Dó – Mi",
    violao: "1-3-2-1-1-1",
    teclado: "F3 – Ab3 – C4 – E4",
    ukulele: "1-4-1-3",
  },
  "F#m(7M)": {
    notas: "Fá# – Lá – Dó# – Fá",
    violao: "2-4-3-2-2-2",
    teclado: "F#3 – A3 – C#4 – F4",
    ukulele: "2-5-2-4",
  },
  "Gm(7M)": {
    notas: "Sol – Sib – Ré – Fá#",
    violao: "3-5-4-3-3-3",
    teclado: "G3 – Bb3 – D4 – F#4",
    ukulele: "0-2-2-1",
  },
  "G#m(7M)": {
    notas: "Sol# – Si – Ré# – Sol",
    violao: "4-6-5-4-4-4",
    teclado: "G#3 – B3 – D#4 – G4",
    ukulele: "1-3-3-2",
  },
  "Am(7M)": {
    notas: "Lá – Dó – Mi – Sol#",
    violao: "X-0-2-1-1-0",
    teclado: "A3 – C4 – E4 – G#4",
    ukulele: "1-0-0-0",
  },
  "Bbm(7M)": {
    notas: "Sib – Réb – Fá – Lá",
    violao: "X-1-3-2-2-1",
    teclado: "Bb3 – Db4 – F4 – A4",
    ukulele: "2-1-1-1",
  },
  "Bm(7M)": {
    notas: "Si – Ré – Fá# – Lá#",
    violao: "X-2-4-3-3-2",
    teclado: "B3 – D4 – F#4 – A#4",
    ukulele: "3-2-2-2",
  },

  // Tríades aumentadas (5+)
  "C5+": {
    notas: "Dó – Mi – Sol#",
    violao: "X-3-2-1-1-0",
    teclado: "C4 – E4 – G#4",
    ukulele: "1-0-0-3",
  },
  "C#5+": {
    notas: "Dó# – Fá – Lá",
    violao: "X-4-3-2-2-X",
    teclado: "C#4 – F4 – A4",
    ukulele: "2-1-1-0",
  },
  "D5+": {
    notas: "Ré – Fá# – Lá#",
    violao: "X-X-0-3-3-2",
    teclado: "D4 – F#4 – A#4",
    ukulele: "3-2-2-1",
  },
  "Eb5+": {
    notas: "Mib – Sol – Si",
    violao: "X-X-1-0-0-3",
    teclado: "Eb4 – G4 – B4",
    ukulele: "0-3-3-2",
  },
  "E5+": {
    notas: "Mi – Sol# – Dó",
    violao: "0-3-2-1-1-0",
    teclado: "E3 – G#3 – C4",
    ukulele: "1-0-0-3",
  },
  "F5+": {
    notas: "Fá – Lá – Dó#",
    violao: "X-X-3-2-2-1",
    teclado: "F3 – A3 – C#4",
    ukulele: "2-1-1-0",
  },
  "F#5+": {
    notas: "Fá# – Lá# – Ré",
    violao: "X-X-4-3-3-2",
    teclado: "F#3 – A#3 – D4",
    ukulele: "3-2-2-1",
  },
  "G5+": {
    notas: "Sol – Si – Ré#",
    violao: "3-2-1-0-0-3",
    teclado: "G3 – B3 – D#4",
    ukulele: "0-3-3-2",
  },
  "Ab5+": {
    notas: "Láb – Dó – Mi",
    violao: "4-3-2-1-1-X",
    teclado: "Ab3 – C4 – E4",
    ukulele: "1-0-0-3",
  },
  "A5+": {
    notas: "Lá – Dó# – Fá",
    violao: "X-0-3-2-2-1",
    teclado: "A3 – C#4 – F4",
    ukulele: "2-1-1-0",
  },
  "Bb5+": {
    notas: "Sib – Ré – Fá#",
    violao: "X-1-4-3-3-2",
    teclado: "Bb3 – D4 – F#4",
    ukulele: "3-2-2-1",
  },
  "B5+": {
    notas: "Si – Ré# – Sol",
    violao: "X-2-1-0-0-3",
    teclado: "B3 – D#4 – G4",
    ukulele: "0-3-3-2",
  },

  // Dominantes com quinta aumentada (7(#5))
  "C7(#5)": {
    notas: "Dó – Mi – Sol# – Sib",
    violao: "X-3-2-3-1-4",
    teclado: "C4 – E4 – G#4 – Bb4",
    ukulele: "1-0-0-1",
  },
  "C#7(#5)": {
    notas: "Dó# – Fá – Lá – Si",
    violao: "X-4-3-4-2-X",
    teclado: "C#4 – F4 – A4 – B4",
    ukulele: "2-1-1-2",
  },
  "D7(#5)": {
    notas: "Ré – Fá# – Lá# – Dó",
    violao: "X-5-4-5-3-X",
    teclado: "D4 – F#4 – A#4 – C5",
    ukulele: "3-2-2-3",
  },
  "Eb7(#5)": {
    notas: "Mib – Sol – Si – Réb",
    violao: "X-6-5-6-4-X",
    teclado: "Eb4 – G4 – B4 – Db5",
    ukulele: "4-3-3-4",
  },
  "E7(#5)": {
    notas: "Mi – Sol# – Dó – Ré",
    violao: "0-3-0-1-1-0",
    teclado: "E3 – G#3 – C4 – D4",
    ukulele: "1-2-0-3",
  },
  "F7(#5)": {
    notas: "Fá – Lá – Dó# – Mib",
    violao: "1-X-1-2-2-1",
    teclado: "F3 – A3 – C#4 – Eb4",
    ukulele: "2-1-1-0",
  },
  "F#7(#5)": {
    notas: "Fá# – Lá# – Ré – Mi",
    violao: "2-X-2-3-3-2",
    teclado: "F#3 – A#3 – D4 – E4",
    ukulele: "3-2-2-1",
  },
  "G7(#5)": {
    notas: "Sol – Si – Ré# – Fá",
    violao: "3-X-3-4-4-3",
    teclado: "G3 – B3 – D#4 – F4",
    ukulele: "0-3-1-2",
  },
  "Ab7(#5)": {
    notas: "Láb – Dó – Mi – Solb",
    violao: "4-X-4-5-5-4",
    teclado: "Ab3 – C4 – E4 – Gb4",
    ukulele: "1-4-2-3",
  },
  "A7(#5)": {
    notas: "Lá – Dó# – Fá – Sol",
    violao: "X-0-3-0-2-1",
    teclado: "A3 – C#4 – F4 – G4",
    ukulele: "2-1-1-0",
  },
  "Bb7(#5)": {
    notas: "Sib – Ré – Fá# – Láb",
    violao: "X-1-4-1-3-2",
    teclado: "Bb3 – D4 – F#4 – Ab4",
    ukulele: "3-2-2-1",
  },
  "B7(#5)": {
    notas: "Si – Ré# – Sol – Lá",
    violao: "X-2-1-2-0-3",
    teclado: "B3 – D#4 – G4 – A4",
    ukulele: "0-3-2-2",
  },

  // Power chords (5)
  C5: {
    notas: "Dó – Sol",
    violao: "X-3-5-5-X-X",
    teclado: "C4 – G4",
    ukulele: "0-0-3-3",
  },
  "C#5": {
    notas: "Dó# – Sol#",
    violao: "X-4-6-6-X-X",
    teclado: "C#4 – G#4",
    ukulele: "1-1-4-4",
  },
  D5: {
    notas: "Ré – Lá",
    violao: "X-5-7-7-X-X",
    teclado: "D4 – A4",
    ukulele: "2-2-5-5",
  },
  Eb5: {
    notas: "Mib – Sib",
    violao: "X-6-8-8-X-X",
    teclado: "Eb4 – Bb4",
    ukulele: "3-3-6-6",
  },
  E5: {
    notas: "Mi – Si",
    violao: "0-2-2-X-X-X",
    teclado: "E3 – B3",
    ukulele: "4-4-0-2",
  },
  F5: {
    notas: "Fá – Dó",
    violao: "1-3-3-X-X-X",
    teclado: "F3 – C4",
    ukulele: "5-0-1-3",
  },
  "F#5": {
    notas: "Fá# – Dó#",
    violao: "2-4-4-X-X-X",
    teclado: "F#3 – C#4",
    ukulele: "6-1-2-4",
  },
  G5: {
    notas: "Sol – Ré",
    violao: "3-5-5-X-X-X",
    teclado: "G3 – D4",
    ukulele: "0-2-3-5",
  },
  Ab5: {
    notas: "Láb – Mib",
    violao: "4-6-6-X-X-X",
    teclado: "Ab3 – Eb4",
    ukulele: "1-3-4-6",
  },
  A5: {
    notas: "Lá – Mi",
    violao: "X-0-2-2-X-X",
    teclado: "A3 – E4",
    ukulele: "2-4-5-0",
  },
  Bb5: {
    notas: "Sib – Fá",
    violao: "X-1-3-3-X-X",
    teclado: "Bb3 – F4",
    ukulele: "3-5-6-1",
  },
  B5: {
    notas: "Si – Fá#",
    violao: "X-2-4-4-X-X",
    teclado: "B3 – F#4",
    ukulele: "4-6-7-2",
  },

  // Acordes com baixo invertido adicionais (271 a 300)
  "C/Bb": {
    notas: "Sib (baixo) – Dó – Mi – Sol",
    violao: "X-1-2-0-1-0",
    teclado: "Bb2 + C4 – E4 – G4",
    ukulele: "0-0-0-1",
  },
  "C/B": {
    notas: "Si (baixo) – Dó – Mi – Sol",
    violao: "X-2-2-0-1-0",
    teclado: "B2 + C4 – E4 – G4",
    ukulele: "0-0-0-2",
  },
  "C/F": {
    notas: "Fá (baixo) – Dó – Mi – Sol",
    violao: "1-3-2-0-1-0",
    teclado: "F3 + C4 – E4 – G4",
    ukulele: "0-0-1-3",
  },
  "D/B": {
    notas: "Si (baixo) – Ré – Fá# – Lá",
    violao: "X-2-0-2-3-2",
    teclado: "B2 + D4 – F#4 – A4",
    ukulele: "2-2-2-2",
  },
  "D/G": {
    notas: "Sol (baixo) – Ré – Fá# – Lá",
    violao: "3-X-0-2-3-2",
    teclado: "G3 + D4 – F#4 – A4",
    ukulele: "0-2-2-0",
  },
  "E/A": {
    notas: "Lá (baixo) – Mi – Sol# – Si",
    violao: "X-0-2-1-0-0",
    teclado: "A2 + E3 – G#3 – B3",
    ukulele: "2-4-0-2",
  },
  "E/F#": {
    notas: "Fá# (baixo) – Mi – Sol# – Si",
    violao: "2-2-2-1-0-0",
    teclado: "F#2 + E3 – G#3 – B3",
    ukulele: "1-4-2-2",
  },
  "F/E": {
    notas: "Mi (baixo) – Fá – Lá – Dó",
    violao: "0-X-3-2-1-1",
    teclado: "E3 + F3 – A3 – C4",
    ukulele: "2-4-1-0",
  },
  "F/Eb": {
    notas: "Mib (baixo) – Fá – Lá – Dó",
    violao: "X-6-3-2-1-1",
    teclado: "Eb3 + F3 – A3 – C4",
    ukulele: "2-3-1-0",
  },
  "F/Bb": {
    notas: "Sib (baixo) – Fá – Lá – Dó",
    violao: "X-1-3-2-1-1",
    teclado: "Bb2 + F3 – A3 – C4",
    ukulele: "3-0-1-0",
  },
  "G/C": {
    notas: "Dó (baixo) – Sol – Si – Ré",
    violao: "X-3-0-0-0-3",
    teclado: "C3 + G3 – B3 – D4",
    ukulele: "0-2-3-3",
  },
  "G/E": {
    notas: "Mi (baixo) – Sol – Si – Ré",
    violao: "0-2-0-0-0-3",
    teclado: "E3 + G3 – B3 – D4",
    ukulele: "0-2-0-2",
  },
  "A/B": {
    notas: "Si (baixo) – Lá – Dó# – Mi",
    violao: "X-2-2-2-2-0",
    teclado: "B2 + A3 – C#4 – E4",
    ukulele: "2-1-2-0",
  },
  "A/D": {
    notas: "Ré (baixo) – Lá – Dó# – Mi",
    violao: "X-X-0-2-2-0",
    teclado: "D3 + A3 – C#4 – E4",
    ukulele: "2-1-0-0",
  },
  "A/F#": {
    notas: "Fá# (baixo) – Lá – Dó# – Mi",
    violao: "2-0-2-2-2-0",
    teclado: "F#2 + A3 – C#4 – E4",
    ukulele: "2-4-2-4",
  },
  "B/E": {
    notas: "Mi (baixo) – Si – Ré# – Fá#",
    violao: "0-2-4-4-4-2",
    teclado: "E3 + B3 – D#4 – F#4",
    ukulele: "4-3-0-2",
  },
  "B/C#": {
    notas: "Dó# (baixo) – Si – Ré# – Fá#",
    violao: "X-4-4-4-4-2",
    teclado: "C#3 + B3 – D#4 – F#4",
    ukulele: "4-3-4-2",
  },
  "Cm/Bb": {
    notas: "Sib (baixo) – Dó – Mib – Sol",
    violao: "X-1-1-0-1-3",
    teclado: "Bb2 + C4 – Eb4 – G4",
    ukulele: "3-3-3-3",
  },
  "Cm/G": {
    notas: "Sol (baixo) – Dó – Mib – Sol",
    violao: "3-3-5-5-4-3",
    teclado: "G3 + C4 – Eb4 – G4",
    ukulele: "0-3-3-3",
  },
  "Dm/A": {
    notas: "Lá (baixo) – Ré – Fá – Lá",
    violao: "X-0-0-2-3-1",
    teclado: "A2 + D4 – F4 – A4",
    ukulele: "2-2-1-0",
  },
  "Dm/Bb": {
    notas: "Sib (baixo) – Ré – Fá – Lá",
    violao: "X-1-0-2-3-1",
    teclado: "Bb2 + D4 – F4 – A4",
    ukulele: "3-2-1-0",
  },
  "Em/B": {
    notas: "Si (baixo) – Mi – Sol – Si",
    violao: "X-2-2-0-0-0",
    teclado: "B2 + E3 – G3 – B3",
    ukulele: "0-4-3-2",
  },
  "Em/C": {
    notas: "Dó (baixo) – Mi – Sol – Si",
    violao: "X-3-2-0-0-0",
    teclado: "C3 + E3 – G3 – B3",
    ukulele: "0-0-0-2",
  },
  "Fm/Ab": {
    notas: "Láb (baixo) – Fá – Láb – Dó",
    violao: "4-X-3-1-1-1",
    teclado: "Ab2 + F3 – Ab3 – C4",
    ukulele: "1-0-1-3",
  },
  "Fm/C": {
    notas: "Dó (baixo) – Fá – Láb – Dó",
    violao: "X-3-3-1-1-1",
    teclado: "C3 + F3 – Ab3 – C4",
    ukulele: "1-0-1-3",
  },
  "Gm/Bb": {
    notas: "Sib (baixo) – Sol – Sib – Ré",
    violao: "X-1-0-0-3-3",
    teclado: "Bb2 + G3 – Bb3 – D4",
    ukulele: "0-2-3-1",
  },
  "Gm/D": {
    notas: "Ré (baixo) – Sol – Sib – Ré",
    violao: "X-X-0-3-3-3",
    teclado: "D3 + G3 – Bb3 – D4",
    ukulele: "0-2-3-1",
  },
  "Gm/F": {
    notas: "Fá (baixo) – Sol – Sib – Ré",
    violao: "1-X-0-3-3-3",
    teclado: "F3 + G3 – Bb3 – D4",
    ukulele: "0-2-1-1",
  },
  "Am/F": {
    notas: "Fá (baixo) – Lá – Dó – Mi",
    violao: "1-0-2-2-1-0",
    teclado: "F3 + A3 – C4 – E4",
    ukulele: "2-4-1-0",
  },
  "Bm/D": {
    notas: "Ré (baixo) – Si – Ré – Fá#",
    violao: "X-X-0-4-3-2",
    teclado: "D3 + B3 – D4 – F#4",
    ukulele: "4-2-2-2",
  },
  // ===== NOVOS ACORDES INÉDITOS — BLOCO A (40 acordes) =====

  // Dominantes com nona (7(9))
  "C7(9)": {
    notas: "Dó – Mi – Sol – Sib – Ré",
    violao: "X-3-2-3-3-X",
    teclado: "C4 – D4 – E4 – G4 – Bb4",
    ukulele: "0-2-0-1",
  },
  "C#7(9)": {
    notas: "Dó# – Fá – Sol# – Si – Ré#",
    violao: "X-4-3-4-4-X",
    teclado: "C#4 – D#4 – F4 – G#4 – B4",
    ukulele: "1-3-1-2",
  },
  "D7(9)": {
    notas: "Ré – Fá# – Lá – Dó – Mi",
    violao: "X-5-4-5-5-X",
    teclado: "D4 – E4 – F#4 – A4 – C5",
    ukulele: "2-4-2-3",
  },
  "Eb7(9)": {
    notas: "Mib – Sol – Sib – Réb – Fá",
    violao: "X-6-5-6-6-X",
    teclado: "Eb4 – F4 – G4 – Bb4 – Db5",
    ukulele: "0-3-1-4",
  },
  "E7(9)": {
    notas: "Mi – Sol# – Si – Ré – Fá#",
    violao: "0-2-0-1-3-2",
    teclado: "E3 – F#3 – G#3 – B3 – D4",
    ukulele: "1-2-2-2",
  },
  "F#7(9)": {
    notas: "Fá# – Lá# – Dó# – Mi – Sol#",
    violao: "2-1-2-1-2-2",
    teclado: "F#3 – G#3 – A#3 – C#4 – E4",
    ukulele: "1-4-2-4",
  },
  "G7(9)": {
    notas: "Sol – Si – Ré – Fá – Lá",
    violao: "3-2-3-2-3-3",
    teclado: "G3 – A3 – B3 – D4 – F4",
    ukulele: "0-2-1-0",
  },
  "Ab7(9)": {
    notas: "Láb – Dó – Mib – Solb – Sib",
    violao: "4-3-4-3-4-4",
    teclado: "Ab3 – Bb3 – C4 – Eb4 – Gb4",
    ukulele: "1-3-2-1",
  },
  "A7(9)": {
    notas: "Lá – Dó# – Mi – Sol – Si",
    violao: "X-0-2-0-0-0",
    teclado: "A3 – B3 – C#4 – E4 – G4",
    ukulele: "0-1-0-2",
  },
  "Bb7(9)": {
    notas: "Sib – Ré – Fá – Láb – Dó",
    violao: "X-1-0-1-1-X",
    teclado: "Bb3 – C4 – D4 – F4 – Ab4",
    ukulele: "1-2-1-3",
  },
  "B7(9)": {
    notas: "Si – Ré# – Fá# – Lá – Dó#",
    violao: "X-2-1-2-2-X",
    teclado: "B3 – C#4 – D#4 – F#4 – A4",
    ukulele: "2-3-2-4",
  },

  // Maiores com sétima maior e nona (7M(9))
  "C7M(9)": {
    notas: "Dó – Mi – Sol – Si – Ré",
    violao: "X-3-2-4-3-X",
    teclado: "C4 – D4 – E4 – G4 – B4",
    ukulele: "0-2-0-2",
  },
  "D7M(9)": {
    notas: "Ré – Fá# – Lá – Dó# – Mi",
    violao: "X-5-4-6-5-X",
    teclado: "D4 – E4 – F#4 – A4 – C#5",
    ukulele: "2-4-2-4",
  },
  "Eb7M(9)": {
    notas: "Mib – Sol – Sib – Ré – Fá",
    violao: "X-6-5-7-6-X",
    teclado: "Eb4 – F4 – G4 – Bb4 – D5",
    ukulele: "0-3-3-1",
  },
  "E7M(9)": {
    notas: "Mi – Sol# – Si – Ré# – Fá#",
    violao: "0-2-1-1-0-2",
    teclado: "E3 – F#3 – G#3 – B3 – D#4",
    ukulele: "1-3-2-2",
  },
  "F7M(9)": {
    notas: "Fá – Lá – Dó – Mi – Sol",
    violao: "X-X-3-2-1-3",
    teclado: "F3 – G3 – A3 – C4 – E4",
    ukulele: "0-4-1-3",
  },
  A7M: {
    notas: "Lá – Dó# – Mi – Sol#",
    violao: "X-0-2-1-2-0",
    teclado: "A3 – C#4 – E4 – G#4",
    ukulele: "1-1-0-0",
  },

  "A7M(9)": {
    notas: "Lá – Dó# – Mi – Sol# – Si",
    violao: "X-0-2-1-0-0",
    teclado: "A3 – B3 – C#4 – E4 – G#4",
    ukulele: "1-1-0-2",
  },
  "Bb7M(9)": {
    notas: "Sib – Ré – Fá – Lá – Dó",
    violao: "X-1-0-2-1-X",
    teclado: "Bb3 – C4 – D4 – F4 – A4",
    ukulele: "2-2-1-3",
  },
  "B7M(9)": {
    notas: "Si – Ré# – Fá# – Lá# – Dó#",
    violao: "X-2-1-3-2-X",
    teclado: "B3 – C#4 – D#4 – F#4 – A#4",
    ukulele: "3-3-2-4",
  },

  // Menores com sétima e nona (m9)
  Cm9: {
    notas: "Dó – Mib – Sol – Sib – Ré",
    violao: "X-3-1-3-3-X",
    teclado: "C4 – D4 – Eb4 – G4 – Bb4",
    ukulele: "0-5-3-3",
  },
  Dm9: {
    notas: "Ré – Fá – Lá – Dó – Mi",
    violao: "X-5-3-5-5-X",
    teclado: "D4 – E4 – F4 – A4 – C5",
    ukulele: "2-4-1-3",
  },
  Em9: {
    notas: "Mi – Sol – Si – Ré – Fá#",
    violao: "0-2-0-0-0-2",
    teclado: "E3 – F#3 – G3 – B3 – D4",
    ukulele: "0-4-2-2",
  },
  Fm9: {
    notas: "Fá – Láb – Dó – Mib – Sol",
    violao: "1-3-1-1-1-3",
    teclado: "F3 – G3 – Ab3 – C4 – Eb4",
    ukulele: "1-5-1-3",
  },
  "F#m9": {
    notas: "Fá# – Lá – Dó# – Mi – Sol#",
    violao: "2-4-2-2-2-4",
    teclado: "F#3 – G#3 – A3 – C#4 – E4",
    ukulele: "1-4-2-4",
  },
  Gm9: {
    notas: "Sol – Sib – Ré – Fá – Lá",
    violao: "3-5-3-3-3-5",
    teclado: "G3 – A3 – Bb3 – D4 – F4",
    ukulele: "2-2-1-1",
  },
  Am9: {
    notas: "Lá – Dó – Mi – Sol – Si",
    violao: "X-0-5-5-0-0",
    teclado: "A3 – B3 – C4 – E4 – G4",
    ukulele: "2-0-0-2",
  },
  Bm9: {
    notas: "Si – Ré – Fá# – Lá – Dó#",
    violao: "X-2-0-2-2-2",
    teclado: "B3 – C#4 – D4 – F#4 – A4",
    ukulele: "2-4-2-2",
  },

  // Meio-diminutos (m7(b5))
  "Cm7(b5)": {
    notas: "Dó – Mib – Solb – Sib",
    violao: "X-3-4-3-4-X",
    teclado: "C4 – Eb4 – Gb4 – Bb4",
    ukulele: "3-3-2-3",
  },
  "C#m7(b5)": {
    notas: "Dó# – Mi – Sol – Si",
    violao: "X-4-5-4-5-X",
    teclado: "C#4 – E4 – G4 – B4",
    ukulele: "0-4-3-4",
  },
  "Dm7(b5)": {
    notas: "Ré – Fá – Láb – Dó",
    violao: "X-X-0-1-1-1",
    teclado: "D4 – F4 – Ab4 – C5",
    ukulele: "1-2-1-3",
  },
  "Ebm7(b5)": {
    notas: "Mib – Solb – Lá – Réb",
    violao: "X-6-7-6-7-X",
    teclado: "Eb4 – Gb4 – A4 – Db5",
    ukulele: "2-3-2-4",
  },
  "Em7(b5)": {
    notas: "Mi – Sol – Sib – Ré",
    violao: "0-1-0-0-3-0",
    teclado: "E3 – G3 – Bb3 – D4",
    ukulele: "0-4-3-1",
  },
  "Fm7(b5)": {
    notas: "Fá – Láb – Si – Mib",
    violao: "1-X-1-1-0-X",
    teclado: "F3 – Ab3 – B3 – Eb4",
    ukulele: "1-3-1-2",
  },
  "F#m7(b5)": {
    notas: "Fá# – Lá – Dó – Mi",
    violao: "2-X-2-2-1-X",
    teclado: "F#3 – A3 – C4 – E4",
    ukulele: "2-4-2-3",
  },
  "Gm7(b5)": {
    notas: "Sol – Sib – Réb – Fá",
    violao: "3-X-3-3-2-X",
    teclado: "G3 – Bb3 – Db4 – F4",
    ukulele: "0-1-1-1",
  },
  "G#m7(b5)": {
    notas: "Sol# – Si – Ré – Fá#",
    violao: "4-X-4-4-3-X",
    teclado: "G#3 – B3 – D4 – F#4",
    ukulele: "1-2-2-2",
  },
  "Am7(b5)": {
    notas: "Lá – Dó – Mib – Sol",
    violao: "X-0-1-0-1-0",
    teclado: "A3 – C4 – Eb4 – G4",
    ukulele: "2-3-3-3",
  },
  "Bbm7(b5)": {
    notas: "Sib – Réb – Mi – Láb",
    violao: "X-1-2-1-2-X",
    teclado: "Bb3 – Db4 – E4 – Ab4",
    ukulele: "1-1-0-1",
  },
  "Bm7(b5)": {
    notas: "Si – Ré – Fá – Lá",
    violao: "X-2-3-2-3-X",
    teclado: "B3 – D4 – F4 – A4",
    ukulele: "2-2-1-2",
  },
  "Dbm7(b5)": {
    notas: "Réb – Fáb – Sol – Dób",
    violao: "X-4-5-4-5-X",
    teclado: "Db4 – E4 – G4 – B4",
    ukulele: "0-4-3-4",
  },
  // ===== NOVOS ACORDES INÉDITOS — BLOCO B (40 acordes) =====

  // Dominantes com nona bemol (7(b9))
  "C7(b9)": {
    notas: "Dó – Mi – Sol – Sib – Réb",
    violao: "X-3-2-3-2-X",
    teclado: "C4 – Db4 – E4 – G4 – Bb4",
    ukulele: "0-1-0-1",
  },
  "C#7(b9)": {
    notas: "Dó# – Fá – Sol# – Si – Ré",
    violao: "X-4-3-4-3-X",
    teclado: "C#4 – D4 – F4 – G#4 – B4",
    ukulele: "1-2-1-2",
  },
  "D7(b9)": {
    notas: "Ré – Fá# – Lá – Dó – Mib",
    violao: "X-5-4-5-4-X",
    teclado: "D4 – Eb4 – F#4 – A4 – C5",
    ukulele: "2-3-2-3",
  },
  "E7(b9)": {
    notas: "Mi – Sol# – Si – Ré – Fá",
    violao: "0-2-0-1-3-1",
    teclado: "E3 – F3 – G#3 – B3 – D4",
    ukulele: "1-2-0-1",
  },
  "F7(b9)": {
    notas: "Fá – Lá – Dó – Mib – Solb",
    violao: "1-X-1-2-1-2",
    teclado: "F3 – Gb3 – A3 – C4 – Eb4",
    ukulele: "2-3-1-2",
  },
  "F#7(b9)": {
    notas: "Fá# – Lá# – Dó# – Mi – Sol",
    violao: "2-X-2-3-2-3",
    teclado: "F#3 – G3 – A#3 – C#4 – E4",
    ukulele: "0-1-0-1",
  },
  "G7(b9)": {
    notas: "Sol – Si – Ré – Fá – Láb",
    violao: "3-X-3-4-3-4",
    teclado: "G3 – Ab3 – B3 – D4 – F4",
    ukulele: "1-2-1-2",
  },
  "A7(b9)": {
    notas: "Lá – Dó# – Mi – Sol – Sib",
    violao: "X-0-2-3-2-3",
    teclado: "A3 – Bb3 – C#4 – E4 – G4",
    ukulele: "0-1-0-1",
  },
  "B7(b9)": {
    notas: "Si – Ré# – Fá# – Lá – Dó",
    violao: "X-2-1-2-1-X",
    teclado: "B3 – C4 – D#4 – F#4 – A4",
    ukulele: "2-3-2-3",
  },

  // Dominantes com nona aumentada (7(#9))
  "C7(#9)": {
    notas: "Dó – Mi – Sol – Sib – Ré#",
    violao: "X-3-2-3-4-X",
    teclado: "C4 – D#4 – E4 – G4 – Bb4",
    ukulele: "0-3-0-1",
  },
  "D7(#9)": {
    notas: "Ré – Fá# – Lá – Dó – Fá",
    violao: "X-5-4-5-6-X",
    teclado: "D4 – F4 – F#4 – A4 – C5",
    ukulele: "2-2-1-3",
  },
  "E7(#9)": {
    notas: "Mi – Sol# – Si – Ré – Sol",
    violao: "0-2-0-1-3-3",
    teclado: "E3 – G3 – G#3 – B3 – D4",
    ukulele: "1-2-0-2",
  },
  "F7(#9)": {
    notas: "Fá – Lá – Dó – Mib – Sol#",
    violao: "1-X-1-2-4-X",
    teclado: "F3 – G#3 – A3 – C4 – Eb4",
    ukulele: "2-3-1-1",
  },
  "G7(#9)": {
    notas: "Sol – Si – Ré – Fá – Lá#",
    violao: "3-X-3-4-6-X",
    teclado: "G3 – A#3 – B3 – D4 – F4",
    ukulele: "0-2-1-1",
  },
  "A7(#9)": {
    notas: "Lá – Dó# – Mi – Sol – Dó",
    violao: "X-0-2-0-2-3",
    teclado: "A3 – C4 – C#4 – E4 – G4",
    ukulele: "0-1-0-3",
  },
  "B7(#9)": {
    notas: "Si – Ré# – Fá# – Lá – Ré",
    violao: "X-2-1-2-3-X",
    teclado: "B3 – D4 – D#4 – F#4 – A4",
    ukulele: "2-3-2-5",
  },

  // Maiores com sexta (6)
  C6: {
    notas: "Dó – Mi – Sol – Lá",
    violao: "X-3-2-2-1-0",
    teclado: "C4 – E4 – G4 – A4",
    ukulele: "0-0-0-0",
  },
  D6: {
    notas: "Ré – Fá# – Lá – Si",
    violao: "X-X-0-2-0-2",
    teclado: "D4 – F#4 – A4 – B4",
    ukulele: "2-2-2-2",
  },
  Eb6: {
    notas: "Mib – Sol – Sib – Dó",
    violao: "X-6-5-5-4-X",
    teclado: "Eb4 – G4 – Bb4 – C5",
    ukulele: "3-3-3-3",
  },
  E6: {
    notas: "Mi – Sol# – Si – Dó#",
    violao: "0-2-2-1-2-0",
    teclado: "E3 – G#3 – B3 – C#4",
    ukulele: "1-1-0-2",
  },
  F6: {
    notas: "Fá – Lá – Dó – Ré",
    violao: "1-3-3-2-3-1",
    teclado: "F3 – A3 – C4 – D4",
    ukulele: "2-2-1-3",
  },
  G6: {
    notas: "Sol – Si – Ré – Mi",
    violao: "3-2-0-0-0-0",
    teclado: "G3 – B3 – D4 – E4",
    ukulele: "0-2-0-2",
  },
  Ab6: {
    notas: "Láb – Dó – Mib – Fá",
    violao: "4-X-3-5-4-X",
    teclado: "Ab3 – C4 – Eb4 – F4",
    ukulele: "1-3-1-3",
  },
  A6: {
    notas: "Lá – Dó# – Mi – Fá#",
    violao: "X-0-2-2-2-2",
    teclado: "A3 – C#4 – E4 – F#4",
    ukulele: "2-4-2-4",
  },
  Bb6: {
    notas: "Sib – Ré – Fá – Sol",
    violao: "X-1-3-0-3-1",
    teclado: "Bb3 – D4 – F4 – G4",
    ukulele: "0-2-1-1",
  },
  B6: {
    notas: "Si – Ré# – Fá# – Sol#",
    violao: "X-2-4-4-4-4",
    teclado: "B3 – D#4 – F#4 – G#4",
    ukulele: "1-3-2-2",
  },

  // Menores com sexta (m6)
  Dm6: {
    notas: "Ré – Fá – Lá – Si",
    violao: "X-X-0-2-0-1",
    teclado: "D4 – F4 – A4 – B4",
    ukulele: "2-2-1-2",
  },
  Em6: {
    notas: "Mi – Sol – Si – Dó#",
    violao: "0-2-2-0-2-0",
    teclado: "E3 – G3 – B3 – C#4",
    ukulele: "0-1-0-2",
  },
  "F#m6": {
    notas: "Fá# – Lá – Dó# – Ré#",
    violao: "2-X-1-2-2-2",
    teclado: "F#3 – A3 – C#4 – D#4",
    ukulele: "3-1-2-4",
  },
  Gm6: {
    notas: "Sol – Sib – Ré – Mi",
    violao: "3-5-5-3-5-3",
    teclado: "G3 – Bb3 – D4 – E4",
    ukulele: "0-2-0-1",
  },
  Am6: {
    notas: "Lá – Dó – Mi – Fá#",
    violao: "X-0-2-2-1-2",
    teclado: "A3 – C4 – E4 – F#4",
    ukulele: "2-4-2-3",
  },
  Bbm6: {
    notas: "Sib – Réb – Fá – Sol",
    violao: "X-1-3-0-2-1",
    teclado: "Bb3 – Db4 – F4 – G4",
    ukulele: "3-1-3-1",
  },
  Bm6: {
    notas: "Si – Ré – Fá# – Sol#",
    violao: "X-2-0-1-0-2",
    teclado: "B3 – D4 – F#4 – G#4",
    ukulele: "1-2-2-2",
  },

  // Tríades com nona adicionada (add9)
  Cadd9: {
    notas: "Dó – Mi – Sol – Ré",
    violao: "X-3-2-0-3-0",
    teclado: "C4 – D4 – E4 – G4",
    ukulele: "0-2-0-3",
  },
  Dadd9: {
    notas: "Ré – Fá# – Lá – Mi",
    violao: "X-X-0-2-3-0",
    teclado: "D4 – E4 – F#4 – A4",
    ukulele: "2-4-2-0",
  },
  Eadd9: {
    notas: "Mi – Sol# – Si – Fá#",
    violao: "0-2-4-1-0-0",
    teclado: "E3 – F#3 – G#3 – B3",
    ukulele: "1-4-2-2",
  },
  Fadd9: {
    notas: "Fá – Lá – Dó – Sol",
    violao: "X-X-3-2-1-3",
    teclado: "F3 – G3 – A3 – C4",
    ukulele: "0-0-1-0",
  },
  Gadd9: {
    notas: "Sol – Si – Ré – Lá",
    violao: "3-2-0-2-0-3",
    teclado: "G3 – A3 – B3 – D4",
    ukulele: "0-2-5-2",
  },
  Aadd9: {
    notas: "Lá – Dó# – Mi – Si",
    violao: "X-0-2-4-2-0",
    teclado: "A3 – B3 – C#4 – E4",
    ukulele: "2-4-0-0",
  },
  Badd9: {
    notas: "Si – Ré# – Fá# – Dó#",
    violao: "X-2-4-4-2-2",
    teclado: "B3 – C#4 – D#4 – F#4",
    ukulele: "4-3-4-2",
  },
  // ===== NOVOS ACORDES INÉDITOS — BLOCO C (40 acordes) =====

  // Apelidos suspensos (sus4)
  Csus4: {
    notas: "Dó – Fá – Sol",
    violao: "X-3-3-0-1-1",
    teclado: "C4 – F4 – G4",
    ukulele: "0-0-1-3",
  },
  Dsus4: {
    notas: "Ré – Sol – Lá",
    violao: "X-X-0-2-3-3",
    teclado: "D4 – G4 – A4",
    ukulele: "0-2-3-0",
  },
  Esus4: {
    notas: "Mi – Lá – Si",
    violao: "0-2-2-2-0-0",
    teclado: "E3 – A3 – B3",
    ukulele: "2-4-0-2",
  },
  Fsus4: {
    notas: "Fá – Sib – Dó",
    violao: "1-3-3-3-1-1",
    teclado: "F3 – Bb3 – C4",
    ukulele: "3-0-1-1",
  },
  Gsus4: {
    notas: "Sol – Dó – Ré",
    violao: "3-3-0-0-1-3",
    teclado: "G3 – C4 – D4",
    ukulele: "0-2-3-3",
  },
  Asus4: {
    notas: "Lá – Ré – Mi",
    violao: "X-0-2-2-3-0",
    teclado: "A3 – D4 – E4",
    ukulele: "2-2-0-0",
  },
  Bsus4: {
    notas: "Si – Mi – Fá#",
    violao: "X-2-4-4-5-2",
    teclado: "B3 – E4 – F#4",
    ukulele: "4-4-2-2",
  },

  // Apelidos diminutos (°)
  "C°": {
    notas: "Dó – Mib – Solb – Lá",
    violao: "X-3-4-2-4-X",
    teclado: "C4 – Eb4 – Gb4 – A4",
    ukulele: "2-3-2-3",
  },
  "C#°": {
    notas: "Dó# – Mi – Sol – Sib",
    violao: "X-4-5-3-5-X",
    teclado: "C#4 – E4 – G4 – Bb4",
    ukulele: "0-1-0-1",
  },
  "D°": {
    notas: "Ré – Fá – Láb – Si",
    violao: "X-X-0-1-0-1",
    teclado: "D4 – F4 – Ab4 – B4",
    ukulele: "1-2-1-2",
  },
  "Eb°": {
    notas: "Mib – Solb – Lá – Dó",
    violao: "X-6-7-5-7-X",
    teclado: "Eb4 – Gb4 – A4 – C5",
    ukulele: "2-3-2-3",
  },
  "E°": {
    notas: "Mi – Sol – Sib – Réb",
    violao: "0-1-2-0-2-0",
    teclado: "E3 – G3 – Bb3 – Db4",
    ukulele: "0-1-0-1",
  },
  "F°": {
    notas: "Fá – Láb – Si – Ré",
    violao: "1-2-3-1-3-1",
    teclado: "F3 – Ab3 – B3 – D4",
    ukulele: "1-2-1-2",
  },
  "F#°": {
    notas: "Fá# – Lá – Dó – Mib",
    violao: "2-X-1-2-1-X",
    teclado: "F#3 – A3 – C4 – Eb4",
    ukulele: "2-3-2-3",
  },
  "G°": {
    notas: "Sol – Sib – Réb – Mi",
    violao: "3-X-2-3-2-X",
    teclado: "G3 – Bb3 – Db4 – E4",
    ukulele: "0-1-0-1",
  },
  "G#°": {
    notas: "Sol# – Si – Ré – Fá",
    violao: "4-X-3-4-3-X",
    teclado: "G#3 – B3 – D4 – F4",
    ukulele: "1-2-1-2",
  },
  "A°": {
    notas: "Lá – Dó – Mib – Solb",
    violao: "X-0-1-2-1-2",
    teclado: "A3 – C4 – Eb4 – Gb4",
    ukulele: "2-3-2-3",
  },
  "Bb°": {
    notas: "Sib – Réb – Mi – Sol",
    violao: "X-1-2-0-2-0",
    teclado: "Bb3 – Db4 – E4 – G4",
    ukulele: "0-1-0-1",
  },
  "B°": {
    notas: "Si – Ré – Fá – Láb",
    violao: "X-2-3-1-3-X",
    teclado: "B3 – D4 – F4 – Ab4",
    ukulele: "1-2-1-2",
  },

  // Apelidos com sétima maior (maj7)
  Cmaj7: {
    notas: "Dó – Mi – Sol – Si",
    violao: "X-3-2-0-0-0",
    teclado: "C4 – E4 – G4 – B4",
    ukulele: "0-0-0-2",
  },
  Dmaj7: {
    notas: "Ré – Fá# – Lá – Dó#",
    violao: "X-X-0-2-2-2",
    teclado: "D4 – F#4 – A4 – C#5",
    ukulele: "2-2-2-4",
  },
  Emaj7: {
    notas: "Mi – Sol# – Si – Ré#",
    violao: "0-2-1-1-0-0",
    teclado: "E3 – G#3 – B3 – D#4",
    ukulele: "1-3-0-2",
  },
  Fmaj7: {
    notas: "Fá – Lá – Dó – Mi",
    violao: "1-X-2-2-1-0",
    teclado: "F3 – A3 – C4 – E4",
    ukulele: "2-4-1-0",
  },
  Gmaj7: {
    notas: "Sol – Si – Ré – Fá#",
    violao: "3-X-4-4-3-X",
    teclado: "G3 – B3 – D4 – F#4",
    ukulele: "0-2-2-2",
  },
  Amaj7: {
    notas: "Lá – Dó# – Mi – Sol#",
    violao: "X-0-2-1-2-0",
    teclado: "A3 – C#4 – E4 – G#4",
    ukulele: "1-1-0-0",
  },
  Bmaj7: {
    notas: "Si – Ré# – Fá# – Lá#",
    violao: "X-2-4-3-4-2",
    teclado: "B3 – D#4 – F#4 – A#4",
    ukulele: "3-3-2-2",
  },

  // Alterados e extensões (7(#11), 7(9/#11), 7(9/13))
  "C7(#11)": {
    notas: "Dó – Mi – Sib – Fá#",
    violao: "X-3-2-3-1-2",
    teclado: "C4 – E4 – F#4 – Bb4",
    ukulele: "0-0-2-1",
  },
  "D7(#11)": {
    notas: "Ré – Fá# – Dó – Sol#",
    violao: "X-5-4-5-3-4",
    teclado: "D4 – F#4 – G#4 – C5",
    ukulele: "1-2-2-3",
  },
  "E7(#11)": {
    notas: "Mi – Sol# – Ré – Lá#",
    violao: "0-2-0-1-3-0",
    teclado: "E3 – G#3 – A#3 – D4",
    ukulele: "1-2-0-1",
  },
  "F7(#11)": {
    notas: "Fá – Lá – Mib – Si",
    violao: "1-X-1-2-0-X",
    teclado: "F3 – A3 – B3 – Eb4",
    ukulele: "2-3-1-2",
  },
  "G7(#11)": {
    notas: "Sol – Si – Fá – Dó#",
    violao: "3-X-3-4-2-X",
    teclado: "G3 – B3 – C#4 – F4",
    ukulele: "0-1-1-2",
  },
  "A7(#11)": {
    notas: "Lá – Dó# – Sol – Ré#",
    violao: "X-0-2-0-2-0",
    teclado: "A3 – C#4 – D#4 – G4",
    ukulele: "0-3-0-0",
  },
  "B7(#11)": {
    notas: "Si – Ré# – Lá – Fá",
    violao: "X-2-1-2-0-1",
    teclado: "B3 – D#4 – F4 – A4",
    ukulele: "2-3-1-2",
  },
  "Ab7(9/#11)": {
    notas: "Láb – Dó – Solb – Sib – Ré",
    violao: "4-X-4-3-3-X",
    teclado: "Ab3 – Bb3 – C4 – D4 – Gb4",
    ukulele: "1-3-2-1",
  },
  "C7(9/#11)": {
    notas: "Dó – Mi – Sib – Ré – Fá#",
    violao: "X-3-2-3-3-2",
    teclado: "C4 – D4 – E4 – F#4 – Bb4",
    ukulele: "0-2-2-1",
  },
  "G7(9/#11)": {
    notas: "Sol – Si – Fá – Lá – Dó#",
    violao: "3-X-3-2-2-X",
    teclado: "G3 – A3 – B3 – C#4 – F4",
    ukulele: "0-1-1-0",
  },
  "C7(9/13)": {
    notas: "Dó – Mi – Sib – Ré – Lá",
    violao: "X-3-2-3-3-5",
    teclado: "C4 – D4 – E4 – A4 – Bb4",
    ukulele: "0-2-0-0",
  },
  "D7(9/13)": {
    notas: "Ré – Fá# – Dó – Mi – Si",
    violao: "X-5-4-5-5-7",
    teclado: "D4 – E4 – F#4 – B4 – C5",
    ukulele: "2-4-2-2",
  },
  "G7(9/13)": {
    notas: "Sol – Si – Fá – Lá – Mi",
    violao: "3-X-3-2-0-0",
    teclado: "G3 – A3 – B3 – E4 – F4",
    ukulele: "0-2-1-0",
  },
  "A7(9/13)": {
    notas: "Lá – Dó# – Sol – Si – Fá#",
    violao: "X-0-2-0-2-2",
    teclado: "A3 – B3 – C#4 – F#4 – G4",
    ukulele: "0-1-2-2",
  },
  // ===== NOVOS ACORDES INÉDITOS — BLOCO D (40 acordes) =====

  // Apelidos meio-diminutos (m7-5)
  "Cm7-5": {
    notas: "Dó – Mib – Solb – Sib",
    violao: "X-3-4-3-4-X",
    teclado: "C4 – Eb4 – Gb4 – Bb4",
    ukulele: "3-3-2-3",
  },
  "C#m7-5": {
    notas: "Dó# – Mi – Sol – Si",
    violao: "X-4-5-4-5-X",
    teclado: "C#4 – E4 – G4 – B4",
    ukulele: "0-4-3-4",
  },
  "Dm7-5": {
    notas: "Ré – Fá – Láb – Dó",
    violao: "X-X-0-1-1-1",
    teclado: "D4 – F4 – Ab4 – C5",
    ukulele: "1-2-1-3",
  },
  "Ebm7-5": {
    notas: "Mib – Solb – Lá – Réb",
    violao: "X-6-7-6-7-X",
    teclado: "Eb4 – Gb4 – A4 – Db5",
    ukulele: "2-3-2-4",
  },
  "Em7-5": {
    notas: "Mi – Sol – Sib – Ré",
    violao: "0-1-0-0-3-0",
    teclado: "E3 – G3 – Bb3 – D4",
    ukulele: "0-4-3-1",
  },
  "Fm7-5": {
    notas: "Fá – Láb – Si – Mib",
    violao: "1-X-1-1-0-X",
    teclado: "F3 – Ab3 – B3 – Eb4",
    ukulele: "1-3-1-2",
  },
  "F#m7-5": {
    notas: "Fá# – Lá – Dó – Mi",
    violao: "2-X-2-2-1-X",
    teclado: "F#3 – A3 – C4 – E4",
    ukulele: "2-4-2-3",
  },
  "Gm7-5": {
    notas: "Sol – Sib – Réb – Fá",
    violao: "3-X-3-3-2-X",
    teclado: "G3 – Bb3 – Db4 – F4",
    ukulele: "0-1-1-1",
  },
  "G#m7-5": {
    notas: "Sol# – Si – Ré – Fá#",
    violao: "4-X-4-4-3-X",
    teclado: "G#3 – B3 – D4 – F#4",
    ukulele: "1-2-2-2",
  },
  "Am7-5": {
    notas: "Lá – Dó – Mib – Sol",
    violao: "X-0-1-0-1-0",
    teclado: "A3 – C4 – Eb4 – G4",
    ukulele: "2-3-3-3",
  },
  "Bbm7-5": {
    notas: "Sib – Réb – Mi – Láb",
    violao: "X-1-2-1-2-X",
    teclado: "Bb3 – Db4 – E4 – Ab4",
    ukulele: "1-1-0-1",
  },
  "Bm7-5": {
    notas: "Si – Ré – Fá – Lá",
    violao: "X-2-3-2-3-X",
    teclado: "B3 – D4 – F4 – A4",
    ukulele: "2-2-1-2",
  },

  // Apelidos meio-diminutos (ø)
  Cø: {
    notas: "Dó – Mib – Solb – Sib",
    violao: "X-3-4-3-4-X",
    teclado: "C4 – Eb4 – Gb4 – Bb4",
    ukulele: "3-3-2-3",
  },
  "C#ø": {
    notas: "Dó# – Mi – Sol – Si",
    violao: "X-4-5-4-5-X",
    teclado: "C#4 – E4 – G4 – B4",
    ukulele: "0-4-3-4",
  },
  Dø: {
    notas: "Ré – Fá – Láb – Dó",
    violao: "X-X-0-1-1-1",
    teclado: "D4 – F4 – Ab4 – C5",
    ukulele: "1-2-1-3",
  },
  Eø: {
    notas: "Mi – Sol – Sib – Ré",
    violao: "0-1-0-0-3-0",
    teclado: "E3 – G3 – Bb3 – D4",
    ukulele: "0-4-3-1",
  },
  "F#ø": {
    notas: "Fá# – Lá – Dó – Mi",
    violao: "2-X-2-2-1-X",
    teclado: "F#3 – A3 – C4 – E4",
    ukulele: "2-4-2-3",
  },
  "G#ø": {
    notas: "Sol# – Si – Ré – Fá#",
    violao: "4-X-4-4-3-X",
    teclado: "G#3 – B3 – D4 – F#4",
    ukulele: "1-2-2-2",
  },
  Aø: {
    notas: "Lá – Dó – Mib – Sol",
    violao: "X-0-1-0-1-0",
    teclado: "A3 – C4 – Eb4 – G4",
    ukulele: "2-3-3-3",
  },
  Bø: {
    notas: "Si – Ré – Fá – Lá",
    violao: "X-2-3-2-3-X",
    teclado: "B3 – D4 – F4 – A4",
    ukulele: "2-2-1-2",
  },

  // Dominantes com sétima e baixo invertido
  "C7/E": {
    notas: "Mi (baixo) – Dó – Sol – Sib",
    violao: "0-3-2-3-1-0",
    teclado: "E3 + C4 – E4 – G4 – Bb4",
    ukulele: "0-0-0-1",
  },
  "C7/G": {
    notas: "Sol (baixo) – Dó – Mi – Sib",
    violao: "3-3-2-3-1-0",
    teclado: "G3 + C4 – E4 – G4 – Bb4",
    ukulele: "0-0-0-1",
  },
  "C7/Bb": {
    notas: "Sib (baixo) – Dó – Mi – Sol",
    violao: "X-1-2-3-1-0",
    teclado: "Bb2 + C4 – E4 – G4 – Bb4",
    ukulele: "0-0-0-1",
  },
  "D7/F#": {
    notas: "Fá# (baixo) – Ré – Lá – Dó",
    violao: "2-X-0-2-1-2",
    teclado: "F#3 + D4 – F#4 – A4 – C5",
    ukulele: "2-2-2-3",
  },
  "D7/A": {
    notas: "Lá (baixo) – Ré – Fá# – Dó",
    violao: "X-0-0-2-1-2",
    teclado: "A2 + D4 – F#4 – A4 – C5",
    ukulele: "2-2-2-3",
  },
  "D7/C": {
    notas: "Dó (baixo) – Ré – Fá# – Lá",
    violao: "X-3-0-2-1-2",
    teclado: "C3 + D4 – F#4 – A4 – C5",
    ukulele: "2-2-2-3",
  },
  "E7/G#": {
    notas: "Sol# (baixo) – Mi – Si – Ré",
    violao: "4-X-2-4-3-X",
    teclado: "G#3 + E4 – G#4 – B4 – D5",
    ukulele: "1-2-0-2",
  },
  "E7/B": {
    notas: "Si (baixo) – Mi – Sol# – Ré",
    violao: "X-2-0-1-0-0",
    teclado: "B2 + E3 – G#3 – B3 – D4",
    ukulele: "1-2-0-2",
  },
  "E7/D": {
    notas: "Ré (baixo) – Mi – Sol# – Si",
    violao: "X-X-0-1-0-0",
    teclado: "D3 + E3 – G#3 – B3 – D4",
    ukulele: "1-2-0-2",
  },
  "F7/A": {
    notas: "Lá (baixo) – Fá – Dó – Mib",
    violao: "X-0-1-2-1-1",
    teclado: "A2 + F3 – A3 – C4 – Eb4",
    ukulele: "2-3-1-0",
  },
  "F7/C": {
    notas: "Dó (baixo) – Fá – Lá – Mib",
    violao: "X-3-1-2-1-1",
    teclado: "C3 + F3 – A3 – C4 – Eb4",
    ukulele: "2-3-1-0",
  },
  "F7/Eb": {
    notas: "Mib (baixo) – Fá – Lá – Dó",
    violao: "X-X-1-2-1-1",
    teclado: "Eb3 + F3 – A3 – C4 – Eb4",
    ukulele: "2-3-1-0",
  },
  "G7/B": {
    notas: "Si (baixo) – Sol – Ré – Fá",
    violao: "X-2-0-0-0-1",
    teclado: "B2 + G3 – B3 – D4 – F4",
    ukulele: "0-2-1-2",
  },
  "G7/D": {
    notas: "Ré (baixo) – Sol – Si – Fá",
    violao: "X-X-0-0-0-1",
    teclado: "D3 + G3 – B3 – D4 – F4",
    ukulele: "0-2-1-2",
  },
  "G7/F": {
    notas: "Fá (baixo) – Sol – Si – Ré",
    violao: "1-X-0-0-0-1",
    teclado: "F3 + G3 – B3 – D4 – F4",
    ukulele: "0-2-1-2",
  },
  "A7/C#": {
    notas: "Dó# (baixo) – Lá – Mi – Sol",
    violao: "X-4-2-0-2-0",
    teclado: "C#3 + A3 – C#4 – E4 – G4",
    ukulele: "0-1-0-0",
  },
  "A7/E": {
    notas: "Mi (baixo) – Lá – Dó# – Sol",
    violao: "0-0-2-0-2-0",
    teclado: "E3 + A3 – C#4 – E4 – G4",
    ukulele: "0-1-0-0",
  },
  "A7/G": {
    notas: "Sol (baixo) – Lá – Dó# – Mi",
    violao: "3-0-2-0-2-0",
    teclado: "G3 + A3 – C#4 – E4 – G4",
    ukulele: "0-1-0-0",
  },
  "B7/D#": {
    notas: "Ré# (baixo) – Si – Fá# – Lá",
    violao: "X-X-1-2-0-2",
    teclado: "D#3 + B3 – D#4 – F#4 – A4",
    ukulele: "2-3-2-2",
  },
  "B7/F#": {
    notas: "Fá# (baixo) – Si – Ré# – Lá",
    violao: "2-2-1-2-0-2",
    teclado: "F#2 + B3 – D#4 – F#4 – A4",
    ukulele: "2-3-2-2",
  },
  // ===== NOVOS ACORDES INÉDITOS — BLOCO E (40 acordes) =====

  // Maiores com sétima maior e baixo invertido (7M/baixo)
  "C7M/E": {
    notas: "Mi (baixo) – Dó – Sol – Si",
    violao: "0-3-2-0-0-0",
    teclado: "E3 + C4 – E4 – G4 – B4",
    ukulele: "0-0-0-2",
  },
  "C7M/G": {
    notas: "Sol (baixo) – Dó – Mi – Si",
    violao: "3-3-2-0-0-0",
    teclado: "G3 + C4 – E4 – G4 – B4",
    ukulele: "0-0-0-2",
  },
  "C7M/B": {
    notas: "Si (baixo) – Dó – Mi – Sol",
    violao: "X-2-2-0-0-0",
    teclado: "B2 + C4 – E4 – G4 – B4",
    ukulele: "0-0-0-2",
  },
  "D7M/F#": {
    notas: "Fá# (baixo) – Ré – Lá – Dó#",
    violao: "2-X-0-2-2-2",
    teclado: "F#3 + D4 – F#4 – A4 – C#5",
    ukulele: "2-2-2-4",
  },
  "D7M/A": {
    notas: "Lá (baixo) – Ré – Fá# – Dó#",
    violao: "X-0-0-2-2-2",
    teclado: "A2 + D4 – F#4 – A4 – C#5",
    ukulele: "2-2-2-4",
  },
  "E7M/G#": {
    notas: "Sol# (baixo) – Mi – Si – Ré#",
    violao: "4-X-2-4-4-X",
    teclado: "G#3 + E4 – G#4 – B4 – D#5",
    ukulele: "1-3-0-2",
  },
  "E7M/B": {
    notas: "Si (baixo) – Mi – Sol# – Ré#",
    violao: "X-2-1-1-0-0",
    teclado: "B2 + E3 – G#3 – B3 – D#4",
    ukulele: "1-3-0-2",
  },
  "F7M/A": {
    notas: "Lá (baixo) – Fá – Dó – Mi",
    violao: "X-0-2-2-1-0",
    teclado: "A2 + F3 – A3 – C4 – E4",
    ukulele: "2-4-1-0",
  },
  "F7M/C": {
    notas: "Dó (baixo) – Fá – Lá – Mi",
    violao: "X-3-2-2-1-0",
    teclado: "C3 + F3 – A3 – C4 – E4",
    ukulele: "2-4-1-0",
  },
  "F7M/E": {
    notas: "Mi (baixo) – Fá – Lá – Dó",
    violao: "0-X-2-2-1-0",
    teclado: "E3 + F3 – A3 – C4 – E4",
    ukulele: "2-4-1-0",
  },
  "G7M/B": {
    notas: "Si (baixo) – Sol – Ré – Fá#",
    violao: "X-2-0-0-0-2",
    teclado: "B2 + G3 – B3 – D4 – F#4",
    ukulele: "0-2-2-2",
  },
  "G7M/D": {
    notas: "Ré (baixo) – Sol – Si – Fá#",
    violao: "X-X-0-0-0-2",
    teclado: "D3 + G3 – B3 – D4 – F#4",
    ukulele: "0-2-2-2",
  },
  "G7M/F#": {
    notas: "Fá# (baixo) – Sol – Si – Ré",
    violao: "2-X-0-0-0-2",
    teclado: "F#3 + G3 – B3 – D4 – F#4",
    ukulele: "0-2-2-2",
  },
  "A7M/C#": {
    notas: "Dó# (baixo) – Lá – Mi – Sol#",
    violao: "X-4-2-1-2-0",
    teclado: "C#3 + A3 – C#4 – E4 – G#4",
    ukulele: "1-1-0-0",
  },
  "A7M/E": {
    notas: "Mi (baixo) – Lá – Dó# – Sol#",
    violao: "0-0-2-1-2-0",
    teclado: "E3 + A3 – C#4 – E4 – G#4",
    ukulele: "1-1-0-0",
  },
  "B7M/D#": {
    notas: "Ré# (baixo) – Si – Fá# – Lá#",
    violao: "X-6-4-3-4-2",
    teclado: "D#3 + B3 – D#4 – F#4 – A#4",
    ukulele: "3-3-2-2",
  },
  "Bb7M/D": {
    notas: "Ré (baixo) – Sib – Fá – Lá",
    violao: "X-5-3-2-3-1",
    teclado: "D3 + Bb3 – D4 – F4 – A4",
    ukulele: "3-2-1-0",
  },
  "Eb7M/G": {
    notas: "Sol (baixo) – Mib – Sib – Ré",
    violao: "3-X-1-3-3-3",
    teclado: "G3 + Eb4 – G4 – Bb4 – D5",
    ukulele: "3-3-3-5",
  },

  // Menores com sétima e baixo invertido (m7/baixo)
  "Cm7/Eb": {
    notas: "Mib (baixo) – Dó – Sol – Sib",
    violao: "X-6-5-3-4-3",
    teclado: "Eb3 + C4 – Eb4 – G4 – Bb4",
    ukulele: "3-3-3-3",
  },
  "Cm7/G": {
    notas: "Sol (baixo) – Dó – Mib – Sib",
    violao: "3-3-5-3-4-3",
    teclado: "G3 + C4 – Eb4 – G4 – Bb4",
    ukulele: "3-3-3-3",
  },
  "Cm7/Bb": {
    notas: "Sib (baixo) – Dó – Mib – Sol",
    violao: "X-1-1-3-1-3",
    teclado: "Bb2 + C4 – Eb4 – G4 – Bb4",
    ukulele: "3-3-3-3",
  },
  "C#m7/E": {
    notas: "Mi (baixo) – Dó# – Sol# – Si",
    violao: "0-4-6-4-5-4",
    teclado: "E3 + C#4 – E4 – G#4 – B4",
    ukulele: "4-4-4-4",
  },
  "C#m7/B": {
    notas: "Si (baixo) – Dó# – Mi – Sol#",
    violao: "X-2-2-4-2-4",
    teclado: "B2 + C#4 – E4 – G#4 – B4",
    ukulele: "4-4-4-4",
  },
  "Dm7/F": {
    notas: "Fá (baixo) – Ré – Lá – Dó",
    violao: "1-X-0-2-1-1",
    teclado: "F3 + D4 – F4 – A4 – C5",
    ukulele: "2-2-1-3",
  },
  "Dm7/A": {
    notas: "Lá (baixo) – Ré – Fá – Dó",
    violao: "X-0-0-2-1-1",
    teclado: "A2 + D4 – F4 – A4 – C5",
    ukulele: "2-2-1-3",
  },
  "Dm7/C": {
    notas: "Dó (baixo) – Ré – Fá – Lá",
    violao: "X-3-0-2-1-1",
    teclado: "C3 + D4 – F4 – A4 – C5",
    ukulele: "2-2-1-3",
  },
  "Em7/G": {
    notas: "Sol (baixo) – Mi – Si – Ré",
    violao: "3-2-2-0-3-0",
    teclado: "G3 + E4 – G4 – B4 – D5",
    ukulele: "0-2-0-2",
  },
  "Em7/B": {
    notas: "Si (baixo) – Mi – Sol – Ré",
    violao: "X-2-2-0-3-0",
    teclado: "B2 + E3 – G3 – B3 – D4",
    ukulele: "0-2-0-2",
  },
  "Em7/D": {
    notas: "Ré (baixo) – Mi – Sol – Si",
    violao: "X-X-0-0-3-0",
    teclado: "D3 + E3 – G3 – B3 – D4",
    ukulele: "0-2-0-2",
  },
  "Fm7/Ab": {
    notas: "Láb (baixo) – Fá – Dó – Mib",
    violao: "4-X-3-1-1-1",
    teclado: "Ab2 + F3 – Ab3 – C4 – Eb4",
    ukulele: "1-3-1-3",
  },
  "Fm7/C": {
    notas: "Dó (baixo) – Fá – Láb – Mib",
    violao: "X-3-1-1-1-1",
    teclado: "C3 + F3 – Ab3 – C4 – Eb4",
    ukulele: "1-3-1-3",
  },
  "Fm7/Eb": {
    notas: "Mib (baixo) – Fá – Láb – Dó",
    violao: "X-X-1-1-1-1",
    teclado: "Eb3 + F3 – Ab3 – C4 – Eb4",
    ukulele: "1-3-1-3",
  },
  "F#m7/A": {
    notas: "Lá (baixo) – Fá# – Dó# – Mi",
    violao: "X-0-2-2-2-2",
    teclado: "A2 + F#3 – A3 – C#4 – E4",
    ukulele: "2-4-2-4",
  },
  "F#m7/E": {
    notas: "Mi (baixo) – Fá# – Lá – Dó#",
    violao: "0-X-2-2-2-2",
    teclado: "E3 + F#3 – A3 – C#4 – E4",
    ukulele: "2-4-2-4",
  },
  "Gm7/Bb": {
    notas: "Sib (baixo) – Sol – Ré – Fá",
    violao: "X-1-0-0-3-3",
    teclado: "Bb2 + G3 – Bb3 – D4 – F4",
    ukulele: "0-2-1-1",
  },
  "Gm7/D": {
    notas: "Ré (baixo) – Sol – Sib – Fá",
    violao: "X-X-0-3-3-3",
    teclado: "D3 + G3 – Bb3 – D4 – F4",
    ukulele: "0-2-1-1",
  },
  "Gm7/F": {
    notas: "Fá (baixo) – Sol – Sib – Ré",
    violao: "1-X-0-3-3-3",
    teclado: "F3 + G3 – Bb3 – D4 – F4",
    ukulele: "0-2-1-1",
  },
  "Am7/C": {
    notas: "Dó (baixo) – Lá – Mi – Sol",
    violao: "X-3-2-0-1-0",
    teclado: "C3 + A3 – C4 – E4 – G4",
    ukulele: "0-0-0-0",
  },
  "Am7/E": {
    notas: "Mi (baixo) – Lá – Dó – Sol",
    violao: "0-0-2-0-1-0",
    teclado: "E3 + A3 – C4 – E4 – G4",
    ukulele: "0-0-0-0",
  },
  "Bm7/F#": {
    notas: "Fá# (baixo) – Si – Ré – Lá",
    violao: "2-2-4-2-3-2",
    teclado: "F#2 + B3 – D4 – F#4 – A4",
    ukulele: "2-2-2-2",
  },
  // ===== NOVOS ACORDES INÉDITOS — BLOCO F (40 acordes) =====

  // Enarmônicos e extensões em Ré bemol (Db)
  Db: {
    notas: "Réb – Fá – Láb",
    violao: "X-4-6-6-6-4",
    teclado: "Db4 – F4 – Ab4",
    ukulele: "1-1-1-4",
  },
  Db4: {
    notas: "Réb – Solb – Láb",
    violao: "X-4-6-6-7-4",
    teclado: "Db4 – Gb4 – Ab4",
    ukulele: "1-1-2-4",
  },
  Db6: {
    notas: "Réb – Fá – Láb – Sib",
    violao: "X-4-3-3-2-X",
    teclado: "Db4 – F4 – Ab4 – Bb4",
    ukulele: "1-1-1-1",
  },
  Db7: {
    notas: "Réb – Fá – Láb – Dób",
    violao: "X-4-6-4-6-4",
    teclado: "Db4 – F4 – Ab4 – B4",
    ukulele: "1-1-1-2",
  },
  "Db7/4": {
    notas: "Réb – Solb – Láb – Dób",
    violao: "X-4-6-4-7-4",
    teclado: "Db4 – Gb4 – Ab4 – B4",
    ukulele: "1-1-2-2",
  },
  Db9: {
    notas: "Réb – Fá – Láb – Mib",
    violao: "X-4-3-1-4-1",
    teclado: "Db4 – Eb4 – F4 – Ab4",
    ukulele: "1-3-1-4",
  },
  "Db7(9)": {
    notas: "Réb – Fá – Láb – Dób – Mib",
    violao: "X-4-3-4-4-X",
    teclado: "Db4 – Eb4 – F4 – Ab4 – B4",
    ukulele: "1-3-1-2",
  },
  "Db7M(9)": {
    notas: "Réb – Fá – Láb – Dó – Mib",
    violao: "X-4-3-5-4-X",
    teclado: "Db4 – Eb4 – F4 – Ab4 – C5",
    ukulele: "1-3-1-3",
  },
  Dbadd9: {
    notas: "Réb – Fá – Láb – Mib",
    violao: "X-4-3-1-4-4",
    teclado: "Db4 – Eb4 – F4 – Ab4",
    ukulele: "1-3-1-4",
  },
  Dbm: {
    notas: "Réb – Fáb – Láb",
    violao: "X-4-6-6-5-4",
    teclado: "Db4 – E4 – Ab4",
    ukulele: "1-4-4-4",
  },
  Dbm6: {
    notas: "Réb – Fáb – Láb – Sib",
    violao: "X-4-2-3-2-X",
    teclado: "Db4 – E4 – Ab4 – Bb4",
    ukulele: "3-4-4-4",
  },
  Dbm9: {
    notas: "Réb – Fáb – Láb – Dób – Mib",
    violao: "X-4-2-4-4-X",
    teclado: "Db4 – Eb4 – E4 – Ab4 – B4",
    ukulele: "1-4-4-2",
  },
  Dbdim: {
    notas: "Réb – Fáb – Sol – Sib",
    violao: "X-4-5-3-5-X",
    teclado: "Db4 – E4 – G4 – Bb4",
    ukulele: "0-1-0-1",
  },
  "Db/F": {
    notas: "Fá (baixo) – Réb – Láb",
    violao: "1-4-3-1-2-1",
    teclado: "F3 + Db4 – F4 – Ab4",
    ukulele: "1-1-1-4",
  },

  // Enarmônicos e extensões em Sol bemol (Gb)
  Gb: {
    notas: "Solb – Sib – Réb",
    violao: "2-4-4-3-2-2",
    teclado: "Gb3 – Bb3 – Db4",
    ukulele: "3-1-2-1",
  },
  Gb4: {
    notas: "Solb – Dób – Réb",
    violao: "2-4-4-4-2-2",
    teclado: "Gb3 – B3 – Db4",
    ukulele: "4-1-2-1",
  },
  Gb6: {
    notas: "Solb – Sib – Réb – Mib",
    violao: "2-4-4-3-4-2",
    teclado: "Gb3 – Bb3 – Db4 – Eb4",
    ukulele: "3-3-2-4",
  },
  Gb7: {
    notas: "Solb – Sib – Réb – Fáb",
    violao: "2-4-2-3-2-2",
    teclado: "Gb3 – Bb3 – Db4 – E4",
    ukulele: "3-4-2-4",
  },
  "Gb7/4": {
    notas: "Solb – Dób – Réb – Fáb",
    violao: "2-4-2-4-2-2",
    teclado: "Gb3 – B3 – Db4 – E4",
    ukulele: "4-4-2-4",
  },
  Gb7M: {
    notas: "Solb – Sib – Réb – Fá",
    violao: "2-X-3-3-2-X",
    teclado: "Gb3 – Bb3 – Db4 – F4",
    ukulele: "3-5-2-4",
  },
  "Gb7(9)": {
    notas: "Solb – Sib – Réb – Fáb – Láb",
    violao: "2-1-2-1-2-2",
    teclado: "Gb3 – Ab3 – Bb3 – Db4 – E4",
    ukulele: "1-4-2-4",
  },
  Gbm: {
    notas: "Solb – Sibb – Réb",
    violao: "2-4-4-2-2-2",
    teclado: "Gb3 – A3 – Db4",
    ukulele: "2-1-2-0",
  },
  Gbm7: {
    notas: "Solb – Sibb – Réb – Fáb",
    violao: "2-X-2-2-2-X",
    teclado: "Gb3 – A3 – Db4 – E4",
    ukulele: "2-4-2-4",
  },
  Gbdim: {
    notas: "Solb – Sibb – Dó – Mib",
    violao: "2-X-1-2-1-X",
    teclado: "Gb3 – A3 – C4 – Eb4",
    ukulele: "2-3-2-3",
  },
  "Gb/Bb": {
    notas: "Sib (baixo) – Solb – Réb",
    violao: "X-1-4-3-2-X",
    teclado: "Bb2 + Gb3 – Bb3 – Db4",
    ukulele: "3-1-2-1",
  },

  // Complementos em Mi bemol (Eb), Lá bemol (Ab) e Si bemol (Bb)
  Eb4: {
    notas: "Mib – Láb – Sib",
    violao: "X-6-8-8-9-6",
    teclado: "Eb4 – Ab4 – Bb4",
    ukulele: "1-3-4-1",
  },
  Eb7: {
    notas: "Mib – Sol – Sib – Réb",
    violao: "X-6-8-6-8-6",
    teclado: "Eb4 – G4 – Bb4 – Db5",
    ukulele: "3-3-3-4",
  },
  "Eb7/4": {
    notas: "Mib – Láb – Sib – Réb",
    violao: "X-6-8-6-9-6",
    teclado: "Eb4 – Ab4 – Bb4 – Db5",
    ukulele: "1-3-2-1",
  },
  Ebadd9: {
    notas: "Mib – Sol – Sib – Fá",
    violao: "X-6-5-3-6-3",
    teclado: "Eb4 – F4 – G4 – Bb4",
    ukulele: "0-3-1-1",
  },
  Ebm: {
    notas: "Mib – Solb – Sib",
    violao: "X-6-8-8-7-6",
    teclado: "Eb4 – Gb4 – Bb4",
    ukulele: "3-3-2-1",
  },
  Ebm7: {
    notas: "Mib – Solb – Sib – Réb",
    violao: "X-6-8-6-7-6",
    teclado: "Eb4 – Gb4 – Bb4 – Db5",
    ukulele: "3-3-2-4",
  },
  Ebm9: {
    notas: "Mib – Solb – Sib – Réb – Fá",
    violao: "X-6-4-6-6-X",
    teclado: "Eb4 – F4 – Gb4 – Bb4 – Db5",
    ukulele: "3-3-1-4",
  },
  Ab4: {
    notas: "Láb – Réb – Mib",
    violao: "4-6-6-6-4-4",
    teclado: "Ab3 – Db4 – Eb4",
    ukulele: "1-3-4-4",
  },
  Ab7: {
    notas: "Láb – Dó – Mib – Solb",
    violao: "4-6-4-5-4-4",
    teclado: "Ab3 – C4 – Eb4 – Gb4",
    ukulele: "1-3-2-3",
  },
  "Ab7/4": {
    notas: "Láb – Réb – Mib – Solb",
    violao: "4-6-4-6-4-4",
    teclado: "Ab3 – Db4 – Eb4 – Gb4",
    ukulele: "1-3-2-4",
  },
  Ab9: {
    notas: "Láb – Dó – Mib – Sib",
    violao: "4-3-1-3-1-X",
    teclado: "Ab3 – Bb3 – C4 – Eb4",
    ukulele: "1-3-4-1",
  },
  Abm7: {
    notas: "Láb – Dób – Mib – Solb",
    violao: "4-6-4-4-4-4",
    teclado: "Ab3 – B3 – Eb4 – Gb4",
    ukulele: "1-3-2-2",
  },
  Bb4: {
    notas: "Sib – Mib – Fá",
    violao: "X-1-3-3-4-1",
    teclado: "Bb3 – Eb4 – F4",
    ukulele: "3-3-1-1",
  },
  Bbm: {
    notas: "Sib – Réb – Fá",
    violao: "X-1-3-3-2-1",
    teclado: "Bb3 – Db4 – F4",
    ukulele: "3-1-1-1",
  },
  Bbm7: {
    notas: "Sib – Réb – Fá – Láb",
    violao: "X-1-3-1-2-1",
    teclado: "Bb3 – Db4 – F4 – Ab4",
    ukulele: "1-1-1-1",
  },
  // ===== NOVOS ACORDES INÉDITOS — BLOCO G (40 acordes) =====

  // Extensões e enarmônicos em Dó# (C#) e Ré# (D#)
  "C#": {
    notas: "Dó# – Fá – Sol#",
    violao: "X-4-6-6-6-4",
    teclado: "C#4 – F4 – G#4",
    ukulele: "1-1-1-4",
  },
  "C#4": {
    notas: "Dó# – Fá# – Sol#",
    violao: "X-4-6-6-7-4",
    teclado: "C#4 – F#4 – G#4",
    ukulele: "1-1-2-4",
  },
  "C#6": {
    notas: "Dó# – Fá – Sol# – Lá#",
    violao: "X-4-3-3-2-X",
    teclado: "C#4 – F4 – G#4 – A#4",
    ukulele: "1-1-1-1",
  },
  "C#7": {
    notas: "Dó# – Fá – Sol# – Si",
    violao: "X-4-6-4-6-4",
    teclado: "C#4 – F4 – G#4 – B4",
    ukulele: "1-1-1-2",
  },
  "C#7/4": {
    notas: "Dó# – Fá# – Sol# – Si",
    violao: "X-4-6-4-7-4",
    teclado: "C#4 – F#4 – G#4 – B4",
    ukulele: "1-1-2-2",
  },
  "C#7M": {
    notas: "Dó# – Fá – Sol# – Dó",
    violao: "X-4-6-5-6-4",
    teclado: "C#4 – F4 – G#4 – C5",
    ukulele: "1-1-1-3",
  },
  "C#7M(9)": {
    notas: "Dó# – Fá – Sol# – Dó – Ré#",
    violao: "X-4-3-5-4-X",
    teclado: "C#4 – D#4 – F4 – G#4 – C5",
    ukulele: "1-3-1-3",
  },
  "C#add9": {
    notas: "Dó# – Fá – Sol# – Ré#",
    violao: "X-4-3-1-4-4",
    teclado: "C#4 – D#4 – F4 – G#4",
    ukulele: "1-3-1-4",
  },
  "C#m6": {
    notas: "Dó# – Mi – Sol# – Lá#",
    violao: "X-4-2-3-2-X",
    teclado: "C#4 – E4 – G#4 – A#4",
    ukulele: "3-4-4-4",
  },
  "C#m9": {
    notas: "Dó# – Mi – Sol# – Si – Ré#",
    violao: "X-4-2-4-4-X",
    teclado: "C#4 – D#4 – E4 – G#4 – B4",
    ukulele: "1-4-4-2",
  },
  "C#/F": {
    notas: "Fá (baixo) – Dó# – Sol#",
    violao: "1-4-3-1-2-1",
    teclado: "F3 + C#4 – F4 – G#4",
    ukulele: "1-1-1-4",
  },
  "D#": {
    notas: "Ré# – Sol – Lá#",
    violao: "X-6-8-8-8-6",
    teclado: "D#4 – G4 – A#4",
    ukulele: "0-3-3-1",
  },
  "D#7": {
    notas: "Ré# – Sol – Lá# – Dó#",
    violao: "X-6-8-6-8-6",
    teclado: "D#4 – G4 – A#4 – C#5",
    ukulele: "3-3-3-4",
  },
  "D#7M": {
    notas: "Ré# – Sol – Lá# – Ré",
    violao: "X-6-8-7-8-6",
    teclado: "D#4 – G4 – A#4 – D5",
    ukulele: "3-3-3-5",
  },
  "D#dim": {
    notas: "Ré# – Fá# – Lá – Dó",
    violao: "X-X-1-2-1-2",
    teclado: "D#4 – F#4 – A4 – C5",
    ukulele: "2-3-2-3",
  },
  "D#m6": {
    notas: "Ré# – Fá# – Lá# – Dó",
    violao: "X-6-4-5-4-X",
    teclado: "D#4 – F#4 – A#4 – C5",
    ukulele: "3-3-2-3",
  },
  "D#m7(b5)": {
    notas: "Ré# – Fá# – Lá – Dó#",
    violao: "X-6-7-6-7-X",
    teclado: "D#4 – F#4 – A4 – C#5",
    ukulele: "2-3-2-4",
  },
  B4: {
    notas: "Si – Mi – Fá#",
    violao: "X-2-4-4-5-2",
    teclado: "B3 – E4 – F#4",
    ukulele: "4-4-2-2",
  },
  D4: {
    notas: "Ré – Sol – Lá",
    violao: "X-X-0-2-3-3",
    teclado: "D4 – G4 – A4",
    ukulele: "0-2-3-0",
  },
  Bb9: {
    notas: "Sib – Ré – Fá – Dó",
    violao: "X-1-3-3-1-1",
    teclado: "Bb3 – C4 – D4 – F4",
    ukulele: "3-2-3-1",
  },
  G2: {
    notas: "Sol – Lá – Ré",
    violao: "3-0-0-0-3-3",
    teclado: "G3 – A3 – D4",
    ukulele: "2-2-3-0",
  },
  Ddim: {
    notas: "Ré – Fá – Láb",
    violao: "X-X-0-1-3-1",
    teclado: "D4 – F4 – Ab4",
    ukulele: "1-2-1-2",
  },
  "Cm(b5)": {
    notas: "Dó – Mib – Solb",
    violao: "X-3-4-5-4-X",
    teclado: "C4 – Eb4 – Gb4",
    ukulele: "3-3-2-3",
  },
  "A#/G#": {
    notas: "Sol# (baixo) – Lá# – Ré – Fá",
    violao: "4-1-3-3-3-1",
    teclado: "G#2 + A#3 – D4 – F4",
    ukulele: "1-2-1-1",
  },
  "Bb7(#9)": {
    notas: "Sib – Ré – Fá – Láb – Dó#",
    violao: "X-1-0-1-2-X",
    teclado: "Bb3 – C#4 – D4 – F4 – Ab4",
    ukulele: "1-2-1-4",
  },
  "Eb/Bb": {
    notas: "Sib (baixo) – Mib – Sol",
    violao: "X-1-1-3-4-3",
    teclado: "Bb2 + Eb4 – G4 – Bb4",
    ukulele: "0-3-3-1",
  },
  "Bbm7/Ab": {
    notas: "Láb (baixo) – Sib – Réb – Fá",
    violao: "4-1-3-1-2-1",
    teclado: "Ab2 + Bb3 – Db4 – F4",
    ukulele: "1-1-1-1",
  },
  "Bm+/G": {
    notas: "Sol (baixo) – Si – Ré – Sol",
    violao: "3-2-4-4-3-2",
    teclado: "G3 + B3 – D4 – G4",
    ukulele: "0-2-2-2",
  },
  "Em/D": {
    notas: "Ré (baixo) – Mi – Sol – Si",
    violao: "X-X-0-0-0-0",
    teclado: "D3 + E3 – G3 – B3",
    ukulele: "0-2-0-2",
  },
  "D4(7)": {
    notas: "Ré – Sol – Lá – Dó",
    violao: "X-X-0-2-1-3",
    teclado: "D4 – G4 – A4 – C5",
    ukulele: "2-2-3-3",
  },
  "D7(9b)": {
    notas: "Ré – Fá# – Lá – Dó – Mib",
    violao: "X-5-4-5-4-X",
    teclado: "D4 – Eb4 – F#4 – A4 – C5",
    ukulele: "2-3-2-3",
  },
  "G7(9b)": {
    notas: "Sol – Si – Ré – Fá – Láb",
    violao: "3-X-3-4-3-4",
    teclado: "G3 – Ab3 – B3 – D4 – F4",
    ukulele: "1-2-1-2",
  },
  "Am/C": {
    notas: "Dó (baixo) – Lá – Mi",
    violao: "X-3-2-2-1-0",
    teclado: "C3 + A3 – C4 – E4",
    ukulele: "2-0-0-0",
  },
  "F(#5)": {
    notas: "Fá – Lá – Dó#",
    violao: "X-X-3-2-2-1",
    teclado: "F3 – A3 – C#4",
    ukulele: "2-1-1-0",
  },
  "C(b5)": {
    notas: "Dó – Mi – Solb",
    violao: "X-3-4-5-5-X",
    teclado: "C4 – E4 – Gb4",
    ukulele: "0-4-2-3",
  },
  "C9/Bb": {
    notas: "Sib (baixo) – Dó – Mi – Sol – Ré",
    violao: "X-1-2-0-3-0",
    teclado: "Bb2 + C4 – D4 – E4 – G4",
    ukulele: "0-2-0-1",
  },
  "C9/E": {
    notas: "Mi (baixo) – Dó – Sol – Ré",
    violao: "0-3-2-0-3-0",
    teclado: "E3 + C4 – D4 – E4 – G4",
    ukulele: "0-2-0-3",
  },
  "A#9/G": {
    notas: "Sol (baixo) – Lá# – Ré – Fá – Dó",
    violao: "3-1-3-3-1-1",
    teclado: "G3 + A#3 – C4 – D4 – F4",
    ukulele: "0-2-3-1",
  },
  "C5+/G#": {
    notas: "Sol# (baixo) – Dó – Mi",
    violao: "4-3-2-1-1-0",
    teclado: "G#3 + C4 – E4 – G#4",
    ukulele: "1-0-0-3",
  },
  "C6/A": {
    notas: "Lá (baixo) – Dó – Mi – Sol",
    violao: "X-0-2-0-1-0",
    teclado: "A2 + C4 – E4 – G4",
    ukulele: "0-0-0-0",
  },
  "A#9": {
    notas: "Lá# – Ré – Fá – Dó",
    violao: "X-1-3-3-1-1",
    teclado: "A#3 – C4 – D4 – F4",
    ukulele: "3-2-3-1",
  },
  "A#/Ab": {
    notas: "Láb (baixo) – Lá# – Ré – Fá",
    violao: "4-1-3-3-3-1",
    teclado: "Ab2 + A#3 – D4 – F4",
    ukulele: "1-2-1-1",
  },
  F9: {
    notas: "Fá – Lá – Dó – Sol",
    violao: "1-0-3-0-1-1",
    teclado: "F3 – G3 – A3 – C4",
    ukulele: "0-0-1-0",
  },
  C11: {
    notas: "Dó – Sol – Sib – Ré – Fá",
    violao: "X-3-3-3-3-3",
    teclado: "C4 – D4 – F4 – G4 – Bb4",
    ukulele: "0-0-1-1",
  },
  "Am7(11)": {
    notas: "Lá – Dó – Mi – Sol – Ré",
    violao: "X-0-0-0-1-0",
    teclado: "A3 – C4 – D4 – E4 – G4",
    ukulele: "0-2-0-0",
  },
  "Bb7M(5+)": {
    notas: "Sib – Ré – Fá# – Lá",
    violao: "X-1-0-2-3-2",
    teclado: "Bb3 – D4 – F#4 – A4",
    ukulele: "3-2-2-1",
  },
  "B/F#": {
    notas: "Fá# – Si – Ré#",
    violao: "2-2-4-4-4-2",
    teclado: "F#3 – B3 – D#4",
    ukulele: "4-3-2-2",
  },
  "D#m/Bb": {
    notas: "Sib – Ré# – Fá#",
    violao: "X-1-1-3-4-2",
    teclado: "Bb3 – D#4 – F#4",
    ukulele: "3-3-2-1",
  },
  "E/D": {
    notas: "Ré – Mi – Sol# – Si",
    violao: "X-X-0-4-5-4",
    teclado: "D3 – E3 – G#3 – B3",
    ukulele: "1-2-0-2",
  },
  "Db9/Eb": {
    notas: "Mib – Réb – Fá – Láb",
    violao: "X-X-1-0-2-1",
    teclado: "Eb3 – Db4 – F4 – Ab4",
    ukulele: "1-3-1-1",
  },
  "Abm6/B": {
    notas: "Si – Láb – Fá – Mib",
    violao: "X-2-1-1-0-1",
    teclado: "B2 – Eb3 – F3 – Ab3",
    ukulele: "1-3-1-2",
  },
  "Ab/Eb": {
    notas: "Mib – Láb – Dó",
    violao: "X-X-1-1-1-4",
    teclado: "Eb3 – Ab3 – C4",
    ukulele: "5-3-4-3",
  },
  "A9/F#": {
    notas: "Fá# – Lá – Dó# – Mi – Si",
    violao: "2-0-2-4-2-0",
    teclado: "F#3 – A3 – B3 – C#4 – E4",
    ukulele: "2-1-0-2",
  },
  "Em9/C": {
    notas: "Dó – Mi – Sol – Si – Fá#",
    violao: "X-3-2-0-3-2",
    teclado: "C3 – E3 – G3 – B3 – F#4",
    ukulele: "0-2-0-2",
  },
  "Bm(#5)": {
    notas: "Si – Ré – Sol",
    violao: "X-2-0-0-0-3",
    teclado: "B3 – D4 – G4",
    ukulele: "0-2-3-2",
  },
  "B/Gb": {
    notas: "Solb – Si – Ré#",
    violao: "2-2-4-4-4-2",
    teclado: "Gb3 – B3 – D#4",
    ukulele: "4-3-2-2",
  },
  E2: {
    notas: "Mi – Fá# – Si",
    violao: "0-2-4-4-0-0",
    teclado: "E3 – F#3 – B3",
    ukulele: "4-4-2-2",
  },
  "Gb/B": {
    notas: "Si – Solb – Sib – Réb",
    violao: "X-2-4-3-2-2",
    teclado: "B2 – Gb3 – Bb3 – Db4",
    ukulele: "3-1-2-1",
  },

  "F#/Ab": {
    notas: "Láb (baixo) – Fá# – Lá# – Dó#",
    violao: "4-X-4-3-2-2",
    teclado: "Ab2 + F#3 – A#3 – C#4",
    ukulele: "3-1-2-1",
  },
  "G#/C": {
    notas: "Dó (baixo) – Sol# – Ré#",
    violao: "X-3-1-1-1-4",
    teclado: "C3 + G#3 – C4 – D#4",
    ukulele: "5-3-4-3",
  },

  // Complementos em Fá# (F#), Sol# (G#) e Lá# (A#)
  "F#m": {
    notas: "Fá# – Lá – Dó#",
    violao: "2-4-4-2-2-2",
    teclado: "F#3 – A3 – C#4",
    ukulele: "2-1-2-0",
  },
  "F#6": {
    notas: "Fá# – Lá# – Dó# – Ré#",
    violao: "2-4-4-3-4-2",
    teclado: "F#3 – A#3 – C#4 – D#4",
    ukulele: "3-3-2-4",
  },
  "F#7M": {
    notas: "Fá# – Lá# – Dó# – Fá",
    violao: "2-X-3-3-2-X",
    teclado: "F#3 – A#3 – C#4 – F4",
    ukulele: "3-5-2-4",
  },
  "F#7M(9)": {
    notas: "Fá# – Lá# – Dó# – Fá – Sol#",
    violao: "2-1-3-1-2-X",
    teclado: "F#3 – G#3 – A#3 – C#4 – F4",
    ukulele: "1-3-2-4",
  },
  "F#add9": {
    notas: "Fá# – Lá# – Dó# – Sol#",
    violao: "2-4-6-3-2-2",
    teclado: "F#3 – G#3 – A#3 – C#4",
    ukulele: "1-1-2-1",
  },
  "G#": {
    notas: "Sol# – Dó – Ré#",
    violao: "4-6-6-5-4-4",
    teclado: "G#3 – C4 – D#4",
    ukulele: "5-3-4-3",
  },
  "G#4": {
    notas: "Sol# – Dó# – Ré#",
    violao: "4-6-6-6-4-4",
    teclado: "G#3 – C#4 – D#4",
    ukulele: "1-3-4-4",
  },
  "G#7": {
    notas: "Sol# – Dó – Ré# – Fá#",
    violao: "4-6-4-5-4-4",
    teclado: "G#3 – C4 – D#4 – F#4",
    ukulele: "1-3-2-3",
  },
  "G#7/4": {
    notas: "Sol# – Dó# – Ré# – Fá#",
    violao: "4-6-4-6-4-4",
    teclado: "G#3 – C#4 – D#4 – F#4",
    ukulele: "1-3-2-4",
  },
  "G#7M": {
    notas: "Sol# – Dó – Ré# – Sol",
    violao: "4-X-5-5-4-X",
    teclado: "G#3 – C4 – D#4 – G4",
    ukulele: "1-3-3-3",
  },
  "G#m6": {
    notas: "Sol# – Si – Ré# – Fá",
    violao: "4-X-3-4-4-X",
    teclado: "G#3 – B3 – D#4 – F4",
    ukulele: "1-3-1-2",
  },
  "G#m9": {
    notas: "Sol# – Si – Ré# – Fá# – Lá#",
    violao: "4-6-4-4-4-6",
    teclado: "G#3 – A#3 – B3 – D#4 – F#4",
    ukulele: "3-3-2-1",
  },
  "A#": {
    notas: "Lá# – Ré – Fá",
    violao: "X-1-3-3-3-1",
    teclado: "A#3 – D4 – F4",
    ukulele: "3-2-1-1",
  },
  "A#7": {
    notas: "Lá# – Ré – Fá – Sol#",
    violao: "X-1-3-1-3-1",
    teclado: "A#3 – D4 – F4 – G#4",
    ukulele: "1-2-1-1",
  },
  "A#7M": {
    notas: "Lá# – Ré – Fá – Lá",
    violao: "X-1-3-2-3-1",
    teclado: "A#3 – D4 – F4 – A4",
    ukulele: "3-2-1-0",
  },
  "A#m": {
    notas: "Lá# – Dó# – Fá",
    violao: "X-1-3-3-2-1",
    teclado: "A#3 – C#4 – F4",
    ukulele: "3-1-1-1",
  },
  "A#m7": {
    notas: "Lá# – Dó# – Fá – Sol#",
    violao: "X-1-3-1-2-1",
    teclado: "A#3 – C#4 – F4 – G#4",
    ukulele: "1-1-1-1",
  },
  "A#dim": {
    notas: "Lá# – Dó# – Mi – Sol",
    violao: "X-1-2-0-2-0",
    teclado: "A#3 – C#4 – E4 – G4",
    ukulele: "0-1-0-1",
  },

  // Acordes com nona e baixo invertido / suspensos com nona
  "Bb7/4": {
    notas: "Sib – Mib – Fá – Láb",
    violao: "X-1-3-1-4-1",
    teclado: "Bb3 – Eb4 – F4 – Ab4",
    ukulele: "1-3-1-1",
  },
  Bbm9: {
    notas: "Sib – Réb – Fá – Láb – Dó",
    violao: "X-1-3-5-2-1",
    teclado: "Bb3 – C4 – Db4 – F4 – Ab4",
    ukulele: "3-5-4-3",
  },
  Bbadd9: {
    notas: "Sib – Ré – Fá – Dó",
    violao: "X-1-0-3-1-1",
    teclado: "Bb3 – C4 – D4 – F4",
    ukulele: "3-2-1-3",
  },
  "C7/4": {
    notas: "Dó – Fá – Sol – Sib",
    violao: "X-3-3-3-1-1",
    teclado: "C4 – F4 – G4 – Bb4",
    ukulele: "3-0-1-1",
  },
  "G7/4": {
    notas: "Sol – Dó – Ré – Fá",
    violao: "3-3-0-0-1-1",
    teclado: "G3 – C4 – D4 – F4",
    ukulele: "0-2-1-3",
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

const PARES_ENARMONICOS = {
  "C#": "Db",
  Db: "C#",
  "D#": "Eb",
  Eb: "D#",
  "F#": "Gb",
  Gb: "F#",
  "G#": "Ab",
  Ab: "G#",
  "A#": "Bb",
  Bb: "A#",
};

function trocarEnarmonia(cifra) {
  return cifra.replace(
    /([A-G][#b])/g,
    (nota) => PARES_ENARMONICOS[nota] || nota,
  );
}

function normalizarCifra(cifra) {
  return String(cifra || "")
    .trim()
    .replace(/♯/g, "#")
    .replace(/♭/g, "b")
    .replace(/º/g, "°")
    .replace(/maj7/gi, "7M")
    .replace(/sus4/gi, "4")
    .replace(/7\(4\)/g, "7/4")
    .replace(/m7-5/gi, "m7(b5)")
    .replace(/ø/g, "m7(b5)")
    .replace(/°7?/g, "dim");
}

function buscarNoDicionario(nome) {
  const limpa = String(nome || "").trim();
  if (!limpa) return null;

  if (DICIONARIO_ACORDES[limpa]) return DICIONARIO_ACORDES[limpa];

  const norm = normalizarCifra(limpa);
  if (DICIONARIO_ACORDES[norm]) return DICIONARIO_ACORDES[norm];

  const alt = trocarEnarmonia(norm);
  if (DICIONARIO_ACORDES[alt]) return DICIONARIO_ACORDES[alt];

  const partes = norm.match(/^([A-G][#b]?)([^/]*)\/([A-G][#b]?)$/);
  if (partes) {
    const [, tonica, sufixo, baixo] = partes;
    const tonicaAlt = PARES_ENARMONICOS[tonica] || tonica;
    const baixoAlt = PARES_ENARMONICOS[baixo] || baixo;
    return (
      DICIONARIO_ACORDES[`${tonicaAlt}${sufixo}/${baixo}`] ||
      DICIONARIO_ACORDES[`${tonica}${sufixo}/${baixoAlt}`] ||
      null
    );
  }

  return null;
}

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

function gerarTextoTecladoPorCifra(nomeAcorde) {
  if (!nomeAcorde) return "";
  const mapa = {
    C: 0,
    "C#": 1,
    Db: 1,
    D: 2,
    "D#": 3,
    Eb: 3,
    E: 4,
    F: 5,
    "F#": 6,
    Gb: 6,
    G: 7,
    "G#": 8,
    Ab: 8,
    A: 9,
    "A#": 10,
    Bb: 10,
    B: 11,
  };
  const nomes = [
    "C",
    "C#",
    "D",
    "D#",
    "E",
    "F",
    "F#",
    "G",
    "G#",
    "A",
    "A#",
    "B",
  ];

  const [corpo, baixoStr] = nomeAcorde.trim().split("/");
  const match = corpo.match(/^([A-G][#b]?)(.*)$/);
  if (!match) return "";

  const tonica = mapa[match[1]];
  const suf = match[2];
  if (tonica === undefined) return "";

  let intervalos = Array.of(0, 4, 7);
  if (/^(dim|°)/.test(suf)) intervalos = Array.of(0, 3, 6);
  else if (/^m7\(b5\)|^ø/.test(suf)) intervalos = Array.of(0, 3, 6, 10);
  else if (/^m(?!aj)/.test(suf)) intervalos = Array.of(0, 3, 7);
  else if (/^sus4/.test(suf)) intervalos = Array.of(0, 5, 7);
  else if (/^sus2/.test(suf)) intervalos = Array.of(0, 2, 7);
  else if (/^aug|\+/.test(suf)) intervalos = Array.of(0, 4, 8);

  if (/7M|maj7/.test(suf)) intervalos.push(11);
  else if (/7/.test(suf) && !intervalos.includes(10)) intervalos.push(10);
  if (/9/.test(suf)) intervalos.push(14);

  const notas = intervalos.map((i) => nomes[(tonica + i) % 12]).join(" - ");
  const baixoMatch = baixoStr?.match(/^([A-G][#b]?)/);
  if (baixoMatch && mapa[baixoMatch[1]] !== undefined) {
    return `${nomes[mapa[baixoMatch[1]]]} / ${notas}`;
  }
  return notas;
}

function calcularIndicesPorCifra(nomeAcorde) {
  const baixo = new Set();
  const acorde = new Set();
  if (!nomeAcorde) return { baixo, acorde };

  const mapa = {
    C: 0,
    "C#": 1,
    Db: 1,
    D: 2,
    "D#": 3,
    Eb: 3,
    E: 4,
    F: 5,
    "F#": 6,
    Gb: 6,
    G: 7,
    "G#": 8,
    Ab: 8,
    A: 9,
    "A#": 10,
    Bb: 10,
    B: 11,
  };

  const [corpo, baixoStr] = nomeAcorde.trim().split("/");
  const match = corpo.match(/^([A-G][#b]?)(.*)$/);
  if (!match) return { baixo, acorde };

  const tonica = mapa[match[1]];
  const suf = match[2];
  if (tonica === undefined) return { baixo, acorde };

  let intervalos = Array.of(0, 4, 7);
  if (/^(dim|°)/.test(suf)) intervalos = Array.of(0, 3, 6);
  else if (/^m7\(b5\)|^ø/.test(suf)) intervalos = Array.of(0, 3, 6, 10);
  else if (/^m(?!aj)/.test(suf)) intervalos = Array.of(0, 3, 7);
  else if (/^sus4/.test(suf)) intervalos = Array.of(0, 5, 7);
  else if (/^sus2/.test(suf)) intervalos = Array.of(0, 2, 7);
  else if (/^aug|\+/.test(suf)) intervalos = Array.of(0, 4, 8);

  if (/7M|maj7/.test(suf)) intervalos.push(11);
  else if (/7/.test(suf) && !intervalos.includes(10)) intervalos.push(10);
  if (/b9/.test(suf)) intervalos.push(13);
  else if (/9/.test(suf)) intervalos.push(14);

  const baixoMatch = baixoStr?.match(/^([A-G][#b]?)/);
  const temBaixo = baixoMatch && mapa[baixoMatch[1]] !== undefined;
  const deslocamento = temBaixo ? 12 : 0;

  if (temBaixo) {
    baixo.add(mapa[baixoMatch[1]]);
  }

  intervalos.forEach((i) => {
    const idx = (tonica + i + deslocamento) % 24;
    acorde.add(idx);
  });

  return { baixo, acorde };
}

function gerarSvgTeclado(textoTeclado, nomeAcorde = "") {
  let baixo = new Set();
  let acorde = new Set();

  if (textoTeclado) {
    try {
      const res = extrairIndicesTeclado(textoTeclado);
      if (res?.baixo) baixo = res.baixo;
      if (res?.acorde) acorde = res.acorde;
    } catch (e) {}
  }

  if (baixo.size === 0 && acorde.size === 0) {
    const calc = calcularIndicesPorCifra(nomeAcorde);
    baixo = calc.baixo;
    acorde = calc.acorde;
  }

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
    <svg class="svg-teclado" viewBox="0 0 ${larguraTotal} ${alturaBranca}" role="img" aria-label="Teclado para ${nomeAcorde || textoTeclado}">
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
  const ehViolao = totalCordas === 6;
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
  const margemEsq = casaInicial > 1 ? (ehViolao ? 34 : 26) : 16;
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
    const tamanhoCasa = ehViolao ? 14 : 10;
    const pesoCasa = ehViolao ? 700 : 600;
    const corCasa = ehViolao ? "#facc15" : "#cbd5e1";
    marcacoesHtml += `<text x="${margemEsq - 6}" y="${margemTopo + espacoTraste * 0.5}" text-anchor="end" dominant-baseline="central" fill="${corCasa}" font-size="${tamanhoCasa}" font-weight="${pesoCasa}">${casaInicial}ª</text>`;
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

  const nomeInst = ehViolao ? "violão" : "ukulele";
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
        .acordes-musica { margin: 1.5rem 0; padding: 1rem; border-radius: 12px; background: #141821; color: #f1f5f9; }
    .acordes-musica h2 { margin: 0 0 0.65rem; font-size: 1.15rem; color: #f8fafc !important; }
    .abas-instrumento { display: flex; gap: 0.5rem; margin-bottom: 0.85rem; flex-wrap: wrap; }
    .aba-inst { padding: 0.4rem 0.85rem; border: 1px solid #334155; border-radius: 8px; background: transparent; color: #cbd5e1; cursor: pointer; font-weight: 600; font-size: 0.85rem; }
    .aba-inst.ativa { background: #2563eb; border-color: #2563eb; color: #ffffff; }
    .grade-acordes { display: flex; flex-wrap: nowrap; gap: 6px; overflow-x: auto; padding: 4px 0 8px; scroll-snap-type: x mandatory; -webkit-overflow-scrolling: touch; }
    .card-acorde { flex: 0 0 84px; min-width: 0; padding: 6px 4px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; display: flex; flex-direction: column; align-items: center; text-align: center; scroll-snap-align: start; }
    .card-acorde:has(.svg-teclado) { flex: 0 0 124px; padding: 6px; }
    .card-acorde h3 { margin: 0 0 4px; font-size: 0.85rem; line-height: 1.1; color: #93c5fd !important; }
    .card-acorde p { display: none; }
    .card-acorde p.sem-diagrama { display: block; font-size: 0.7rem; line-height: 1.25; color: #cbd5e1; margin-top: 2px; }
    .svg-braco { width: 68px; max-width: 68px; height: auto; margin: 0 auto; padding-top: 0; display: block; }
    .svg-teclado { width: 100%; height: auto; margin: 0 auto; padding-top: 0; display: block; border-radius: 4px; }
    .acordes-musica:has(.aba-inst.ativa[data-inst="ukulele"]) .card-acorde { flex: 0 0 68px; padding: 5px 3px; }
    .acordes-musica:has(.aba-inst.ativa[data-inst="ukulele"]) .svg-braco { width: 50px; max-width: 50px; }
    @media (min-width: 768px) {
      .grade-acordes { flex-wrap: wrap; overflow-x: visible; }
    }
`;
  document.head.appendChild(style);
}

function detectarAcordesNaTela() {
  const encontrados = new Array();

  const area =
    document.querySelector("pre, .cifra, #cifra, .conteudo-cifra") ||
    document.querySelector("main") ||
    document.body;

  const regexCifra =
    /^[A-G][#b♯♭]?(?:m|maj|dim|aug|sus|add|M|°|º|ø|\+|-|\d|\([#b♯♭\d+\-/]+\))*(?:\/(?:[A-G][#b♯♭]?|\d+))?$/;

  area.querySelectorAll("b, span").forEach((el) => {
    const nome = el.textContent.trim();
    if (!nome) return;

    const ehCifra = regexCifra.test(nome);

    if ((buscarNoDicionario(nome) || ehCifra) && !encontrados.includes(nome)) {
      encontrados.push(nome);
    }
  });

  if (encontrados.length <= 3) {
    const texto = area.innerText || "";
    Object.keys(DICIONARIO_ACORDES)
      .sort((a, b) => b.length - a.length)
      .forEach((acorde) => {
        const escapado = acorde.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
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
      const a = buscarNoDicionario(nome) || {};
      const notasTexto = a.notas || a.formacao || "";
      const valorInst = a[instrumentoSelecionado];
      let diagrama = "";

      try {
        if (instrumentoSelecionado === "teclado") {
          diagrama = gerarSvgTeclado(valorInst || notasTexto, nome);
        } else if (instrumentoSelecionado === "violao" && valorInst) {
          diagrama = gerarSvgBraco(valorInst, 6);
        } else if (instrumentoSelecionado === "ukulele" && valorInst) {
          diagrama = gerarSvgBraco(valorInst, 4);
        }
      } catch (e) {
        diagrama = "";
      }

      const fallback = !diagrama
        ? `<p class="sem-diagrama">${valorInst || notasTexto || "Sem diagrama"}</p>`
        : "";

      return `
    <article class="card-acorde">
      <h3>${nome}</h3>
      ${notasTexto ? `<p><strong>Formação:</strong> ${notasTexto}</p>` : ""}
      ${valorInst ? `<p><strong>${rotulos[instrumentoSelecionado]}:</strong> ${valorInst}</p>` : ""}
      ${diagrama}
      ${fallback}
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
