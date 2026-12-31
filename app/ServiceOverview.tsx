export default function ServiceOverview() {
  return (
    <section id="overview" className="service-overview" lang="en" aria-labelledby="overview-title">
      <h2 id="overview-title" className="section-title">Travel with Sandeul</h2>
      <p className="overview-description">Check security wait times, set flight reminders and share your plans.</p>
      <div className="service-grid">
        <article className="service-assistant">
          <h3>Sandeul AI</h3>
          <p>Add plans in chat and choose when to get a reminder.</p>
        </article>
        <article className="service-airport">
          <h3>Airport info</h3>
          <p>Track flights, check wait times and find parking.</p>
        </article>
        <article className="service-trip">
          <h3>Your trips</h3>
          <p>Share trip plans and replay your flight path.</p>
        </article>
      </div>
    </section>
  );
}
