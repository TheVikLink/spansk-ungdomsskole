import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  attachGerundioPronoun,
  deriveImperfectoSubjuntivoSeVariant,
  getVerbAcceptedForms,
  getVerbConjugationForms,
  getVerbPromptPronoun,
  isImperativeTense,
} from '../src/domain/verb-conjugation.js';

const { verbs } = JSON.parse(readFileSync(new URL('../src/data/verbs.json', import.meta.url), 'utf8'));

test('attachGerundioPronoun adds written accent on -ando, -iendo, and -yendo', () => {
  assert.equal(attachGerundioPronoun('levantando', 'me'), 'levantándome');
  assert.equal(attachGerundioPronoun('poniendo', 'se'), 'poniéndose');
  assert.equal(attachGerundioPronoun('yendo', 'nos'), 'yéndonos');
});

test('deriveImperfectoSubjuntivoSeVariant converts -ra forms (including nosotros accent and reflexives) to -se', () => {
  assert.equal(deriveImperfectoSubjuntivoSeVariant('hablara'), 'hablase');
  assert.equal(deriveImperfectoSubjuntivoSeVariant('hablaras'), 'hablases');
  assert.equal(deriveImperfectoSubjuntivoSeVariant('habláramos'), 'hablásemos');
  assert.equal(deriveImperfectoSubjuntivoSeVariant('hablarais'), 'hablaseis');
  assert.equal(deriveImperfectoSubjuntivoSeVariant('hablaran'), 'hablasen');
  assert.equal(deriveImperfectoSubjuntivoSeVariant('fuera'), 'fuese');
  assert.equal(deriveImperfectoSubjuntivoSeVariant('tuviéramos'), 'tuviésemos');
  assert.equal(deriveImperfectoSubjuntivoSeVariant('me levantara'), 'me levantase');
  assert.equal(deriveImperfectoSubjuntivoSeVariant('nos levantáramos'), 'nos levantásemos');
  assert.equal(deriveImperfectoSubjuntivoSeVariant(''), null);
});

test('computes all finite, compound, reflexive, and imperative verb forms accurately', () => {
  const hablar = verbs.hablar;
  const levantarse = verbs.levantarse;

  assert.deepEqual(getVerbConjugationForms(hablar, 'futuro').slice(0, 2), ['voy a hablar', 'vas a hablar']);
  assert.deepEqual(getVerbConjugationForms(hablar, 'perfecto').slice(0, 2), ['he hablado', 'has hablado']);
  assert.deepEqual(getVerbConjugationForms(hablar, 'gerundio').slice(0, 2), ['estoy hablando', 'estás hablando']);
  assert.deepEqual(getVerbConjugationForms(hablar, 'pluscuamperfecto').slice(0, 2), ['había hablado', 'habías hablado']);
  assert.deepEqual(getVerbConjugationForms(hablar, 'imperativoAfirmativo'), [null, 'habla', 'hable', null, 'hablad', 'hablen']);
  assert.deepEqual(getVerbConjugationForms(hablar, 'imperativoNegativo'), [null, 'no hables', 'no hable', null, 'no habléis', 'no hablen']);

  assert.equal(getVerbConjugationForms(levantarse, 'presente')[0], 'me levanto');
  assert.equal(getVerbConjugationForms(levantarse, 'futuro')[0], 'me voy a levantar');
  assert.equal(getVerbConjugationForms(levantarse, 'gerundio')[0], 'me estoy levantando');
  assert.equal(getVerbConjugationForms(levantarse, 'pluscuamperfecto')[3], 'nos habíamos levantado');
  assert.equal(getVerbConjugationForms(levantarse, 'imperativoAfirmativo')[1], 'levántate');
  assert.equal(getVerbConjugationForms(levantarse, 'imperativoNegativo')[1], 'no te levantes');

  assert.deepEqual(getVerbAcceptedForms(levantarse, 'futuro', 0), ['me voy a levantar', 'voy a levantarme']);
  assert.deepEqual(getVerbAcceptedForms(levantarse, 'gerundio', 0), ['me estoy levantando', 'estoy levantándome']);
  assert.deepEqual(getVerbAcceptedForms(hablar, 'presente', 0, { subjectPrefix: 'yo' }), ['yo hablo']);
  assert.deepEqual(getVerbAcceptedForms(hablar, 'imperativoAfirmativo', 1, { subjectPrefix: 'tú' }), ['habla']);
});

