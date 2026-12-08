export const SUBJECT_PRONOUNS = Object.freeze([
  'yo',
  'tú',
  'él / ella',
  'nosotros / nosotras',
  'vosotros / vosotras',
  'ellos / ellas',
]);

export const IMPERATIVE_PRONOUNS = Object.freeze([
  null,
  'tú',
  'usted',
  null,
  'vosotros / vosotras',
  'ustedes',
]);

export const REFLEXIVE_PRONOUNS = Object.freeze([
  'me',
  'te',
  'se',
  'nos',
  'os',
  'se',
]);

export const IR_PRESENTE = Object.freeze([
  'voy',
  'vas',
  'va',
  'vamos',
  'vais',
  'van',
]);

export const ESTAR_PRESENTE = Object.freeze([
  'estoy',
  'estás',
  'está',
  'estamos',
  'estáis',
  'están',
]);

export const HABER_PRESENTE = Object.freeze([
  'he',
  'has',
  'ha',
  'hemos',
  'habéis',
  'han',
]);

export const HABER_IMPERFECTO = Object.freeze([
  'había',
  'habías',
  'había',
  'habíamos',
  'habíais',
  'habían',
]);

export const VERB_TENSE_LABELS = Object.freeze({
  presente: 'Presens',
  futuro: 'Fremtid (ir a + infinitiv)',
  perfecto: 'Presens perfektum',
  gerundio: 'Gerundium (estar + -ando/-iendo)',
  indefinido: 'Preteritum (indefinido)',
  imperfecto: 'Imperfektum (imperfecto)',
  futuroSimple: 'Fremtid (futuro simple)',
  condicional: 'Kondisjonalis',
  imperativoAfirmativo: 'Imperativ (bekreftende)',
  imperativoNegativo: 'Imperativ (nektende)',
  subjuntivo: 'Presens konjunktiv (subjuntivo)',
  pluscuamperfecto: 'Pluskvamperfektum',
  imperfectoSubjuntivo: 'Imperfektum konjunktiv (imperfecto de subjuntivo)',
});

export function isImperativeTense(tense) {
  return tense === 'imperativoAfirmativo' || tense === 'imperativoNegativo';
}

export function attachGerundioPronoun(gerundio, pronoun) {
  if (typeof gerundio !== 'string' || !gerundio || typeof pronoun !== 'string' || !pronoun) {
    return `${gerundio || ''}${pronoun || ''}`;
  }
  if (gerundio.endsWith('ando')) return `${gerundio.slice(0, -4)}ándo${pronoun}`;
  if (gerundio.endsWith('iendo')) return `${gerundio.slice(0, -5)}iéndo${pronoun}`;
  if (gerundio.endsWith('yendo')) return `${gerundio.slice(0, -5)}yéndo${pronoun}`;
  return `${gerundio}${pronoun}`;
}

export function deriveImperfectoSubjuntivoSeVariant(raForm) {
  if (typeof raForm !== 'string') return null;
  const trimmed = raForm.trim();
  if (!trimmed) return null;
  const match = trimmed.match(/^(.*)ra(s|mos|is|n)?$/u);
  if (!match) return null;
  const [, prefix, suffix = ''] = match;
  return `${prefix}se${suffix}`;
}

function prependReflexiveForms(forms, reflexive) {
  if (!Array.isArray(forms)) return [];
  return forms.map((form, index) => {
    if (!form) return null;
    return reflexive ? `${REFLEXIVE_PRONOUNS[index]} ${form}` : form;
  });
}

function getBaseInfinitive(verb) {
  const infinitive = String(verb?.infinitive || '');
  return verb?.reflexive && infinitive.endsWith('se') ? infinitive.slice(0, -2) : infinitive;
}

