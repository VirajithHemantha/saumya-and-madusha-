import { wedding } from '../config';

export const PREFIXES = [
  { id: 'mr', label: 'Mr.' },
  { id: 'mrs', label: 'Mrs.' },
  { id: 'miss', label: 'Miss' },
  { id: 'mr-mrs', label: 'Mr. & Mrs.' },
  { id: 'family', label: 'Family' },
  { id: 'dear', label: 'Dear' },
] as const;

export type PrefixId = (typeof PREFIXES)[number]['id'];

/** Name as shown to the guest. Never contains the greeting word "Dear". */
export function getDisplayName(prefix: PrefixId, guestName: string): string {
  const name = guestName.trim().replace(/\s+/g, ' ');
  if (!name || prefix === 'dear') return name;
  if (prefix === 'family') return `${name} and Family`;
  return `${PREFIXES.find((p) => p.id === prefix)!.label} ${name}`;
}

/** encodeURIComponent, plus characters that chat apps cut off when they auto-link a URL. */
function encodeName(name: string): string {
  return encodeURIComponent(name).replace(
    /[!'()*.]/g,
    (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase(),
  );
}

/** `{baseURL}/{guestName}`, with the prefix in `?to=` so the page can show the full display name. */
export function buildInviteLink(baseUrl: string, prefix: PrefixId, guestName: string): string {
  const name = guestName.trim().replace(/\s+/g, ' ');
  const query = prefix === 'dear' ? '' : `?to=${prefix}`;
  return `${baseUrl.replace(/\/+$/, '')}/${encodeName(name)}${query}`;
}

/** Reads the guest from the URL. Returns '' for the plain, unpersonalised invitation. */
export function getGuestFromUrl(pathname: string, search: string): string {
  let name = pathname.replace(/^\/+|\/+$/g, '');
  try {
    name = decodeURIComponent(name);
  } catch {
    // A stray "%" in a hand-typed link: show it as typed.
  }
  name = name.trim().slice(0, 80);
  if (!name || name === 'index.html') return '';
  // Hand-typed links such as /sanjaya should still read as "Sanjaya".
  if (name === name.toLowerCase()) {
    name = name.replace(/(^|\s)(\S)/g, (_, space, letter) => space + letter.toUpperCase());
  }
  const to = new URLSearchParams(search).get('to');
  const prefix = PREFIXES.find((p) => p.id === to)?.id ?? 'dear';
  return getDisplayName(prefix, name);
}

export const getGreeting = (displayName: string) => `Dear ${displayName} ❤️`;

export function buildMessage(displayName: string, link: string): string {
  return `${getGreeting(displayName)}

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${wedding.groom.name} & ${wedding.bride.name}`;
}
