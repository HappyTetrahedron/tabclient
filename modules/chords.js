// Chord symbol transposition. Pure functions, no dependencies, so they can be
// tested with plain Node (see tests/chords.test.js).

const SHARP_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const FLAT_NAMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

const LETTER_INDEX = {C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11};

// A note name: letter plus optional accidental. It counts as a note only at the
// start of the symbol, after an opening bracket, or after a slash (bass note),
// so letters inside qualities such as "add9" or "dim" are never touched.
const NOTE_PATTERN = /(^|[(\[/])([A-G])(#|b)?/g;

function noteIndex(letter, accidental) {
    let index = LETTER_INDEX[letter];
    if (accidental === '#') index += 1;
    if (accidental === 'b') index -= 1;
    return (index + 12) % 12;
}

// Transposes every note name in a chord symbol (root and slash bass) by the
// given number of semitones. Anything that is not a note (quality, extensions,
// brackets, "*", "N.C.") is kept as written. A symbol written with flats is
// spelled with flats after transposing, otherwise with sharps.
export function transposeChord(symbol, semitones) {
    const shift = ((semitones % 12) + 12) % 12;
    if (!symbol || shift === 0) {
        return symbol;
    }
    const useFlats = /(^|[(\[/])[A-G]b/.test(symbol);
    const names = useFlats ? FLAT_NAMES : SHARP_NAMES;
    return symbol.replace(NOTE_PATTERN, (match, prefix, letter, accidental) =>
        prefix + names[(noteIndex(letter, accidental) + shift) % 12]);
}
