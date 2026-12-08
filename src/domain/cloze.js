const CLOZE_MARKER_SPLIT_RE = /(\[\[\d+\]\])/g;
const CLOZE_MARKER_EXACT_RE = /^\[\[(\d+)\]\]$/;

export function parseClozeSegments(clozeText) {
  const parts = String(clozeText || '').split(CLOZE_MARKER_SPLIT_RE);
  const segments = [];
  for (const part of parts) {
    if (!part) continue;
    const match = part.match(CLOZE_MARKER_EXACT_RE);
    if (match) {
      segments.push({ type: 'blank', number: Number(match[1]) });
    } else {
      segments.push({ type: 'text', value: part });
    }
  }
  return segments;
}

export function validateClozePassage(passage) {
  const errors = [];
  if (!passage || typeof passage !== 'object') {
    return { ok: false, errors: ['Passage must be an object'] };
  }
  if (typeof passage.id !== 'string' || !passage.id.trim()) errors.push('Missing passage id');
  if (typeof passage.title !== 'string' || !passage.title.trim()) errors.push('Missing passage title');
  if (typeof passage.clozeText !== 'string' || !passage.clozeText.trim()) errors.push('Missing clozeText');
  if (!Array.isArray(passage.blanks) || passage.blanks.length === 0) errors.push('Missing blanks array');

  const segments = parseClozeSegments(passage.clozeText);
  const blankNumbers = segments.filter((seg) => seg.type === 'blank').map((seg) => seg.number);

  if (Array.isArray(passage.blanks)) {
    if (blankNumbers.length !== passage.blanks.length) {
      errors.push(`Marker count (${blankNumbers.length}) does not match blanks count (${passage.blanks.length})`);
    }
    passage.blanks.forEach((blank, index) => {
      const expectedNum = index + 1;
      if (blank?.number !== expectedNum) errors.push(`Blank[${index}] number should be ${expectedNum}, got ${blank?.number}`);
      if (blankNumbers[index] !== expectedNum) errors.push(`Marker[${index}] should be [[${expectedNum}]], got [[${blankNumbers[index]}]]`);
      if (typeof blank?.answer !== 'string' || !blank.answer.trim()) errors.push(`Blank ${expectedNum} missing answer`);
      if (!Array.isArray(blank?.options) || blank.options.length < 2) {
        errors.push(`Blank ${expectedNum} must have at least 2 options`);
      } else {
        if (!blank.options.includes(blank.answer)) errors.push(`Blank ${expectedNum} answer not found in options`);
        const lower = blank.options.map((opt) => String(opt).toLowerCase());
        if (new Set(lower).size !== lower.length) errors.push(`Blank ${expectedNum} has duplicate options`);
      }
      if (typeof blank?.explanation !== 'string' || !blank.explanation.trim()) {
        errors.push(`Blank ${expectedNum} missing explanation`);
      }
    });
  }

  const serialized = JSON.stringify(passage);
  if (serialized.includes(String.fromCharCode(0x00b7))) errors.push('Passage contains forbidden middle dot');

  return { ok: errors.length === 0, errors };
}
