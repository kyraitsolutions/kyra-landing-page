import WhatsAppButton from '@/components/WhatsAppButton';
import ChatDemo from '@/components/ChatDemo';
import Calculator from '@/components/Calculator';
import LeadForm from '@/components/LeadForm';
import { site } from '@/lib/config';

const features = [
  { i: '💬', t: 'WhatsApp chatbot', d: 'Instant replies 24/7 with menus, FAQs and lead capture, so no enquiry waits until morning.' },
  { i: '🤖', t: 'AI WhatsApp chatbot', d: 'Understands free-text questions, qualifies leads in natural conversation and hands the hot ones to your team.' },
  { i: '⏰', t: 'Follow-up alerts', d: 'Automatic reminders and overdue alerts so every lead gets the next touch at the right time.' },
  { i: '✅', t: 'Tasks that get done', d: 'Assign tasks with due dates to your team and see exactly what is pending today.' },
  { i: '📊', t: 'Visual sales pipeline', d: 'See every lead by stage, from new to won, and spot where deals are getting stuck.' },
  { i: '👥', t: 'Team management', d: 'Roles, lead assignment and activity visibility, so everyone knows who owns what.' },
  { i: '📥', t: 'Bulk contact import', d: 'Bring in big contact lists from CSV or Excel in one go and start engaging straight away.' },
];

const faqs = [
  { q: 'Do I need the WhatsApp Business API?', a: 'Chatbot automation runs on the official WhatsApp Business Platform. We guide you through number setup and approval so you are not left figuring it out alone.' },
  { q: 'Can the AI chatbot pass a chat to a human?', a: 'Yes. The bot handles first replies and qualification, and your team can take over any conversation when a lead is ready to talk.' },
  { q: 'Will it work with my Facebook and Google ads?', a: 'Yes. Leads from ads, your website forms and direct WhatsApp messages land in one place, with the source recorded so you can see which campaigns bring real enquiries.' },
  { q: 'Do you also build the website?', a: 'Yes. We build fast, conversion-focused websites and landing pages with tracking and WhatsApp/CRM integration already wired in.' },
  { q: 'How much does it cost?', a: 'It depends on your scope: number of users, chatbot flows and website pages. Message us on WhatsApp with your requirements and we will share a clear quote.' },
  { q: 'Who owns my leads and chat data?', a: 'You do. Your contacts and conversations belong to your business.' },
];

const services = [
  { t: 'Performance landing pages', d: 'Single-goal pages built for Meta and Google traffic, with fast load times and clear CTAs.' },
  { t: 'Business websites', d: 'Professional multi-page sites that build trust and turn visitors into enquiries.' },
  { t: 'E-commerce stores', d: 'Stores designed for conversions, with smooth checkout and WhatsApp support.' },
  { t: 'Speed, SEO and tracking', d: 'Core Web Vitals, on-page SEO, Meta Pixel and GA4 set up so you can measure every lead.' },
  { t: 'WhatsApp + CRM integration', d: 'Every form and chat button feeds straight into Kyra CRM, so no lead is lost between ad and sale.' },
];

const steps = [
  { n: '1', t: 'Discovery call', d: 'We learn your offer, audience and current lead flow.' },
  { n: '2', t: 'Design and copy', d: 'Conversion-first layout and messaging, reviewed with you.' },
  { n: '3', t: 'Build and integrate', d: 'Site, tracking, WhatsApp chatbot and CRM connected end to end.' },
  { n: '4', t: 'Launch and optimise', d: 'Go live, then improve based on real lead data.' },
];

