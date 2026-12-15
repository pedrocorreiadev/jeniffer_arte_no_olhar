export function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={diagonal ? "arrow-icon diagonal" : "arrow-icon"}><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function LocationIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" stroke="currentColor" strokeWidth="1.3" /><circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.3" /></svg>;
}

export function InstagramIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="4.5" stroke="currentColor" strokeWidth="1.4" /><circle cx="12" cy="12" r="3.8" stroke="currentColor" strokeWidth="1.4" /><circle cx="17" cy="7" r="1" fill="currentColor" /></svg>;
}

export function WhatsAppIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3.5 20.5l1.3-4.3a8.5 8.5 0 1 1 15.7-4.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /><path d="M9 7.5c-.5-.3-1.5.7-1.5 1.6 0 2.7 4.5 7 7 7 .9 0 1.8-1 1.5-1.5l-2-1c-.4-.2-.8.5-1.1.7-.8.1-3.8-2.5-3.5-3.4.2-.4 1-.8.7-1.2L9 7.5Z" fill="currentColor" /></svg>;
}
