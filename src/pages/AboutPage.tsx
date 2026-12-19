import { Link } from "react-router-dom";
import { Arrow } from "../components/Icon";
import { asset } from "../lib/asset";
import { TEAM, DISCIPLINES } from "../data/team";
import { CONTACT } from "../data/company";
import { GlobeLazy } from "../components/GlobeLazy";
import { Scrub } from "../components/Scrub";
import { Split } from "../components/Split";
import { Process } from "../sections/Process";
import { CtaSection } from "../components/CtaSection";
import { ClientBase } from "../sections/ClientBase";


function Intro() {
  return (
    <section className="hero dark" style={{ minHeight: "auto", padding: "170px 0 120px" }}>
      <div className="aurora">
        <i />
        <i />
        <i />
      </div>
      <div className="gridbg" />
      <div className="wrap hero-grid">
        <div className="col" style={{ gap: "24px", position: "relative", zIndex: "2" }}>
          <span className="eyebrow" data-r="">About Trex Labs</span>
          <Split as="h1" className="h1">{"Eight years of building "}<span className="grad">technology.</span></Split>
          <p className="lead" data-r="" data-d=".3">
            A Sri Lankan technology company making AI, websites, apps and business systems, with a special focus on travel and tourism brands at home and around the world.
          </p>
        </div>
        <div className="col" style={{ alignItems: "center", position: "relative" }} data-r="scale" data-d=".2">
          <div className="row" style={{ alignItems: "flex-start" }}>
            <span className="grad d" style={{ fontSize: "clamp(180px,24vw,360px)", lineHeight: ".85", fontWeight: "800" }}>
              8
            </span>
            <span className="d" style={{ fontSize: "clamp(80px,10vw,150px)", color: "#12E2F0", fontWeight: "800" }}>+</span>
          </div>
          <span className="lead">years of digital excellence</span>
        </div>
      </div>
    </section>
  );
}

function Manifesto() {
  return (
    <section className="dark sect" style={{ paddingTop: "40px" }}>
      <div className="wrap">
        <Scrub as="p" className="h2 center mx" style={{ maxWidth: "1100px", fontWeight: "600" }}>
          We started with websites for local travel companies. Today we build AI, apps, systems and marketing for travel brands in four countries, and we’re only getting started.
        </Scrub>
      </div>
    </section>
  );
}