export function getVerbConjugationForms(verb, tense) {
  if (!verb || typeof verb !== 'object') return [];
  const reflexive = Boolean(verb.reflexive);
  const baseInfinitive = getBaseInfinitive(verb);

  switch (tense) {
    case 'presente':
      return prependReflexiveForms(verb.presente, reflexive);
    case 'futuro':
      if (!verb.infinitive) return [];
      return IR_PRESENTE.map((irForm, index) => (
        reflexive ? `${REFLEXIVE_PRONOUNS[index]} ${irForm} a ${baseInfinitive}` : `${irForm} a ${verb.infinitive}`
      ));
    case 'perfecto':
      if (!verb.participio) return [];
      return HABER_PRESENTE.map((haberForm, index) => (
        reflexive ? `${REFLEXIVE_PRONOUNS[index]} ${haberForm} ${verb.participio}` : `${haberForm} ${verb.participio}`
      ));
    case 'gerundio':
      if (!verb.gerundio) return [];
      return ESTAR_PRESENTE.map((estarForm, index) => (
        reflexive ? `${REFLEXIVE_PRONOUNS[index]} ${estarForm} ${verb.gerundio}` : `${estarForm} ${verb.gerundio}`
      ));
    case 'indefinido':
      return prependReflexiveForms(verb.indefinido, reflexive);
    case 'imperfecto':
      return prependReflexiveForms(verb.imperfecto, reflexive);
    case 'futuroSimple':
      return prependReflexiveForms(verb.futuroSimple, reflexive);
    case 'condicional':
      return prependReflexiveForms(verb.condicional, reflexive);
    case 'subjuntivo':
      return prependReflexiveForms(verb.subjuntivo, reflexive);
    case 'imperfectoSubjuntivo':
      return prependReflexiveForms(verb.imperfectoSubjuntivo, reflexive);
    case 'pluscuamperfecto':
      if (!verb.participio) return [];
      return HABER_IMPERFECTO.map((haberForm, index) => (
        reflexive ? `${REFLEXIVE_PRONOUNS[index]} ${haberForm} ${verb.participio}` : `${haberForm} ${verb.participio}`
      ));
    case 'imperativoAfirmativo': {
      const map = verb.imperativoAfirmativo;
      if (!map || typeof map !== 'object') return [];
      return [null, map[1] || null, map[2] || null, null, map[4] || null, map[5] || null];
    }
    case 'imperativoNegativo': {
      const map = verb.imperativoNegativo;
      if (!map || typeof map !== 'object') return [];
      return [null, map[1] || null, map[2] || null, null, map[4] || null, map[5] || null];
    }
    default:
      return [];
  }
}

export function getVerbAcceptedForms(verb, tense, personIndex, { subjectPrefix = null } = {}) {
  if (!Number.isInteger(personIndex) || personIndex < 0 || personIndex > 5) return [];
  const forms = getVerbConjugationForms(verb, tense);
  const canonical = forms[personIndex];
  if (!canonical) return [];

  const alternatives = [canonical];
  if (verb?.reflexive) {
    const pronoun = REFLEXIVE_PRONOUNS[personIndex];
    const baseInfinitive = getBaseInfinitive(verb);
    if (tense === 'futuro' && baseInfinitive) {
      alternatives.push(`${IR_PRESENTE[personIndex]} a ${baseInfinitive}${pronoun}`);
    } else if (tense === 'gerundio' && verb.gerundio) {
      alternatives.push(`${ESTAR_PRESENTE[personIndex]} ${attachGerundioPronoun(verb.gerundio, pronoun)}`);
    }
  }

  if (tense === 'imperfectoSubjuntivo') {
    const seVariant = deriveImperfectoSubjuntivoSeVariant(canonical);
    if (seVariant && !alternatives.includes(seVariant)) {
      alternatives.push(seVariant);
    }
  }

  const unique = [...new Set(alternatives)];
  if (subjectPrefix && !isImperativeTense(tense)) {
    return unique.map((form) => `${subjectPrefix} ${form}`);
  }
  return unique;
}

export function getVerbPromptPronoun(verb, tense, personIndex) {
  if (isImperativeTense(tense)) {
    return IMPERATIVE_PRONOUNS[personIndex] || null;
  }
  const basePronoun = SUBJECT_PRONOUNS[personIndex];
  if (!basePronoun) return null;
  return verb?.reflexive ? `${basePronoun} (${REFLEXIVE_PRONOUNS[personIndex]})` : basePronoun;
}
