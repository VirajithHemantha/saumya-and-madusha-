import React, { useEffect, useState } from 'react';
import { Toaster, toast } from 'sonner';
import { coupleNames } from '../config';
import { PREFIXES, PrefixId, buildInviteLink, buildMessage, getDisplayName, getGreeting } from '../lib/guest';

async function copyText(text: string, successMessage: string) {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(successMessage);
  } catch {
    toast.error('Could not copy. Please select the text and copy it manually.');
  }
}

const fieldClass =
  'w-full rounded-md border border-[#B79A63]/60 bg-white px-4 py-3 text-base text-[#3C2B25] focus:outline-none focus:ring-2 focus:ring-[#681F2B]/40';
const copyButtonClass =
  'flex-1 rounded-md border border-[#681F2B] px-4 py-3 text-sm font-medium text-[#681F2B] transition-colors hover:bg-[#681F2B]/5 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent';

export function AdminPage() {
  const [prefix, setPrefix] = useState<PrefixId>('mr');
  const [guestName, setGuestName] = useState('');
  const [link, setLink] = useState('');

  useEffect(() => {
    document.title = `Invitation Links | ${coupleNames}`;
  }, []);

  const displayName = getDisplayName(prefix, guestName);
  const message = link && buildMessage(displayName, link);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayName) {
      toast.error('Please enter a guest name');
      return;
    }
    setLink(buildInviteLink(window.location.origin, prefix, guestName));
  };

  // Editing a field clears the old link, so a link for the wrong guest can't be copied.
  return (
    <div className="min-h-screen bg-[#F3E9D5] px-4 py-10 font-sans text-[#3C2B25] md:py-16">
      <Toaster position="top-center" theme="light" />
      <main className="mx-auto w-full max-w-xl rounded-lg border border-[#B79A63]/40 bg-[#FAF4E7] p-6 shadow-lg md:p-10">
        <h1 className="text-center font-serif text-3xl text-[#681F2B] md:text-4xl">{coupleNames}</h1>
        <p className="mb-8 mt-2 text-center text-sm">Create a personal invitation link</p>

        <form onSubmit={handleGenerate} className="flex flex-col gap-5">
          <label className="flex flex-col gap-2 text-sm font-medium">
            Select Prefix
            <select
              value={prefix}
              onChange={(e) => {
                setPrefix(e.target.value as PrefixId);
                setLink('');
              }}
              className={fieldClass}
            >
              {PREFIXES.map((p) => (
                <option key={p.id} value={p.id}>{p.label}</option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-2 text-sm font-medium">
            Guest Name
            <input
              type="text"
              value={guestName}
              maxLength={60}
              placeholder="e.g. Sanjaya"
              onChange={(e) => {
                setGuestName(e.target.value);
                setLink('');
              }}
              className={fieldClass}
            />
          </label>

          <button
            type="submit"
            className="rounded-md bg-[#681F2B] px-4 py-3 text-sm font-medium text-[#FAF4E7] transition-colors hover:bg-[#7D3942]"
          >
            Generate Link
          </button>
        </form>

        <section aria-live="polite" className="mt-8 border-t border-[#B79A63]/40 pt-6">
          <h2 className="text-sm font-medium">Greeting</h2>
          <p className="mt-1 break-words font-serif text-2xl text-[#681F2B]">
            {displayName ? getGreeting(displayName) : 'Enter a guest name to see the greeting'}
          </p>

          {link && (
            <>
              <h2 className="mt-6 text-sm font-medium">Invitation link</h2>
              <a href={link} target="_blank" rel="noopener noreferrer" className="mt-1 block break-all text-[#681F2B] underline">
                {link}
              </a>
              <h2 className="mt-6 text-sm font-medium">Full message</h2>
              <p className="mt-2 whitespace-pre-wrap break-words rounded-md border border-[#B79A63]/40 bg-white p-4 text-sm leading-relaxed">
                {message}
              </p>
            </>
          )}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button type="button" disabled={!link} onClick={() => copyText(link, 'Link copied!')} className={copyButtonClass}>
              Copy Link Only
            </button>
            <button type="button" disabled={!link} onClick={() => copyText(message, 'Message copied!')} className={copyButtonClass}>
              Copy Full Message
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
