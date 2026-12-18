import type { FacultyItem } from '@/types/ecea';

export function getAcademicDesignationWeight(designation?: string): number {
  if (!designation) return 6;
  const d = designation.trim().toLowerCase();

  if (
    d.includes('head of the department') ||
    d.includes('head of department') ||
    d.includes('faculty advisor')
  ) {
    return 1;
  }
  if (
    d === 'professor' ||
    (d.includes('professor') &&
      !d.includes('associate') &&
      !d.includes('assistant') &&
      !d.includes('adhoc') &&
      !d.includes('ad-hoc'))
  ) {
    return 2;
  }
  if (d.includes('associate professor')) return 3;
  if (d.includes('assistant professor')) return 4;
  if (d.includes('adhoc') || d.includes('ad-hoc')) return 5;
  return 6;
}

export function getSalutationWeight(titlePrefix?: string): number {
  if (!titlePrefix) return 4;
  const t = titlePrefix.trim().toLowerCase().replace('.', '');
  if (t === 'dr') return 1;
  if (t === 'mr') return 2;
  if (t === 'ms' || t === 'mrs') return 3;
  return 4;
}

export function sortFacultyList(list: FacultyItem[]): FacultyItem[] {
  return [...list].sort((a, b) => {
    const wA = getAcademicDesignationWeight(a.designation);
    const wB = getAcademicDesignationWeight(b.designation);
    if (wA !== wB) return wA - wB;

    const salA = a.title || a.salutationPrefix || a.salutation || '';
    const salB = b.title || b.salutationPrefix || b.salutation || '';
    const swA = getSalutationWeight(salA);
    const swB = getSalutationWeight(salB);
    if (swA !== swB) return swA - swB;

    const nameA = (a.fName || a.firstName || '').toLowerCase().trim();
    const nameB = (b.fName || b.firstName || '').toLowerCase().trim();
    return nameA.localeCompare(nameB);
  });
}

export function compileAcademicTermShortcode(yearStr = '', semStr = ''): string {
  let yearDigit = '1';
  if (yearStr.includes('IV')) yearDigit = '4';
  else if (yearStr.includes('III')) yearDigit = '3';
  else if (yearStr.includes('II')) yearDigit = '2';
  const semDigit = semStr === 'Odd' ? '1' : '2';
  return `${yearDigit}-${semDigit}`;
}
