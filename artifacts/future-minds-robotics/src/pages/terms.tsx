import { Link } from 'wouter';
import { SiteFrame } from '@/components/site-frame';
import { contactEmail, donateUrl, placeLine } from '@/data/org';

export default function TermsPage() {
  return (
    <SiteFrame>
      <main>
        <section className="noisy bg-[hsl(var(--secondary))] pb-16 pt-32 sm:pt-40">
          <div className="section-wrap max-w-3xl">
            <p className="font-mono-custom text-[10px] tracking-[.14em]">LAST UPDATED DECEMBER 2026</p>
            <h1 className="font-display mt-4 text-5xl font-bold tracking-[-.06em] sm:text-7xl">Terms</h1>
            <p className="mt-6 text-lg leading-relaxed">These are basic terms for using this website. They are not a full legal contract.</p>
          </div>
        </section>
        <section className="paper-grid py-16">
          <div className="section-wrap max-w-3xl space-y-8 text-base leading-relaxed">
            <p>Future Minds Robotics is a student-run robotics program in {placeLine}. It is a student-led program fiscally sponsored by Hack Club.</p>

            <div>
              <h2 className="font-display text-3xl font-bold tracking-[-.04em]">Using this site</h2>
              <p className="mt-3">This website shares information about the program, the teams, and how to get in touch. Please use it lawfully and do not try to disrupt the site.</p>
            </div>

            <div>
              <h2 className="font-display text-3xl font-bold tracking-[-.04em]">Program information</h2>
              <p className="mt-3">We try to keep team and program details accurate. Pages can change as seasons and activities change. If something looks out of date, email {contactEmail}.</p>
            </div>

            <div>
              <h2 className="font-display text-3xl font-bold tracking-[-.04em]">Contact form</h2>
              <p className="mt-3">The contact and volunteer form opens an email draft. Sending that email is up to you. This website does not store form entries.</p>
            </div>

            <div>
              <h2 className="font-display text-3xl font-bold tracking-[-.04em]">Donations</h2>
              <p className="mt-3">Donation links go to Hack Club Bank: <a className="font-semibold underline decoration-[hsl(var(--primary-ink))] underline-offset-4" href={donateUrl} target="_blank" rel="noreferrer">{donateUrl}</a>. Donations are made to The Hack Foundation for the benefit of Future Minds Robotics. This website does not process payments.</p>
            </div>

            <div>
              <h2 className="font-display text-3xl font-bold tracking-[-.04em]">Other sites</h2>
              <p className="mt-3">Links to competition sites, sponsor sites, Hack Club, and Gmail leave this website. Those sites have their own terms.</p>
            </div>

            <div>
              <h2 className="font-display text-3xl font-bold tracking-[-.04em]">Contact</h2>
              <p className="mt-3">Questions about these terms can go to <a className="font-semibold underline decoration-[hsl(var(--primary-ink))] underline-offset-4" href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>
            </div>

            <p>See also the <Link href="/privacy" className="font-semibold underline decoration-[hsl(var(--primary-ink))] underline-offset-4">Privacy Policy</Link>.</p>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
