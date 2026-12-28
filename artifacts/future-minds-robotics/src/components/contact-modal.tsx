import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Send, X } from 'lucide-react';
import { Link } from 'wouter';
import { composeUrl, contactEmail, mailtoUrl } from '@/data/org';

export type ModalKind = 'volunteer' | 'contact';

const fieldClass = 'mt-2 block w-full rounded-xl border-2 border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-2.5 transition-colors focus:border-[hsl(var(--primary-ink))]';

export function ContactModal({ kind, nonce, onClose }: { kind: ModalKind; nonce: number; onClose: () => void }) {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const nameInputRef = useRef<HTMLInputElement>(null);
  const title = kind === 'volunteer' ? 'Volunteer' : 'Email the team';
  const subject = kind === 'volunteer' ? 'Volunteering with FutureMinds Robotics' : 'FutureMinds Robotics';
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    const frame = window.requestAnimationFrame(() => {
      document.getElementById('email-the-team')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      nameInputRef.current?.focus();
    });
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      window.cancelAnimationFrame(frame);
    };
  }, [nonce, onClose]);
  return (
    <section id="email-the-team" className="scroll-mt-24 border-t-2 border-[hsl(var(--foreground))] bg-[hsl(var(--secondary))] py-14 sm:py-16" aria-labelledby="modal-title">
      <div className="section-wrap grid items-start gap-8 lg:grid-cols-[.78fr_1.22fr] lg:gap-12">
        <div>
          <p className="eyebrow text-[hsl(var(--foreground))]">Contact</p>
          <h2 id="modal-title" className="font-display mt-3 text-4xl font-bold tracking-[-.06em] sm:text-5xl">{title}</h2>
          <p className="mt-4 max-w-sm leading-relaxed">For sponsors, parents, and competition organizers.</p>
          <a href={composeUrl(subject)} target="_blank" rel="noreferrer" className="mt-5 inline-block font-semibold underline decoration-[hsl(var(--foreground))] underline-offset-4" data-testid="text-contact-email">{contactEmail}</a>
        </div>
        <div className="rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--card))] p-5 shadow-[6px_6px_0_hsl(var(--foreground))] sm:p-6">
          <div className="mb-4 flex justify-end">
            <button type="button" onClick={onClose} className="inline-flex items-center gap-2 rounded-full border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--card))] px-3 py-1.5 text-sm font-semibold transition-transform hover:-translate-y-0.5" aria-label={sent ? 'Close message' : 'Close contact form'} data-testid={sent ? 'button-close-success' : 'button-close-contact'}><X size={16} /> Close</button>
          </div>
          {sent ? (
            <div>
              <h3 className="font-display text-3xl font-bold tracking-[-.05em]">Check your email app.</h3>
              <p className="mt-3 leading-relaxed">It should be addressed to {contactEmail}. If it did not open, use that address.</p>
              <button type="button" onClick={onClose} className="mt-6 inline-flex items-center gap-2 rounded-full bg-[hsl(var(--foreground))] px-5 py-3 font-semibold text-[hsl(var(--card))] transition-transform hover:-translate-y-0.5" data-testid="button-done-contact">Back to website <ArrowUpRight size={17} /></button>
            </div>
          ) : (
            <form onSubmit={(event) => {
              event.preventDefault();
              const body = `${name}\n${email}\n\n${message}`;
              window.open(composeUrl(subject, body), '_blank', 'noopener,noreferrer');
              setSent(true);
            }} className="grid gap-3 sm:grid-cols-2">
              <label className="block text-sm font-semibold">Your name<input ref={nameInputRef} required value={name} onChange={(event) => setName(event.target.value)} className={fieldClass} placeholder="What should we call you?" data-testid="input-contact-name" /></label>
              <label className="block text-sm font-semibold">Email address<input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className={fieldClass} placeholder="you@example.com" data-testid="input-contact-email" /></label>
              <label className="block text-sm font-semibold sm:col-span-2">A few words<textarea required value={message} onChange={(event) => setMessage(event.target.value)} rows={3} className={`${fieldClass} resize-y`} placeholder={kind === 'volunteer' ? 'I’d love to help by...' : 'I’m curious about...'} data-testid="input-contact-message" /></label>
              <p className="text-sm leading-relaxed sm:col-span-2">This form opens an email draft and does not store what you type on this site. See the <Link href="/privacy" className="font-semibold underline decoration-[hsl(var(--primary-ink))] underline-offset-4">Privacy Policy</Link>.</p>
              <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
                <button type="submit" className="group inline-flex items-center justify-center gap-2 rounded-full bg-[hsl(var(--primary))] px-5 py-3 font-semibold text-[hsl(var(--primary-foreground))] shadow-[4px_4px_0_hsl(var(--foreground))] transition-transform hover:-translate-y-0.5" data-testid="button-submit-contact">Open draft in Gmail <Send size={17} className="transition-transform group-hover:translate-x-1" /></button>
                <a href={mailtoUrl(subject)} className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[hsl(var(--foreground))] px-5 py-3 font-semibold transition-colors hover:bg-[hsl(var(--muted))]" data-testid="link-mailto-contact">Email {contactEmail}</a>
                <button type="button" onClick={onClose} className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[hsl(var(--foreground))] px-5 py-3 font-semibold transition-colors hover:bg-[hsl(var(--muted))]" data-testid="button-back-to-website">Back to website <ArrowUpRight size={17} /></button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
