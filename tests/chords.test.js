// Run with `npm test` or `node --test` (Node 18+, no dependencies).
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {transposeChord} from '../modules/chords.js';

test('leaves symbols alone when not transposing', () => {
    assert.equal(transposeChord('A/C#', 0), 'A/C#');
    assert.equal(transposeChord('Bb', 12), 'Bb');
});

test('transposes plain roots and keeps the quality', () => {
    assert.equal(transposeChord('G', 2), 'A');
    assert.equal(transposeChord('Am7', 3), 'Cm7');
    assert.equal(transposeChord('Cadd9', 2), 'Dadd9');
    assert.equal(transposeChord('Bdim', 1), 'Cdim');
    assert.equal(transposeChord('Gsus4', 7), 'Dsus4');
    assert.equal(transposeChord('A13', 5), 'D13');
});

test('wraps around the octave in both directions', () => {
    assert.equal(transposeChord('B', 1), 'C');
    assert.equal(transposeChord('C', -1), 'B');
    assert.equal(transposeChord('E', 19), 'B');
});

test('transposes the bass note of slash chords', () => {
    assert.equal(transposeChord('A/C#', 2), 'B/D#');
    assert.equal(transposeChord('D/F#', 7), 'A/C#');
    assert.equal(transposeChord('F#m/A', 1), 'Gm/A#');
    assert.equal(transposeChord('Bm7/E', 2), 'C#m7/F#');
    assert.equal(transposeChord('E7/G#', 5), 'A7/C#');
});

test('transposes chords wrapped in parentheses', () => {
    assert.equal(transposeChord('(C)', 2), '(D)');
    assert.equal(transposeChord('(G7)', 5), '(C7)');
});

test('reads accidentals correctly, including E# and Cb', () => {
    assert.equal(transposeChord('C#m7', 1), 'Dm7');
    assert.equal(transposeChord('C#/E#', 1), 'D/F#');
    assert.equal(transposeChord('Cb', 1), 'C');
});

test('keeps flat spelling for chords written with flats', () => {
    assert.equal(transposeChord('Bb', 1), 'B');
    assert.equal(transposeChord('Bb', 2), 'C');
    assert.equal(transposeChord('Eb', 2), 'F');
    assert.equal(transposeChord('Ab', 1), 'A');
    assert.equal(transposeChord('Bb', 3), 'Db');
    assert.equal(transposeChord('Eb/G', 1), 'E/Ab');
    assert.equal(transposeChord('Bbmaj7', 1), 'Bmaj7');
    assert.equal(transposeChord('Bbsus4', 3), 'Dbsus4');
});

test('does not treat letters inside the quality as notes', () => {
    assert.equal(transposeChord('Edim', 1), 'Fdim');
    assert.equal(transposeChord('Gaug', 1), 'G#aug');
    assert.equal(transposeChord('E7sus', 2), 'F#7sus');
    assert.equal(transposeChord('Em6', 2), 'F#m6');
});

test('keeps markers and non-chords as written', () => {
    assert.equal(transposeChord('G*', 2), 'A*');
    assert.equal(transposeChord('N.C.', 2), 'N.C.');
    assert.equal(transposeChord('NC', 2), 'NC');
    assert.equal(transposeChord('', 2), '');
    assert.equal(transposeChord(undefined, 2), undefined);
});
