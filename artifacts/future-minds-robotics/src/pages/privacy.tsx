import { Link } from 'wouter';
import { SiteFrame } from '@/components/site-frame';
import { contactEmail, donateUrl, placeLine } from '@/data/org';

export default function PrivacyPage() {
  return (
    <SiteFrame>
      <main>
        <section className="noisy bg-[hsl(var(--secondary))] pb-16 pt-32 sm:pt-40">
          <div className="section-wrap max-w-3xl">
            <p className="font-mono-custom text-[10px] tracking-[.14em]">LAST UPDATED DECEMBER 2026</p>
            <h1 className="font-display mt-4 text-5xl font-bold tracking-[-.06em] sm:text-7xl">Privacy Policy</h1>
            <p className="mt-6 text-lg leading-relaxed">This page explains what this website does with information. It is written in plain English for families, students, and visitors.</p>
          </div>
        </section>
        <section className="paper-grid py-16">
          <div className="section-wrap max-w-3xl space-y-8 text-base leading-relaxed">
            <p>Future Minds Robotics is a student-run robotics program in {placeLine}. It is a student-led program fiscally sponsored by Hack Club through Hack Club Bank (HCB).</p>

            <div>
              <h2 className="font-display text-3xl font-bold tracking-[-.04em]">Contact and volunteer form</h2>
              <p className="mt-3">The contact and volunteer form on this site does not send data to a server we run, and this website does not store what you type. When you use the form, it opens an email draft in Gmail, or you can use the plain email link. You choose whether to send that email. If you send it, the message goes to {contactEmail} through your email provider.</p>
            </div>

            <div>
              <h2 className="font-display text-3xl font-bold tracking-[-.04em]">Donations</h2>
              <p className="mt-3">Donations are processed by Hack Club Bank, not by this website. If you donate, you leave this site and use Hack Club’s donation page: <a className="font-semibold underline decoration-[hsl(var(--primary-ink))] underline-offset-4" href={donateUrl} target="_blank" rel="noreferrer">{donateUrl}</a>. Hack Club Bank handles payment details under its own practices. This website does not collect card numbers or donation records.</p>
            </div>

            <div>
              <h2 className="font-display text-3xl font-bold tracking-[-.04em]">Google Fonts</h2>
              <p className="mt-3">This site loads fonts from Google Fonts. Your browser requests those font files from Google, and Google may receive technical details such as your IP address as part of that request. See Google’s privacy policy for how Google handles that information.</p>
            </div>

            <div>
              <h2 className="font-display text-3xl font-bold tracking-[-.04em]">Cookies and analytics</h2>
              <p className="mt-3">This website does not use cookies for tracking, and it does not run analytics.</p>
            </div>

            <div>
              <h2 className="font-display text-3xl font-bold tracking-[-.04em]">Students and parents</h2>
              <p className="mt-3">If a student or parent emails the team, or talks with us about joining, volunteering, or a competition, we use that information to reply and to run the program. We do not sell that information. Please do not send sensitive personal details through the website form beyond what we need to answer you.</p>
            </div>

            <div>
              <h2 className="font-display text-3xl font-bold tracking-[-.04em]">Contact</h2>
              <p className="mt-3">Questions about this policy can go to <a className="font-semibold underline decoration-[hsl(var(--primary-ink))] underline-offset-4" href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>
            </div>

            <p>See also the <Link href="/terms" className="font-semibold underline decoration-[hsl(var(--primary-ink))] underline-offset-4">Terms</Link> page.</p>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
