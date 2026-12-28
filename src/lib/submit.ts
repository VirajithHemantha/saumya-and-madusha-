import { APPS_SCRIPT_URL } from '../config';

/** Saves one row to the Google Sheet. Throws unless the script confirms it was saved. */
export async function submitToSheet(sheet: 'RSVP' | 'WISH', data: Record<string, string>): Promise<void> {
  if (!APPS_SCRIPT_URL) throw new Error('Apps Script URL is not configured');
  // A URL-encoded body is a "simple" request, so Apps Script needs no CORS preflight.
  const response = await fetch(APPS_SCRIPT_URL, {
    method: 'POST',
    body: new URLSearchParams({ sheet, ...data }),
  });
  const result = await response.json();
  if (!result.ok) throw new Error(result.error || 'Could not save');
}
