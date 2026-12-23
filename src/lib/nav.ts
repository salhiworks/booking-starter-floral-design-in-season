/** The page's sections, in order: the header, the phone menu and the footer all read this list. */
export const NAV: readonly { href: string; label: string; header?: false }[] = [
  { href: '#season', label: 'In season' },
  { href: '#work', label: 'Work' },
  { href: '#prices', label: 'Prices' },
  { href: '#budget', label: 'Budget' },
  { href: '#questions', label: 'Questions' },
  { href: '#visit', label: 'Visit' },
];
