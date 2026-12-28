/** Single source of truth for the couple, event and form endpoint. */
export const wedding = {
  bride: { name: 'Saumya', parents: 'Mr. & Mrs. Hettiarachchi', phone: '077 622 7954', tel: '+94776227954' },
  groom: { name: 'Madusha', parents: 'Mr. & Mrs. Jayasinghe', phone: '077 536 1909', tel: '+94775361909' },
  initials: 'S · M',
  /** Sri Lanka time, so the countdown is correct for guests abroad too. */
  startsAt: '2027-01-28T09:00:00+05:30',
  weekday: 'Thursday',
  day: '28',
  month: 'January',
  year: '2027',
  time: '9:00 AM to 4:30 PM',
  poruwaTime: '9:30 AM',
  venue: {
    hall: 'The Nature Hall (No\u00a001)',
    name: 'Sannasa Grand',
    address: 'Kandalama Rd, Dambulla',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Sannasa+Grand+Kandalama+Rd+Dambulla',
  },
} as const;

export const coupleNames = `${wedding.bride.name} & ${wedding.groom.name}`;

/**
 * Google Apps Script web app URL (ends in /exec). See google-apps-script/SETUP.md.
 * Paste it between the quotes, or set VITE_GOOGLE_APPS_SCRIPT_URL on your host.
 */
export const APPS_SCRIPT_URL: string = import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL || '';