export default function Page() {
  return (
    <>
      <header className="nav">
        <div className="wrap nav-in">
          <a href="#top" className="brand" aria-label="Kyra IT Solutions home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/kyra-logo.png" width="36" height="54" alt="" />
            <span>
              <em>CRM</em>
            </span>
          </a>
          <nav className="nav-links" aria-label="Main">
            <a href="#features">Features</a>
            <a href="#websites">Websites</a>
            <a href="#faq">FAQ</a>
          </nav>
          <WhatsAppButton location="nav" className="btn btn-wa btn-sm">
            Chat now
          </WhatsAppButton>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="wrap hero-in">
            <div className="hero-copy">
              <p className="pill">
                <span className="dot" /> Kyra CRM · WhatsApp + AI + Websites
              </p>
              <h1>
                Turn every WhatsApp chat into a <span className="hl">closed deal</span>, on autopilot.
              </h1>
              <p className="lead">
                Kyra CRM replies to leads in seconds with an AI WhatsApp chatbot, reminds your team to follow up, and tracks every deal in one pipeline.
                We also build the high-converting website that brings those leads in.
              </p>
              <div className="cta-row" id="hero-cta">
                <WhatsAppButton location="hero" className="btn btn-wa btn-lg">
                  Chat on WhatsApp
                </WhatsAppButton>
                <a href="#demo" className="btn btn-ghost btn-lg">
                  Get a free demo
                </a>
              </div>
              <ul className="ticks">
                <li>Free demo walkthrough</li>
                <li>No obligation</li>
                <li>Websites + CRM from one team</li>
              </ul>
              <div className="trust">
                <span>Newest client</span>
                <span className="trust-logo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/reluxe-logo.png" width="68" height="52" alt="Reluxe Mobility" />
                </span>
                <span className="trust-sep" />
                <span>
                  Built for <b>SMBs, D2C brands, service businesses</b> and international teams
                </span>
              </div>
            </div>
            <div className="hero-visual">
              <ChatDemo />
              <div className="chip chip1">🤖 AI replies instantly</div>
              <div className="chip chip2">⏰ Follow-up set</div>
              <div className="chip chip3">👤 Assigned to Sales</div>
            </div>
          </div>
        </section>

        {/* PROBLEM */}
        <section className="sec light">
          <div className="wrap">
            <p className="eyebrow">The leak in your funnel</p>
            <h2>You paid for the click. Then the lead went cold.</h2>
            <div className="grid3">
              <article className="card">
                <b>🐢 Slow replies</b>
                <p>Leads message several businesses at once. The first helpful reply usually wins, and a late one rarely does.</p>
              </article>
              <article className="card">
                <b>🙈 Forgotten follow-ups</b>
                <p>Without reminders, "I'll call tomorrow" becomes never. Warm leads quietly disappear.</p>
              </article>
              <article className="card">
                <b>📱 Chats stuck on personal phones</b>
                <p>When conversations live on one person's phone, nobody else can see the status or pick up the thread.</p>
              </article>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="sec dark" id="features">
          <div className="wrap">
            <p className="eyebrow">Meet Kyra CRM</p>
            <h2>
              One CRM to <span className="hl">capture, nurture and close</span> every lead.
            </h2>
            <div className="features">
              {features.map((f) => (
                <article key={f.t} className="feat">
                  <span className="ic" aria-hidden="true">{f.i}</span>
                  <h3>{f.t}</h3>
                  <p>{f.d}</p>
                </article>
              ))}
            </div>
            <div className="center">
              <WhatsAppButton location="features" className="btn btn-wa btn-lg">
                See Kyra CRM in action
              </WhatsAppButton>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="sec light">
          <div className="wrap">
            <p className="eyebrow">How it works</p>
            <h2>From first message to closed deal, without the chaos.</h2>
            <ol className="flow">
              <li>
                <i>1</i>
                <b>Lead arrives</b>
                <p>From a Meta or Google ad, your website or a direct WhatsApp message.</p>
              </li>
              <li>
                <i>2</i>
                <b>AI replies and qualifies</b>
                <p>The chatbot answers in seconds, asks the right questions and captures details.</p>
              </li>
              <li>
                <i>3</i>
                <b>Team follows up on time</b>
                <p>The lead is assigned, a task and reminder are created, and nothing slips.</p>
              </li>
              <li>
                <i>4</i>
                <b>Deal tracked to won</b>
                <p>Move it through your pipeline and see what is working.</p>
              </li>
            </ol>
          </div>
        </section>

        {/* CALCULATOR */}
        <section className="sec dark" id="calculator">
          <div className="wrap">
            <p className="eyebrow">Do the math</p>
            <h2>What are slow follow-ups costing you?</h2>
            <Calculator />
          </div>
        </section>

        {/* WEBSITES */}
        <section className="sec light" id="websites">
          <div className="wrap">
            <p className="eyebrow">Websites that feed the CRM</p>
            <h2>Need more leads to follow up on? We build the website that brings them.</h2>
            <div className="svc">
              {services.map((s) => (
                <article key={s.t} className="card">
                  <b>{s.t}</b>
                  <p>{s.d}</p>
                </article>
              ))}
            </div>
            <h3 className="sub">How a project runs</h3>
            <ol className="steps">
              {steps.map((s) => (
                <li key={s.n}>
                  <i>{s.n}</i>
                  <div>
                    <b>{s.t}</b>
                    <p>{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* RELUXE */}
        <section className="sec dark" id="clients">
          <div className="wrap reluxe">
            <div>
              <p className="eyebrow">Our newest client</p>
              <h2>Now building a digital growth journey with Reluxe Mobility.</h2>
              <p className="lead">
                Reluxe Mobility offers premium mobility solutions, including airport transfers, outstation travel and luxury fleet options. We are partnering with
                them to strengthen their online presence through technology, creativity and digital solutions.
              </p>
              <div className="logo-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/reluxe-logo.png" width="136" height="104" alt="Reluxe Mobility logo" loading="lazy" />
              </div>
              {site.showPlaceholders && (
                <div className="placeholder" role="note">
                  <b>[PLACEHOLDER: replace before launch]</b>
                  <p>“Client testimonial or result goes here.” Name, Role, Company</p>
                </div>
              )}
              <WhatsAppButton location="clients" className="btn btn-wa btn-lg">
                Start your project
              </WhatsAppButton>
            </div>
            <div className="poster">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/reluxe-partnership.jpg"
                width="1122"
                height="1402"
                alt="Kyra IT Solutions welcomes Reluxe Mobility as a new client"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="sec light" id="faq">
          <div className="wrap narrow">
            <p className="eyebrow">Questions</p>
            <h2>Before you message us</h2>
            <div className="faq">
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="sec final" id="demo">
          <div className="wrap final-in">
            <div>
              <p className="eyebrow light-eyebrow">Ready when you are</p>
              <h2>Stop losing leads. Start closing them.</h2>
              <p className="lead">
                Tell us about your business and we'll show you how Kyra CRM and a conversion-focused website can work for you.
              </p>
              <WhatsAppButton location="final" className="btn btn-wa btn-lg" note={site.whatsappDisplay}>
                Chat on WhatsApp
              </WhatsAppButton>
              <p className="mail">
                or email <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
            </div>
            <LeadForm />
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot-in">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span>
            <a href={site.url}>kyraitsolutions.com</a> · <a href={`mailto:${site.email}`}>{site.email}</a>
          </span>
        </div>
      </footer>

      <div className="sticky-bar">
        <WhatsAppButton location="sticky" className="btn btn-wa btn-lg">
          Chat on WhatsApp
        </WhatsAppButton>
        <a href="#demo" className="btn btn-primary btn-lg">
          Free demo
        </a>
      </div>
    </>
  );
}
