import s from "./platforms.module.css"

// Monochrome Airbnb, Tripadvisor and Trustpilot symbols from Simple Icons 13.21.0.
export default function Banner() {
  return <section className={s.band} aria-labelledby="platform-title">
    <div className={s.panel}>
      <h2 id="platform-title">Trusted by Travelers Worldwide</h2>
      <p>Independent travel booking and review platforms</p>
      <ul className={s.grid}>
        <li><span className={s.trip}><img src="/platforms/tripadvisor.svg" alt=""/>Tripadvisor</span></li>
        <li><span className={s.guide}>GET<br/>YOUR<br/>GUIDE</span></li>
        <li><span className={s.booking}>Booking<span>.com</span></span></li>
        <li><span className={s.expedia}><i aria-hidden="true"><svg width="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 6h13v13M18 6 8 16M6 18l-2 2"/></svg></i>Expedia</span></li>
        <li><span className={s.trust}><img src="/platforms/trustpilot.svg" alt=""/>Trustpilot</span></li>
        <li><span className={s.agoda}>agoda<i aria-hidden="true"/></span></li>
        <li><span className={s.air}><img src="/platforms/airbnb.svg" alt=""/>airbnb</span></li>
        <li><span className={s.clear}><i aria-hidden="true">✓</i>cleartrip</span></li>
      </ul>
    </div>
  </section>
}