test('getVerbAcceptedForms accepts both -ra and -se for imperfectoSubjuntivo', () => {
  const sampleVerb = {
    ...verbs.tener,
    imperfectoSubjuntivo: ['tuviera', 'tuvieras', 'tuviera', 'tuviéramos', 'tuvierais', 'tuvieran'],
  };
  const reflexiveVerb = {
    ...verbs.levantarse,
    imperfectoSubjuntivo: ['levantara', 'levantaras', 'levantara', 'levantáramos', 'levantarais', 'levantaran'],
  };

  assert.deepEqual(getVerbAcceptedForms(sampleVerb, 'imperfectoSubjuntivo', 0), ['tuviera', 'tuviese']);
  assert.deepEqual(getVerbAcceptedForms(sampleVerb, 'imperfectoSubjuntivo', 3), ['tuviéramos', 'tuviésemos']);
  assert.deepEqual(getVerbAcceptedForms(reflexiveVerb, 'imperfectoSubjuntivo', 0), ['me levantara', 'me levantase']);
  assert.deepEqual(getVerbAcceptedForms(reflexiveVerb, 'imperfectoSubjuntivo', 3), ['nos levantáramos', 'nos levantásemos']);
});

test('all 78 verbs in src/data/verbs.json generate complete forms for all 13 active tenses', () => {
  const finiteTenses = [
    'presente',
    'futuro',
    'perfecto',
    'gerundio',
    'indefinido',
    'imperfecto',
    'futuroSimple',
    'condicional',
    'subjuntivo',
    'imperfectoSubjuntivo',
    'pluscuamperfecto',
  ];
  const imperativeTenses = ['imperativoAfirmativo', 'imperativoNegativo'];
  assert.ok(Object.keys(verbs).length >= 75, `expected at least 75 verbs, got ${Object.keys(verbs).length}`);

  for (const [key, verb] of Object.entries(verbs)) {
    for (const tense of finiteTenses) {
      const forms = getVerbConjugationForms(verb, tense);
      assert.equal(forms.length, 6, `${key}:${tense} should have 6 forms`);
      for (let i = 0; i < 6; i += 1) {
        assert.ok(typeof forms[i] === 'string' && forms[i].trim(), `${key}:${tense}[${i}] missing form`);
        assert.ok(getVerbPromptPronoun(verb, tense, i), `${key}:${tense}[${i}] missing prompt pronoun`);
        if (tense === 'imperfectoSubjuntivo') {
          const accepted = getVerbAcceptedForms(verb, tense, i);
          assert.equal(accepted.length, 2, `${key}:imperfectoSubjuntivo[${i}] should accept both -ra and -se`);
          assert.notEqual(accepted[0], accepted[1]);
        }
      }
    }
    for (const tense of imperativeTenses) {
      assert.equal(isImperativeTense(tense), true);
      const forms = getVerbConjugationForms(verb, tense);
      assert.equal(forms[0], null, `${key}:${tense}[0] should be null`);
      assert.equal(forms[3], null, `${key}:${tense}[3] should be null`);
      for (const person of [1, 2, 4, 5]) {
        assert.ok(typeof forms[person] === 'string' && forms[person].trim(), `${key}:${tense}[${person}] missing form`);
        assert.ok(getVerbPromptPronoun(verb, tense, person), `${key}:${tense}[${person}] missing imperative pronoun`);
      }
    }
  }
});
