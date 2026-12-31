import { withBasePath } from '../src/site-path';

const privacyCards = [
  {
    title: 'Trip messages',
    description: 'Sandeul finds dates and places without sending your messages to a server.',
    image: 'messages',
    href: '#plan',
  },
  {
    title: 'Companion tags',
    description: 'Adding a friend’s name to a stop doesn’t share your itinerary with them.',
    image: 'bag',
    href: withBasePath('/privacy'),
  },
  {
    title: 'Calendar exports',
    description: 'If you delete a stop in Sandeul, remove the calendar copy separately.',
    image: 'calendar',
    href: withBasePath('/privacy#delete'),
  },
];

const updateDate = new Intl.DateTimeFormat('en-US', {
  month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
});

const updates = [
  {
    date: '2026-12-30',
    title: 'Departure alert preview',
    body: (
      <>
        Tap the arrow in the <a href="#features">phone preview</a> to see a sample alert
        one hour before a flight to Tokyo.
      </>
    ),
  },
  {
    date: '2026-12-29',
    title: 'Trips in your calendar',
    body: (
      <>
        Add stops to the <a href="#plan">web planner</a> and download your itinerary
        as an .ics file. Open it in your calendar to see your stops and reminders.
      </>
    ),
  },
  {
    date: '2026-12-28',
    title: 'A fresh look for the homepage',
    body: (
      <>
        You’ll find our app icon beside the Sandeul logo at the <a href="#top">top of the page</a>,
        along with our mascot resting on a blue travel pillow.
      </>
    ),
  },
].sort((a, b) => b.date.localeCompare(a.date));

function DisclosureIcon() {
  return (
    <svg className="disclosure-icon" width="20" height="20" viewBox="0 0 20 20" fill="none"
      stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" aria-hidden="true">
      <path d="M3 10h14" />
      <path d="M10 3v14" />
    </svg>
  );
}

export default function SiteInfo() {
  return (
    <>
      <section id="privacy" lang="en" className="privacy-section" aria-labelledby="privacy-title">
        <div className="info-layout">
          <h2 className="section-title" id="privacy-title">Privacy at Sandeul</h2>
          <p className="overview-description">The web planner saves your itinerary only in this browser.</p>
          <div className="privacy-actions">
            <a href={withBasePath('/privacy')} hrefLang="ko">Privacy policy</a>
            <a href={withBasePath('/terms')} hrefLang="ko">Terms of use</a>
            <a href="#updates">Updates</a>
          </div>
          <div className="privacy-cards">
            {privacyCards.map(({ title, description, image, href }) => (
              <a key={image} href={href} hrefLang={href.startsWith('#') ? undefined : 'ko'}>
                <img src={withBasePath(`/assets/privacy/${image}.webp`)} alt="" width="512" height="512" loading="lazy" />
                <div>
                  <h3>
                    {title}
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M4 16 16 4M5 4h11v11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </h3>
                  <p>{description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section id="updates" className="updates" lang="en" aria-labelledby="updates-title">
        <h2 className="section-title" id="updates-title">Sandeul updates</h2>
        {updates.map(({ date, title, body }, index) => (
          <details key={date + title} name="sandeul-updates" open={index === 0}>
            <summary>
              <span>{title}</span>
              <time dateTime={date}>{updateDate.format(new Date(date))}</time>
              <DisclosureIcon />
            </summary>
            <p>{body}</p>
          </details>
        ))}
      </section>
    </>
  );
}
