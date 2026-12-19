import { Split } from "../components/Split";


function Intro() {
  return (
    <section className="hero dark" style={{ minHeight: "auto", padding: "170px 0 110px" }}>
      <div className="aurora">
        <i />
        <i />
        <i />
      </div>
      <div className="gridbg" />
      <div className="wrap ">
        <div className="col" style={{ gap: "26px", position: "relative", zIndex: "2", maxWidth: "1000px" }}>
          <span className="eyebrow" data-r="">Design system</span>
          <Split as="h1" className="h1">{"The Trex Labs "}<span className="grad">look.</span></Split>
          <p className="lead" data-r="" data-d=".3" style={{ maxWidth: "640px" }}>
            Colours, type, buttons and components used across the site. Colours come from the Trex Labs logo, with Sunset Coral added for travel.
          </p>
        </div>
      </div>
    </section>
  );
}

function Foundations() {
  return (
    <section className="dark sect" style={{ paddingTop: "20px" }}>
      <div className="wrap col" style={{ gap: "80px" }}>
        <div>
          <div className="col" style={{ gap: "22px", maxWidth: "600px" }}>
            <span className="eyebrow" data-r="">Colour</span>
            <Split as="h2" className="h2">Palette</Split>
          </div>
          <div className="grid4" style={{ marginTop: "40px" }}>
            <div className="col" style={{ gap: "10px" }} data-r="">
              <div style={{ height: "140px", borderRadius: "22px", background: "#030817", border: "1px solid rgba(255,255,255,.12)" }} />
              <b style={{ fontWeight: "600" }}>Deep Ocean</b>
              <span className="small">#030817 · Main background</span>
            </div>
            <div className="col" style={{ gap: "10px" }} data-r="">
              <div style={{ height: "140px", borderRadius: "22px", background: "#0B1633", border: "1px solid rgba(255,255,255,.12)" }} />
              <b style={{ fontWeight: "600" }}>Night Lagoon</b>
              <span className="small">#0B1633 · Panels</span>
            </div>
            <div className="col" style={{ gap: "10px" }} data-r="">
              <div style={{ height: "140px", borderRadius: "22px", background: "#1A56DB", border: "1px solid rgba(255,255,255,.12)" }} />
              <b style={{ fontWeight: "600" }}>Trex Blue</b>
              <span className="small">#1A56DB · Primary actions</span>
            </div>
            <div className="col" style={{ gap: "10px" }} data-r="">
              <div style={{ height: "140px", borderRadius: "22px", background: "#00B4F0", border: "1px solid rgba(255,255,255,.12)" }} />
              <b style={{ fontWeight: "600" }}>Mid Sky</b>
              <span className="small">#00B4F0 · Gradients</span>
            </div>
            <div className="col" style={{ gap: "10px" }} data-r="">
              <div style={{ height: "140px", borderRadius: "22px", background: "#12E2F0", border: "1px solid rgba(255,255,255,.12)" }} />
              <b style={{ fontWeight: "600" }}>Lagoon Cyan</b>
              <span className="small">#12E2F0 · Highlights</span>
            </div>
            <div className="col" style={{ gap: "10px" }} data-r="">
              <div style={{ height: "140px", borderRadius: "22px", background: "#FF6B4A", border: "1px solid rgba(255,255,255,.12)" }} />
              <b style={{ fontWeight: "600" }}>Sunset Coral</b>
              <span className="small">#FF6B4A · Travel accent</span>
            </div>
            <div className="col" style={{ gap: "10px" }} data-r="">
              <div style={{ height: "140px", borderRadius: "22px", background: "#F3F7FC", border: "1px solid rgba(255,255,255,.12)" }} />
              <b style={{ fontWeight: "600" }}>Mist</b>
              <span className="small">#F3F7FC · Light sections</span>
            </div>
            <div className="col" style={{ gap: "10px" }} data-r="">
              <div style={{ height: "140px", borderRadius: "22px", background: "#0A1430", border: "1px solid rgba(255,255,255,.12)" }} />
              <b style={{ fontWeight: "600" }}>Ink</b>
              <span className="small">#0A1430 · Text on light</span>
            </div>
          </div>
        </div>
        <div>
          <div className="col" style={{ gap: "22px", maxWidth: "900px" }}>
            <span className="eyebrow" data-r="">Type</span>
            <Split as="h2" className="h2">Sora for headlines, Inter for reading</Split>
          </div>
          <div style={{ marginTop: "30px" }}>
            <div className="row" style={{ gap: "30px", alignItems: "baseline", padding: "22px 0", borderBottom: "1px solid var(--line)", flexWrap: "wrap" }}>
              <span className="small" style={{ width: "160px" }}>Mega · Sora 700</span>
              <span className="mega" style={{ flex: "1" }}>Travel.</span>
            </div>
            <div className="row" style={{ gap: "30px", alignItems: "baseline", padding: "22px 0", borderBottom: "1px solid var(--line)", flexWrap: "wrap" }}>
              <span className="small" style={{ width: "160px" }}>H1 · Sora 700</span>
              <span className="h1" style={{ flex: "1" }}>The digital engine</span>
            </div>
            <div className="row" style={{ gap: "30px", alignItems: "baseline", padding: "22px 0", borderBottom: "1px solid var(--line)", flexWrap: "wrap" }}>
              <span className="small" style={{ width: "160px" }}>H2 · Sora 700</span>
              <span className="h2" style={{ flex: "1" }}>Built for tourism</span>
            </div>
            <div className="row" style={{ gap: "30px", alignItems: "baseline", padding: "22px 0", borderBottom: "1px solid var(--line)", flexWrap: "wrap" }}>
              <span className="small" style={{ width: "160px" }}>H3 · Sora 600</span>
              <span className="h3" style={{ flex: "1" }}>Every inquiry, one inbox</span>
            </div>
            <div className="row" style={{ gap: "30px", alignItems: "baseline", padding: "22px 0", borderBottom: "1px solid var(--line)", flexWrap: "wrap" }}>
              <span className="small" style={{ width: "160px" }}>Lead · Inter 400</span>
              <span className="lead" style={{ flex: "1" }}>AI, websites and automation for travel.</span>
            </div>
            <div className="row" style={{ gap: "30px", alignItems: "baseline", padding: "22px 0", borderBottom: "1px solid var(--line)", flexWrap: "wrap" }}>
              <span className="small" style={{ width: "160px" }}>Small · Inter 400</span>
            </div>
          </div>
        </div>
        <div>
          <div className="col" style={{ gap: "22px", maxWidth: "600px" }}>
            <span className="eyebrow" data-r="">Components</span>
            <Split as="h2" className="h2">Buttons, chips and icons</Split>
          </div>
          <div className="row" style={{ gap: "14px", flexWrap: "wrap", marginTop: "40px" }}>
            <a className="btn p">
              {"Primary "}
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a className="btn g">Secondary</a>
            <a className="btn c">Marketing</a>
            <a className="btn w">On colour</a>
            <span className="pill">
              <span className="new">New</span>
              {"Pill link "}
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
            <span className="chip">Chip</span>
          </div>
          <div className="row" style={{ gap: "16px", flexWrap: "wrap", marginTop: "30px" }}>
            <div className="ico " title="inbox">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 12h-6l-2 3h-4l-2-3H2" />
                <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
              </svg>
            </div>
            <div className="ico cy" title="spark">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
                <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
              </svg>
            </div>
            <div className="ico co" title="route">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="6" cy="19" r="3" />
                <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
                <circle cx="18" cy="5" r="3" />
              </svg>
            </div>
            <div className="ico " title="kanban">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M8 7v7M12 7v4M16 7v9" />
              </svg>
            </div>
            <div className="ico cy" title="bus">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 6v6M15 6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" />
                <circle cx="7" cy="18" r="2" />
                <path d="M9 18h5" />
                <circle cx="16" cy="18" r="2" />
              </svg>
            </div>
            <div className="ico co" title="chart">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 3v18h18" />
                <path d="m19 9-5 5-4-4-3 3" />
              </svg>
            </div>
            <div className="ico " title="globe">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </div>
            <div className="ico cy" title="plane">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
              </svg>
            </div>
            <div className="ico co" title="hotel">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 21V7l9-4 9 4v14" />
                <path d="M9 21v-6h6v6M8 10h.01M12 10h.01M16 10h.01" />
              </svg>
            </div>
            <div className="ico " title="car">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 17h2v-4l-2-5H5L3 13v4h2" />
                <circle cx="7.5" cy="17.5" r="2" />
                <circle cx="16.5" cy="17.5" r="2" />
                <path d="M9.5 17.5h5" />
              </svg>
            </div>
            <div className="ico cy" title="leaf">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
              </svg>
            </div>
            <div className="ico co" title="food">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7" />
              </svg>
            </div>
          </div>
        </div>
        <div>
          <div className="col" style={{ gap: "22px", maxWidth: "800px" }}>
            <span className="eyebrow" data-r="">Motion</span>
            <Split as="h2" className="h2">Calm, physical, purposeful</Split>
          </div>
          <div className="grid3" style={{ marginTop: "40px" }}>
            <div className="dcard col" style={{ padding: "28px", gap: "10px" }} data-r="">
              <h3 className="h4">Rise in</h3>
              <p className="small">Headlines rise word by word; sections fade up as you scroll.</p>
            </div>
            <div className="dcard col" style={{ padding: "28px", gap: "10px" }} data-r="">
              <h3 className="h4">Live globe</h3>
              <p className="small">A real rotating globe links Sri Lanka to every market; drag to turn it.</p>
            </div>
            <div className="dcard col" style={{ padding: "28px", gap: "10px" }} data-r="">
              <h3 className="h4">Product reveal</h3>
              <p className="small">The Tourism OS screen tilts flat as it scrolls into view.</p>
            </div>
            <div className="dcard col" style={{ padding: "28px", gap: "10px" }} data-r="">
              <h3 className="h4">Scroll story</h3>
              <p className="small">Text lights up as you read; sticky panels change with each step.</p>
            </div>
            <div className="dcard col" style={{ padding: "28px", gap: "10px" }} data-r="">
              <h3 className="h4">Depth</h3>
              <p className="small">Cards tilt toward the pointer with a soft cyan spotlight.</p>
            </div>
            <div className="dcard col" style={{ padding: "28px", gap: "10px" }} data-r="">
              <h3 className="h4">Reduced motion</h3>
              <p className="small">All motion turns off for people who ask their device for less.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function DesignSystemPage() {
  return (
    <>
      <Intro />
      <Foundations />
    </>
  );
}