function MissionVision() {
  return (
    <section className="dark sect" style={{ paddingTop: "0" }}>
      <div className="wrap grid3">
        <div className="dcard spot col" style={{ padding: "36px", gap: "16px" }} data-r="" data-d="0.0">
          <div className="ico ">
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
              <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
            </svg>
          </div>
          <h2 className="h3">Mission</h2>
          <p className="lead" style={{ fontSize: "18px" }}>
            To solve real business problems with intelligent, dependable technology, helping every client grow faster and work smarter.
          </p>
        </div>
        <div className="dcard spot col" style={{ padding: "36px", gap: "16px" }} data-r="" data-d="0.08">
          <div className="ico cy">
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
          </div>
          <h2 className="h3">Vision</h2>
          <p className="lead" style={{ fontSize: "18px" }}>
            To be a globally trusted technology partner known for innovation in AI, web and business solutions.
          </p>
        </div>
        <div className="dcard spot col" style={{ padding: "36px", gap: "16px" }} data-r="" data-d="0.16">
          <div className="ico co">
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </div>
          <h2 className="h3">Promise</h2>
          <p className="lead" style={{ fontSize: "18px" }}>
            Quality work, honest communication and on-time delivery on every project, for every client.
          </p>
        </div>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="light sect">
      <div className="wrap split2" style={{ alignItems: "start" }}>
        <div className="col" style={{ gap: "22px", position: "sticky", top: "120px" }}>
          <div className="col" style={{ gap: "22px", maxWidth: "520px" }}>
            <span className="eyebrow" data-r="">Our story</span>
            <Split as="h2" className="h2">From one island to the world.</Split>
          </div>
        </div>
        <div className="tl">
          <div className="bar"><i /></div>
          <div className="it" data-r="">
            <div className="yr grad">2018</div>
            <h3 className="h3" style={{ marginTop: "10px" }}>Trex Labs starts in Sri Lanka</h3>
          </div>
          <div className="it" data-r="">
            <div className="yr grad">2020</div>
            <h3 className="h3" style={{ marginTop: "10px" }}>First travel and tourism websites</h3>
          </div>
          <div className="it" data-r="">
            <div className="yr grad">2022</div>
            <h3 className="h3" style={{ marginTop: "10px" }}>Clients in Australia, New Zealand and the UK</h3>
          </div>
          <div className="it" data-r="">
            <div className="yr grad">2024</div>
            <h3 className="h3" style={{ marginTop: "10px" }}>AI products: StayGenie and ConciergeCall</h3>
          </div>
          <div className="it" data-r="">
            <div className="yr grad-warm">2026</div>
            <h3 className="h3" style={{ marginTop: "10px" }}>Tourism OS launches</h3>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhereWeWork() {
  return (
    <section className="dark sect">
      <div className="wrap split2" data-globe-scope="">
        <div className="col" style={{ gap: "24px" }}>
          <div className="col" style={{ gap: "22px", maxWidth: "560px" }}>
            <span className="eyebrow" data-r="">Where we work</span>
            <Split as="h2" className="h2">Sri Lanka at the centre. Clients on three continents.</Split>
          </div>
          <div className="col" style={{ gap: "12px" }} data-r="">
            <button className="mk" data-fly="" data-lat="6.93" data-lon="79.85" data-key="lk">
              <span className="row" style={{ gap: "14px", alignItems: "center" }}>
                <span className="flag">LK</span>
                <span className="col">
                  <span className="nm">Sri Lanka</span>
                  <span className="small">Headquarters · Nugegoda</span>
                </span>
              </span>
              <span className="tm-box"><span className="tm" data-tz="Asia/Colombo">11:13</span><span className="tz-off" data-tzoff="Asia/Colombo">GMT+5:30</span></span>
            </button>
            <button className="mk" data-fly="" data-lat="51.5" data-lon="-0.12" data-key="uk">
              <span className="row" style={{ gap: "14px", alignItems: "center" }}>
                <span className="flag">UK</span>
                <span className="col"><span className="nm">United Kingdom</span><span className="small">Clients</span></span>
              </span>
              <span className="tm-box"><span className="tm" data-tz="Europe/London">05:43</span><span className="tz-off" data-tzoff="Europe/London">GMT+0</span></span>
            </button>
            <button className="mk" data-fly="" data-lat="-33.87" data-lon="151.2" data-key="au">
              <span className="row" style={{ gap: "14px", alignItems: "center" }}>
                <span className="flag">AU</span>
                <span className="col"><span className="nm">Australia</span><span className="small">Clients</span></span>
              </span>
              <span className="tm-box"><span className="tm" data-tz="Australia/Sydney">16:43</span><span className="tz-off" data-tzoff="Australia/Sydney">GMT+11</span></span>
            </button>
            <button className="mk" data-fly="" data-lat="-36.85" data-lon="174.76" data-key="nz">
              <span className="row" style={{ gap: "14px", alignItems: "center" }}>
                <span className="flag">NZ</span>
                <span className="col"><span className="nm">New Zealand</span><span className="small">Clients</span></span>
              </span>
              <span className="tm-box"><span className="tm" data-tz="Pacific/Auckland">18:43</span><span className="tz-off" data-tzoff="Pacific/Auckland">GMT+13</span></span>
            </button>
            <p className="small tz-note">Live local times. Sri Lanka is on GMT+5:30, so our clock is half an hour off from the others.</p>
          </div>
        </div>
        <div className="globe-wrap" data-r="scale">
          <GlobeLazy config={{ lat: 10, lon: 80, spin: 0.05, labels: "all", focus: "lk" }} label="Globe showing Trex Labs markets" />
        </div>
      </div>
    </section>
  );
}

function Values() {
  return (
    <section className="mist sect">
      <div className="wrap">
        <div className="col" style={{ gap: "22px", maxWidth: "860px" }}>
          <span className="eyebrow" data-r="">Our values</span>
          <Split as="h2" className="h2">What every client can count on.</Split>
        </div>
        <div className="bento" style={{ marginTop: "56px" }}>
          <div className="cell c3 spot" data-r="" data-d="0.0" style={{ minHeight: "200px" }}>
            <div className="ico ">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />
              </svg>
            </div>
            <h3 className="h3" style={{ marginTop: "8px" }}>Quality first</h3>
            <p className="small">Every detail checked before it reaches your guests.</p>
          </div>
          <div className="cell c3 spot" data-r="" data-d="0.08" style={{ minHeight: "200px" }}>
            <div className="ico cy">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <h3 className="h3" style={{ marginTop: "8px" }}>Clients first</h3>
            <p className="small">Honest communication and fast answers.</p>
          </div>
          <div className="cell c3 spot" data-r="" data-d="0.0" style={{ minHeight: "200px" }}>
            <div className="ico co">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>
            <h3 className="h3" style={{ marginTop: "8px" }}>After-sales care</h3>
            <p className="small">A signed warranty certificate and dedicated support.</p>
          </div>
          <div className="cell c3 spot" data-r="" data-d="0.08" style={{ minHeight: "200px" }}>
            <div className="ico ">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
                <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
              </svg>
            </div>
            <h3 className="h3" style={{ marginTop: "8px" }}>Integrity & innovation</h3>
            <p className="small">Doing it right, and doing it new.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** One department: its head first (with a small label), then the members. Kept deliberately quiet. */
function Dept({ d, i }: { d: (typeof DISCIPLINES)[number]; i: number }) {
  const people = TEAM.filter((m) => m.group === d.group).sort((x, y) => Number(!!y.lead) - Number(!!x.lead));
  return (
    <div className="tdep" data-r="" data-d={((i % 3) * 0.06).toFixed(2)}>
      <div className="tdep-h">
        <span className="tdep-o">{d.outcome}</span>
        <h3 className="h4">{d.title}</h3>
        <span className="small">{d.skills.slice(0, 4).join(" · ")}</span>
      </div>
      <ul className="tdep-l">
        {people.map((m) => (
          <li key={m.name}>
            <span className="av">{m.name[0]}</span>
            <span className="col" style={{ gap: "2px", minWidth: 0 }}>
              {m.lead && <span className="tdep-k">{d.group === "Delivery" ? "Delivery lead" : "Department head"}</span>}
              <b>{m.name}</b>
              <span className="small">{m.role}</span>
              {m.credentials && m.credentials.length > 0 && <span className="tdep-c">{m.credentials.join(" · ")}</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Team() {
  return (
    <section className="light sect" id="team">
      <div className="wrap">
        <div className="split2" style={{ alignItems: "end", gap: "40px" }}>
          <div className="col" style={{ gap: "22px", maxWidth: "640px" }}>
            <span className="eyebrow" data-r="">Our team</span>
            <Split as="h2" className="h2">An expert for every result you need.</Split>
            <p className="lead" data-r="" data-d=".15">
              Each team owns one result for you, from being found online to answering every guest and delivering on time. All in-house, with 8+ years in technology, so your project is never passed on.
            </p>
          </div>
          <div className="proof" data-r="">
            <div>
              <span className="d grad">4</span>
              <span className="small">countries served</span>
            </div>
            <div>
              <span className="d grad">8+</span>
              <span className="small">years in tech</span>
            </div>
            <div>
              <span className="d grad">{DISCIPLINES.length}</span>
              <span className="small">departments</span>
            </div>
            <div>
              <span className="d" style={{ fontSize: "clamp(20px,2vw,26px)" }}>{CONTACT.regNo}</span>
              <span className="small">Registered company in Sri Lanka</span>
            </div>
          </div>
        </div>
        <div className="tdeps">
          {DISCIPLINES.map((d, i) => (
            <Dept d={d} i={i} key={d.group} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Office() {
  return (
    <section className="light" style={{ paddingBottom: "clamp(96px,12vw,180px)" }}>
      <div className="wrap row office-head" data-r="">
        <div className="col" style={{ gap: "8px" }}>
          <span className="eyebrow">Our office</span>
          <h2 className="h3">Trex Labs (Pvt) Ltd, Nugegoda, Sri Lanka. Visits by appointment.</h2>
        </div>
        <Link to="/contact#visit" className="btn p">
          Book a visit <Arrow />
        </Link>
      </div>
      <div className="wrap grid2">
        <img src={asset("office-1.webp")} alt="Trex Labs office" loading="lazy" style={{ borderRadius: "28px", aspectRatio: "4/3", objectFit: "cover" }} data-r="" />
        <img src={asset("office-2.webp")} alt="Trex Labs office workspace" loading="lazy" style={{ borderRadius: "28px", aspectRatio: "4/3", objectFit: "cover" }} data-r="" data-d=".1" />
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <Intro />
      <Manifesto />
      <MissionVision />
      <Story />
      <WhereWeWork />
      <Values />
      <Team />
      <Office />
      <ClientBase tone="dark" />
      <Process tone="mist" />
      <CtaSection />
    </>
  );
}
