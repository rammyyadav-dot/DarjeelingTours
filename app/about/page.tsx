export const metadata = { alternates: { canonical: "/about" }, description: "Learn how Darjeeling Tours supports travellers and travel agencies across Northeast India and find contact details for hotel contracting and partnerships.", title: "About Darjeeling Tours | Eastern Himalayas" }

export default function About() {
  return <main id="content">
    <div className="page-hero">
      <img src="https://images.unsplash.com/photo-1662551392187-768334a36d4e?w=2000&q=70&auto=format&fit=crop" width={2000} height={1333} alt="Snow peaks rising above a dark forest ridge" fetchPriority="high"/>
      <div className="hero-shade"/>
      <div className="hero-copy"><div className="label">About us</div><h1>Darjeeling Tours</h1></div>
    </div>
    <div className="inner" data-reveal>
    <p>We plan trips across Darjeeling and all eight Northeast Indian states for travellers and travel agencies. Darjeeling Tours is part of JobReady Business OS Private Limited.</p>
    <a className="pill" href="/destinations">Explore destinations</a>
    <h2 id="partners">Travel partners</h2>
    <p>For hotel contracting, transfers and ground handling, send our team your route, group size and travel dates. Include room requirements and pickup points so we can prepare an itemised quote.</p>
    <a className="link" href="mailto:rammy.yadav@gmail.com">rammy.yadav@gmail.com</a><br/>
    <a className="link" href="tel:+919172712982">+91 91727 12982</a>
    </div>
  </main>
}
