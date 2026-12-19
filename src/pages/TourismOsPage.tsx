import { Link } from "react-router-dom";
import { CONTACT } from "../data/company";
import { asset } from "../lib/asset";
import { Split } from "../components/Split";
import { CtaSection } from "../components/CtaSection";
import { ClientLogos } from "../sections/ClientLogos";
import { WaIcon } from "../components/WhatsAppButton";


function Hero() {
  return (
    <section className="hero dark" style={{ padding: "160px 0 0", minHeight: "auto", overflow: "hidden", display: "block" }}>
      <div className="aurora">
        <i />
        <i />
        <i />
      </div>
      <div className="gridbg" />
      <div className="wrap col center" style={{ alignItems: "center", gap: "26px", position: "relative", zIndex: "2" }}>
        <span className="pill" data-r="" style={{ paddingRight: "16px" }}>
          <span className="new">Tourism OS</span>
          <span>by Trex Labs</span>
        </span>
        <Split as="h1" className="mega" style={{ maxWidth: "1150px" }}>
          {"Run your travel business on "}
          <span className="grad">autopilot.</span>
        </Split>
        <p className="lead" data-r="" data-d=".35" style={{ maxWidth: "700px" }}>
          The operating system for travel agencies, tour operators and DMCs. Every inquiry answered by AI, every itinerary built in minutes, every booking run from one place.
        </p>
        <div className="row" data-r="" data-d=".45" style={{ gap: "14px", flexWrap: "wrap", justifyContent: "center" }}>
          <Link to="/tourism-os#demo" className="btn p">
            {"Book a demo "}
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
          <Link to="/tourism-os#how" className="btn g">See how it works</Link>
        </div>
      </div>
      <div className="wrap stage" style={{ marginTop: "80px" }}>
        <div className="device island">
          <div className="scale-box" data-w="1120" data-h="660" style={{ aspectRatio: "1120 / 660" }}>
            <div className="inner">
              <div style={{ width: "1120px", height: "660px", borderRadius: "28px", padding: "10px", background: "linear-gradient(160deg,rgba(255,255,255,.18),rgba(255,255,255,.04))", border: "1px solid rgba(255,255,255,.16)", boxShadow: "0 60px 120px rgba(0,0,0,.55),0 0 0 1px rgba(18,226,240,.08),0 0 80px rgba(26,86,219,.35)" }}>
                <div style={{ width: "100%", height: "100%", borderRadius: "20px", background: "#071233", overflow: "hidden", display: "flex" }}>
                  <div className="col" style={{ width: "68px", flex: "none", alignItems: "center", gap: "10px", padding: "18px 0", borderRight: "1px solid rgba(255,255,255,.06)", background: "#050E29" }}>
                    <div className="tos-logo" title="Trex Labs">
                        <img src={asset("trex-mark-on-dark.webp")} alt="Trex Labs" width={30} height={30} />
                      </div>
                    <div style={{ width: "40px", height: "40px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(145deg,#1A56DB,#12E2F0)" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 12h-6l-2 3h-4l-2-3H2" />
                        <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
                      </svg>
                    </div>
                    <div style={{ width: "40px", height: "40px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6F82A8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="6" cy="19" r="3" />
                        <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
                        <circle cx="18" cy="5" r="3" />
                      </svg>
                    </div>
                    <div style={{ width: "40px", height: "40px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6F82A8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="4" width="18" height="18" rx="2" />
                        <path d="M16 2v4M8 2v4M3 10h18" />
                      </svg>
                    </div>
                    <div style={{ width: "40px", height: "40px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6F82A8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M8 6v6M15 6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" />
                        <circle cx="7" cy="18" r="2" />
                        <path d="M9 18h5" />
                        <circle cx="16" cy="18" r="2" />
                      </svg>
                    </div>
                    <div style={{ width: "40px", height: "40px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6F82A8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 3v18h18" />
                        <path d="m19 9-5 5-4-4-3 3" />
                      </svg>
                    </div>
                    <div style={{ width: "40px", height: "40px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6F82A8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                      </svg>
                    </div>
                  </div>
                  <div className="col" style={{ flex: "1" }}>
                    <div className="row" style={{ height: "58px", alignItems: "center", justifyContent: "space-between", padding: "0 22px", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                      <div className="row" style={{ gap: "10px", alignItems: "center" }}>
                        <span style={{ font: "700 15px/1 Sora", color: "#fff" }}>Tourism OS</span>
                        <span style={{ font: "600 10px/1 Inter", color: "#12E2F0", padding: "4px 8px", borderRadius: "6px", background: "rgba(18,226,240,.12)" }}>
                          AI ON
                        </span>
                          <span className="mk-lk">
                            <img src={asset("flag-lk.png")} alt="" width={16} height={11} />
                            Inbound · Sri Lanka
                          </span>
                      </div>
                      <div className="row" style={{ gap: "8px", alignItems: "center", width: "300px", height: "34px", borderRadius: "10px", background: "rgba(255,255,255,.05)", padding: "0 12px" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6F82A8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="11" cy="11" r="8" />
                          <path d="m21 21-4.3-4.3" />
                        </svg>
                        <span style={{ font: "400 12px/1 Inter", color: "#6F82A8" }}>Search guests, trips, bookings</span>
                      </div>
                      <div className="row" style={{ gap: "10px", alignItems: "center" }}>
                        <span style={{ width: "32px", height: "32px", borderRadius: "50%", background: "linear-gradient(135deg,#FF6B4A,#FFB27A)" }} />
                      </div>
                    </div>
                    <div className="row" style={{ flex: "1" }}>
                      <div className="col" style={{ width: "290px", flex: "none", padding: "16px 12px", gap: "4px", borderRight: "1px solid rgba(255,255,255,.06)" }}>
                        <div className="row" style={{ justifyContent: "space-between", alignItems: "center", padding: "0 6px 10px" }}>
                          <span style={{ font: "600 14px/1 Sora", color: "#fff" }}>Unified inbox</span>
                          <span style={{ font: "600 11px/1 Inter", color: "#fff", padding: "4px 8px", borderRadius: "999px", background: "#FF6B4A" }}>
                            24 new
                          </span>
                        </div>
                        <div style={{ padding: "12px 14px", borderRadius: "12px", background: "rgba(26,86,219,.22)", border: "1px solid rgba(61,123,255,.45)" }}>
                          <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
                            <span style={{ font: "600 13px/1 Inter", color: "#fff" }}>
                              {"Sarah Mitchell "}
                              <span style={{ color: "#6F82A8", fontWeight: "500" }}>· UK</span>
                            </span>
                            <span style={{ font: "500 11px/1 Inter", color: "#6F82A8" }}>2m</span>
                          </div>
                          <div className="row" style={{ gap: "8px", alignItems: "center", marginTop: "8px" }}>
                            <span style={{ font: "600 10px/1 Inter", color: "#25D366", padding: "4px 7px", borderRadius: "6px", background: "#25D36622" }}>
                              WhatsApp
                            </span>
                            <span style={{ font: "400 12px/1.2 Inter", color: "#9FB0D0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", width: "170px" }}>
                              7-day Sri Lanka tour for 2 in March?
                            </span>
                          </div>
                        </div>
                        <div style={{ padding: "12px 14px", borderRadius: "12px", border: "1px solid transparent" }}>
                          <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
                            <span style={{ font: "600 13px/1 Inter", color: "#fff" }}>
                              {"Daniel Kruger "}
                              <span style={{ color: "#6F82A8", fontWeight: "500" }}>· AU</span>
                            </span>
                            <span style={{ font: "500 11px/1 Inter", color: "#6F82A8" }}>8m</span>
                          </div>
                          <div className="row" style={{ gap: "8px", alignItems: "center", marginTop: "8px" }}>
                            <span style={{ font: "600 10px/1 Inter", color: "#3D7BFF", padding: "4px 7px", borderRadius: "6px", background: "#3D7BFF22" }}>
                              Email
                            </span>
                            <span style={{ font: "400 12px/1.2 Inter", color: "#9FB0D0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", width: "170px" }}>
                              Can you add a safari at Yala?
                            </span>
                          </div>
                        </div>
                        <div style={{ padding: "12px 14px", borderRadius: "12px", border: "1px solid transparent" }}>
                          <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
                            <span style={{ font: "600 13px/1 Inter", color: "#fff" }}>
                              {"Aiko Tanaka "}
                              <span style={{ color: "#6F82A8", fontWeight: "500" }}>· JP</span>
                            </span>
                            <span style={{ font: "500 11px/1 Inter", color: "#6F82A8" }}>15m</span>
                          </div>
                          <div className="row" style={{ gap: "8px", alignItems: "center", marginTop: "8px" }}>
                            <span style={{ font: "600 10px/1 Inter", color: "#12E2F0", padding: "4px 7px", borderRadius: "6px", background: "#12E2F022" }}>
                              Web form
                            </span>
                            <span style={{ font: "400 12px/1.2 Inter", color: "#9FB0D0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", width: "170px" }}>
                              Family trip, 4 pax, Ella and the south coast
                            </span>
                          </div>
                        </div>
                        <div style={{ padding: "12px 14px", borderRadius: "12px", border: "1px solid transparent" }}>
                          <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
                            <span style={{ font: "600 13px/1 Inter", color: "#fff" }}>
                              {"Liam O’Connor "}
                              <span style={{ color: "#6F82A8", fontWeight: "500" }}>· NZ</span>
                            </span>
                            <span style={{ font: "500 11px/1 Inter", color: "#6F82A8" }}>32m</span>
                          </div>
                          <div className="row" style={{ gap: "8px", alignItems: "center", marginTop: "8px" }}>
                            <span style={{ font: "600 10px/1 Inter", color: "#E1306C", padding: "4px 7px", borderRadius: "6px", background: "#E1306C22" }}>
                              Instagram
                            </span>
                            <span style={{ font: "400 12px/1.2 Inter", color: "#9FB0D0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", width: "170px" }}>
                              Airport pickup from CMB on Friday
                            </span>
                          </div>
                        </div>
                        <div style={{ padding: "12px 14px", borderRadius: "12px", border: "1px solid transparent" }}>
                          <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
                            <span style={{ font: "600 13px/1 Inter", color: "#fff" }}>
                              {"Priya Shah "}
                              <span style={{ color: "#6F82A8", fontWeight: "500" }}>· IN</span>
                            </span>
                            <span style={{ font: "500 11px/1 Inter", color: "#6F82A8" }}>1h</span>
                          </div>
                          <div className="row" style={{ gap: "8px", alignItems: "center", marginTop: "8px" }}>
                            <span style={{ font: "600 10px/1 Inter", color: "#25D366", padding: "4px 7px", borderRadius: "6px", background: "#25D36622" }}>
                              WhatsApp
                            </span>
                            <span style={{ font: "400 12px/1.2 Inter", color: "#9FB0D0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", width: "170px" }}>
                              Honeymoon package, 6 nights
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="col" style={{ flex: "1", padding: "18px 20px", gap: "14px", borderRight: "1px solid rgba(255,255,255,.06)" }}>
                        <div className="row" style={{ gap: "10px", alignItems: "center" }}>
                          <span style={{ width: "34px", height: "34px", borderRadius: "50%", background: "linear-gradient(135deg,#3D7BFF,#12E2F0)", font: "700 12px/34px Sora", color: "#fff", textAlign: "center" }}>
                            SM
                          </span>
                          <div className="col" style={{ gap: "3px" }}>
                            <span style={{ font: "600 13px/1 Inter", color: "#fff" }}>Sarah Mitchell</span>
                            <span style={{ font: "400 11px/1 Inter", color: "#6F82A8" }}>London, UK · via WhatsApp</span>
                          </div>
                        </div>
                        <div style={{ alignSelf: "flex-start", maxWidth: "260px", padding: "12px 14px", borderRadius: "14px 14px 14px 4px", background: "rgba(255,255,255,.07)", font: "400 13px/1.45 Inter", color: "#DDE6F7" }}>
                          Hi! We're two adults looking at a 7-day Sri Lanka tour in March. Culture, a safari and the Ella train. What would it cost?
                        </div>
                        <div style={{ alignSelf: "flex-end", maxWidth: "290px", padding: "1px", borderRadius: "14px 14px 4px 14px", background: "linear-gradient(135deg,#1A56DB,#12E2F0)" }}>
                          <div style={{ padding: "12px 14px", borderRadius: "13px 13px 3px 13px", background: "#0B1B4A", font: "400 13px/1.45 Inter", color: "#fff" }}>
                            Hi Sarah! Here's a 7-day Grand Tour with Sigiriya, Kandy, the Ella train and a Yala safari. Your itinerary and quote are attached.
                          </div>
                        </div>
                        <div className="row" style={{ alignSelf: "flex-end", gap: "6px", alignItems: "center" }}>
                          <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
                            <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
                          </svg>
                          <span style={{ font: "500 11px/1 Inter", color: "#12E2F0" }}>
                            AI auto-reply · sent in 4 sec · in English
                          </span>
                        </div>
                        <div style={{ alignSelf: "flex-end", width: "250px", padding: "12px", borderRadius: "12px", background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.08)" }} className="row">
                          <div className="row" style={{ gap: "10px", alignItems: "center" }}>
                            <div style={{ width: "34px", height: "40px", borderRadius: "6px", background: "#FF6B4A", font: "700 9px/40px Inter", color: "#fff", textAlign: "center" }}>
                              PDF
                            </div>
                            <div className="col" style={{ gap: "4px" }}>
                              <span style={{ font: "600 12px/1 Inter", color: "#fff" }}>Grand-Tour-Sarah.pdf</span>
                              <span style={{ font: "400 11px/1 Inter", color: "#6F82A8" }}>Itinerary + quote · 7 days</span>
                            </div>
                          </div>
                        </div>
                        <div style={{ marginTop: "auto", height: "44px", borderRadius: "12px", background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.08)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 8px 0 14px" }}>
                          <span style={{ font: "400 12px/1 Inter", color: "#6F82A8" }}>Reply or let AI handle it…</span>
                          <span style={{ width: "30px", height: "30px", borderRadius: "9px", background: "#1A56DB", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                          </span>
                        </div>
                      </div>
                      <div className="col" style={{ width: "300px", flex: "none", padding: "18px 18px", gap: "8px" }}>
                        <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
                          <span style={{ font: "600 14px/1 Sora", color: "#fff" }}>Itinerary builder</span>
                          <span style={{ font: "500 11px/1 Inter", color: "#12E2F0" }}>Drag to reorder</span>
                        </div>
                        <div className="col">
                          <div className="row" style={{ gap: "12px", alignItems: "flex-start", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                            <span style={{ width: "30px", height: "30px", flex: "none", borderRadius: "9px", background: "rgba(18,226,240,.12)", border: "1px solid rgba(18,226,240,.3)", font: "700 11px/30px Sora", color: "#12E2F0", textAlign: "center" }}>
                              1
                            </span>
                            <div className="col" style={{ gap: "4px" }}>
                              <span style={{ font: "600 13px/1.2 Inter", color: "#fff" }}>Arrive Colombo · Negombo beach</span>
                              <span style={{ font: "400 11px/1 Inter", color: "#6F82A8" }}>Transfer + hotel</span>
                            </div>
                          </div>
                          <div className="row" style={{ gap: "12px", alignItems: "flex-start", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                            <span style={{ width: "30px", height: "30px", flex: "none", borderRadius: "9px", background: "rgba(18,226,240,.12)", border: "1px solid rgba(18,226,240,.3)", font: "700 11px/30px Sora", color: "#12E2F0", textAlign: "center" }}>
                              2
                            </span>
                            <div className="col" style={{ gap: "4px" }}>
                              <span style={{ font: "600 13px/1.2 Inter", color: "#fff" }}>Sigiriya & Dambulla</span>
                              <span style={{ font: "400 11px/1 Inter", color: "#6F82A8" }}>Rock fortress, cave temple</span>
                            </div>
                          </div>
                          <div className="row" style={{ gap: "12px", alignItems: "flex-start", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                            <span style={{ width: "30px", height: "30px", flex: "none", borderRadius: "9px", background: "rgba(18,226,240,.12)", border: "1px solid rgba(18,226,240,.3)", font: "700 11px/30px Sora", color: "#12E2F0", textAlign: "center" }}>
                              3
                            </span>
                            <div className="col" style={{ gap: "4px" }}>
                              <span style={{ font: "600 13px/1.2 Inter", color: "#fff" }}>Kandy</span>
                              <span style={{ font: "400 11px/1 Inter", color: "#6F82A8" }}>Temple of the Tooth, dance show</span>
                            </div>
                          </div>
                          <div className="row" style={{ gap: "12px", alignItems: "flex-start", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                            <span style={{ width: "30px", height: "30px", flex: "none", borderRadius: "9px", background: "rgba(18,226,240,.12)", border: "1px solid rgba(18,226,240,.3)", font: "700 11px/30px Sora", color: "#12E2F0", textAlign: "center" }}>
                              4
                            </span>
                            <div className="col" style={{ gap: "4px" }}>
                              <span style={{ font: "600 13px/1.2 Inter", color: "#fff" }}>Nuwara Eliya → Ella</span>
                              <span style={{ font: "400 11px/1 Inter", color: "#6F82A8" }}>Scenic train ride</span>
                            </div>
                          </div>
                          <div className="row" style={{ gap: "12px", alignItems: "flex-start", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                            <span style={{ width: "30px", height: "30px", flex: "none", borderRadius: "9px", background: "rgba(18,226,240,.12)", border: "1px solid rgba(18,226,240,.3)", font: "700 11px/30px Sora", color: "#12E2F0", textAlign: "center" }}>
                              5
                            </span>
                            <div className="col" style={{ gap: "4px" }}>
                              <span style={{ font: "600 13px/1.2 Inter", color: "#fff" }}>Yala National Park</span>
                              <span style={{ font: "400 11px/1 Inter", color: "#6F82A8" }}>Jeep safari</span>
                            </div>
                          </div>
                          <div className="row" style={{ gap: "12px", alignItems: "flex-start", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                            <span style={{ width: "30px", height: "30px", flex: "none", borderRadius: "9px", background: "rgba(18,226,240,.12)", border: "1px solid rgba(18,226,240,.3)", font: "700 11px/30px Sora", color: "#12E2F0", textAlign: "center" }}>
                              6–7
                            </span>
                            <div className="col" style={{ gap: "4px" }}>
                              <span style={{ font: "600 13px/1.2 Inter", color: "#fff" }}>Galle & Mirissa</span>
                              <span style={{ font: "400 11px/1 Inter", color: "#6F82A8" }}>Fort walk, whale watching</span>
                            </div>
                          </div>
                        </div>
                        <div className="row" style={{ gap: "8px", marginTop: "6px" }}>
                          <div className="col" style={{ flex: "1", padding: "10px", borderRadius: "10px", background: "rgba(255,255,255,.05)" }}>
                            <span style={{ font: "500 10px/1 Inter", color: "#6F82A8" }}>New</span>
                            <span style={{ font: "700 18px/1.3 Sora", color: "#fff" }}>24</span>
                          </div>
                          <div className="col" style={{ flex: "1", padding: "10px", borderRadius: "10px", background: "rgba(255,255,255,.05)" }}>
                            <span style={{ font: "500 10px/1 Inter", color: "#6F82A8" }}>Quoted</span>
                            <span style={{ font: "700 18px/1.3 Sora", color: "#fff" }}>12</span>
                          </div>
                          <div className="col" style={{ flex: "1", padding: "10px", borderRadius: "10px", background: "rgba(18,226,240,.10)" }}>
                            <span style={{ font: "500 10px/1 Inter", color: "#12E2F0" }}>Confirmed</span>
                            <span style={{ font: "700 18px/1.3 Sora", color: "#fff" }}>8</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div style={{ height: "80px" }} />
    </section>
  );
}

function Channels() {
  return (
    <section className="dark" style={{ padding: "20px 0 80px" }}>
      <div className="wrap col center" style={{ alignItems: "center", gap: "22px" }}>
        <span className="small" style={{ letterSpacing: ".14em", textTransform: "uppercase", fontWeight: "600" }}>
          Every channel, one inbox
        </span>
        <div className="row" style={{ gap: "12px", flexWrap: "wrap", justifyContent: "center" }} data-r="">
          <span className="chip" style={{ height: "46px", padding: "0 20px", fontSize: "15px" }}>
            <i style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#25D366" }} />
            WhatsApp
          </span>
          <span className="chip" style={{ height: "46px", padding: "0 20px", fontSize: "15px" }}>
            <i style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#3D7BFF" }} />
            Email
          </span>
          <span className="chip" style={{ height: "46px", padding: "0 20px", fontSize: "15px" }}>
            <i style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#12E2F0" }} />
            Web chat
          </span>
          <span className="chip" style={{ height: "46px", padding: "0 20px", fontSize: "15px" }}>
            <i style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#1877F2" }} />
            Facebook
          </span>
          <span className="chip" style={{ height: "46px", padding: "0 20px", fontSize: "15px" }}>
            <i style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#E1306C" }} />
            Instagram
          </span>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="dark sect" id="how">
      <div className="wrap">
        <div className="col" style={{ gap: "22px", maxWidth: "820px" }}>
          <span className="eyebrow" data-r="">How it works</span>
          <Split as="h2" className="h2">Six tools. One operating system.</Split>
        </div>
        <div className="story os" data-story="" data-globe-scope="" style={{ marginTop: "30px" }}>
          <div className="steps">
            <div>
              <span className="eyebrow">Unified inbox</span>
              <h3 className="h2" style={{ fontSize: "clamp(32px,3.6vw,54px)" }}>Every channel. One inbox.</h3>
              <p className="lead" style={{ maxWidth: "480px" }}>
                WhatsApp, email, web chat, Facebook and Instagram arrive in one place, assigned to the right person on your team.
              </p>
              <div className="pn-m island">
                <div className="glass col" style={{ borderRadius: "28px", padding: "28px", gap: "14px", height: "100%" }}>
                  <div className="row" style={{ justifyContent: "space-between" }}>
                    <span className="h4">Unified inbox</span>
                    <span className="chip" style={{ height: "26px", background: "#FF6B4A", color: "#fff", border: "0" }}>
                      24 new
                    </span>
                  </div>
                  <div className="row" style={{ gap: "12px", alignItems: "center", padding: "12px 14px", borderRadius: "14px", background: "rgba(26,86,219,.25)", border: "1px solid rgba(61,123,255,.5)" }}>
                    <span className="av" style={{ width: "38px", height: "38px", fontSize: "12px", lineHeight: "38px" }}>SM</span>
                    <div className="col" style={{ flex: "1" }}>
                      <b style={{ fontSize: "14px", fontWeight: "600" }}>
                        {"Sarah Mitchell "}
                        <span className="small">· UK</span>
                      </b>
                      <span className="small" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        7-day Sri Lanka tour for 2 in March?
                      </span>
                    </div>
                    <span className="chip" style={{ height: "24px", fontSize: "11px", color: "#25D366" }}>WhatsApp</span>
                  </div>
                  <div className="row" style={{ gap: "12px", alignItems: "center", padding: "12px 14px", borderRadius: "14px", background: "rgba(255,255,255,.03)" }}>
                    <span className="av" style={{ width: "38px", height: "38px", fontSize: "12px", lineHeight: "38px" }}>DK</span>
                    <div className="col" style={{ flex: "1" }}>
                      <b style={{ fontSize: "14px", fontWeight: "600" }}>{"Daniel Kruger "}<span className="small">· AU</span></b>
                      <span className="small" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        Can you add a safari at Yala?
                      </span>
                    </div>
                    <span className="chip" style={{ height: "24px", fontSize: "11px", color: "#7FA8FF" }}>Email</span>
                  </div>
                  <div className="row" style={{ gap: "12px", alignItems: "center", padding: "12px 14px", borderRadius: "14px", background: "rgba(255,255,255,.03)" }}>
                    <span className="av" style={{ width: "38px", height: "38px", fontSize: "12px", lineHeight: "38px" }}>AT</span>
                    <div className="col" style={{ flex: "1" }}>
                      <b style={{ fontSize: "14px", fontWeight: "600" }}>{"Aiko Tanaka "}<span className="small">· JP</span></b>
                      <span className="small" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        Family trip, 4 people, Ella and the south
                      </span>
                    </div>
                    <span className="chip" style={{ height: "24px", fontSize: "11px", color: "#12E2F0" }}>Web chat</span>
                  </div>
                  <div className="row" style={{ gap: "12px", alignItems: "center", padding: "12px 14px", borderRadius: "14px", background: "rgba(255,255,255,.03)" }}>
                    <span className="av" style={{ width: "38px", height: "38px", fontSize: "12px", lineHeight: "38px" }}>LO</span>
                    <div className="col" style={{ flex: "1" }}>
                      <b style={{ fontSize: "14px", fontWeight: "600" }}>{"Liam O’Connor "}<span className="small">· NZ</span></b>
                      <span className="small" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        Airport pickup from CMB on Friday
                      </span>
                    </div>
                    <span className="chip" style={{ height: "24px", fontSize: "11px", color: "#FF7AA8" }}>Instagram</span>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <span className="eyebrow">AI auto-reply</span>
              <h3 className="h2" style={{ fontSize: "clamp(32px,3.6vw,54px)" }}>Answers in seconds, in their language.</h3>
              <p className="lead" style={{ maxWidth: "480px" }}>
                Tourism OS replies to every guest around the clock, in the language they wrote in, and drafts the quote for you to approve.
              </p>
              <div className="pn-m island">
                <div className="glass col" style={{ borderRadius: "28px", padding: "28px", gap: "14px", height: "100%" }}>
                  <span className="h4">AI auto-reply</span>
                  <div style={{ alignSelf: "flex-start", maxWidth: "80%", padding: "14px 16px", borderRadius: "18px 18px 18px 6px", background: "rgba(255,255,255,.08)", fontSize: "15px" }}>
                    Hallo! Wir sind zwei Erwachsene und möchten im März 7 Tage Sri Lanka erleben. Was kostet das?
                  </div>
                  <div style={{ alignSelf: "flex-end", maxWidth: "84%", padding: "1px", borderRadius: "18px 18px 6px 18px", background: "linear-gradient(135deg,#1A56DB,#12E2F0)" }}>
                    <div style={{ padding: "14px 16px", borderRadius: "17px 17px 5px 17px", background: "#0B1B4A", fontSize: "15px" }}>
                      Hallo! Hier ist Ihre 7-tägige Rundreise mit Sigiriya, Kandy, der Zugfahrt nach Ella und einer Safari im Yala. Reiseplan und Angebot sind angehängt.
                    </div>
                  </div>
                  <div className="row" style={{ alignSelf: "flex-end", gap: "8px", alignItems: "center", color: "#12E2F0", fontSize: "13px", fontWeight: "500" }}>
                    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
                      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
                    </svg>
                    {" Sent in 4 sec · replied in German"}
                  </div>
                  <div className="row" style={{ gap: "8px", flexWrap: "wrap", marginTop: "auto" }}>
                    <span className="chip">English</span>
                    <span className="chip">Deutsch</span>
                    <span className="chip">Français</span>
                    <span className="chip">Italiano</span>
                    <span className="chip">Español</span>
                    <span className="chip">中文</span>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <span className="eyebrow">Itinerary builder</span>
              <h3 className="h2" style={{ fontSize: "clamp(32px,3.6vw,54px)" }}>Build a dream trip in minutes.</h3>
              <p className="lead" style={{ maxWidth: "480px" }}>
                Drag days, hotels, transfers and activities into a branded itinerary, then send it as a PDF or a link.
              </p>
              <div className="pn-m island">
                <div className="glass col" style={{ borderRadius: "28px", padding: "28px", gap: "14px", height: "100%" }}>
                  <div className="row" style={{ justifyContent: "space-between" }}>
                    <span className="h4">Grand Tour · 7 days</span>
                    <span className="chip" style={{ height: "26px" }}>Drag to reorder</span>
                  </div>
                  <div className="row" style={{ gap: "14px", alignItems: "center", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,.07)" }}>
                    <span style={{ width: "34px", height: "34px", flex: "none", borderRadius: "10px", background: "rgba(18,226,240,.12)", border: "1px solid rgba(18,226,240,.3)", color: "#12E2F0", font: "700 12px/34px Sora", textAlign: "center" }}>
                      1
                    </span>
                    <div className="col">
                      <b style={{ fontWeight: "600", fontSize: "15px" }}>Arrive Colombo · Negombo</b>
                      <span className="small">Transfer and beach hotel</span>
                    </div>
                    <span style={{ marginLeft: "auto", color: "#6F82A8" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m12 2 10 5-10 5L2 7z" />
                        <path d="m2 17 10 5 10-5M2 12l10 5 10-5" />
                      </svg>
                    </span>
                  </div>
                  <div className="row" style={{ gap: "14px", alignItems: "center", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,.07)" }}>
                    <span style={{ width: "34px", height: "34px", flex: "none", borderRadius: "10px", background: "rgba(18,226,240,.12)", border: "1px solid rgba(18,226,240,.3)", color: "#12E2F0", font: "700 12px/34px Sora", textAlign: "center" }}>
                      2
                    </span>
                    <div className="col">
                      <b style={{ fontWeight: "600", fontSize: "15px" }}>Sigiriya & Dambulla</b>
                      <span className="small">Rock fortress, cave temple</span>
                    </div>
                    <span style={{ marginLeft: "auto", color: "#6F82A8" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m12 2 10 5-10 5L2 7z" />
                        <path d="m2 17 10 5 10-5M2 12l10 5 10-5" />
                      </svg>
                    </span>
                  </div>
                  <div className="row" style={{ gap: "14px", alignItems: "center", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,.07)" }}>
                    <span style={{ width: "34px", height: "34px", flex: "none", borderRadius: "10px", background: "rgba(18,226,240,.12)", border: "1px solid rgba(18,226,240,.3)", color: "#12E2F0", font: "700 12px/34px Sora", textAlign: "center" }}>
                      3
                    </span>
                    <div className="col">
                      <b style={{ fontWeight: "600", fontSize: "15px" }}>Kandy</b>
                      <span className="small">Temple of the Tooth</span>
                    </div>
                    <span style={{ marginLeft: "auto", color: "#6F82A8" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m12 2 10 5-10 5L2 7z" />
                        <path d="m2 17 10 5 10-5M2 12l10 5 10-5" />
                      </svg>
                    </span>
                  </div>
                  <div className="row" style={{ gap: "14px", alignItems: "center", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,.07)" }}>
                    <span style={{ width: "34px", height: "34px", flex: "none", borderRadius: "10px", background: "rgba(18,226,240,.12)", border: "1px solid rgba(18,226,240,.3)", color: "#12E2F0", font: "700 12px/34px Sora", textAlign: "center" }}>
                      4
                    </span>
                    <div className="col">
                      <b style={{ fontWeight: "600", fontSize: "15px" }}>Ella</b>
                      <span className="small">Scenic train ride</span>
                    </div>
                    <span style={{ marginLeft: "auto", color: "#6F82A8" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m12 2 10 5-10 5L2 7z" />
                        <path d="m2 17 10 5 10-5M2 12l10 5 10-5" />
                      </svg>
                    </span>
                  </div>
                  <div className="row" style={{ gap: "14px", alignItems: "center", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,.07)" }}>
                    <span style={{ width: "34px", height: "34px", flex: "none", borderRadius: "10px", background: "rgba(18,226,240,.12)", border: "1px solid rgba(18,226,240,.3)", color: "#12E2F0", font: "700 12px/34px Sora", textAlign: "center" }}>
                      5
                    </span>
                    <div className="col">
                      <b style={{ fontWeight: "600", fontSize: "15px" }}>Yala</b>
                      <span className="small">Jeep safari</span>
                    </div>
                    <span style={{ marginLeft: "auto", color: "#6F82A8" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m12 2 10 5-10 5L2 7z" />
                        <path d="m2 17 10 5 10-5M2 12l10 5 10-5" />
                      </svg>
                    </span>
                  </div>
                  <div className="row" style={{ gap: "10px", marginTop: "auto" }}>
                    <span className="btn p sm">Send as PDF</span>
                    <span className="btn g sm">Share link</span>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <span className="eyebrow">Quotes & bookings</span>
              <h3 className="h2" style={{ fontSize: "clamp(32px,3.6vw,54px)" }}>From first hello to five-star review.</h3>
              <p className="lead" style={{ maxWidth: "480px" }}>
                One pipeline shows every lead as it moves from new to quoted, confirmed, travelling and reviewed.
              </p>
              <div className="pn-m island">
                <div className="glass col" style={{ borderRadius: "28px", padding: "28px", gap: "14px", height: "100%" }}>
                  <span className="h4">Quotes & bookings</span>
                  <div className="row kan" style={{ gap: "10px", flex: "1" }}>
                    <div className="col" style={{ flex: "1", gap: "10px", padding: "12px", borderRadius: "16px", background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)" }}>
                      <div className="row" style={{ justifyContent: "space-between" }}>
                        <b style={{ fontSize: "13px", fontWeight: "600" }}>New</b>
                        <span className="small">24</span>
                      </div>
                      <div style={{ padding: "10px", borderRadius: "10px", background: "rgba(255,255,255,.06)", fontSize: "12.5px" }}>
                        Sarah · 7 days
                      </div>
                      <div style={{ padding: "10px", borderRadius: "10px", background: "rgba(255,255,255,.06)", fontSize: "12.5px" }}>
                        Aiko · 4 pax
                      </div>
                    </div>
                    <div className="col" style={{ flex: "1", gap: "10px", padding: "12px", borderRadius: "16px", background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)" }}>
                      <div className="row" style={{ justifyContent: "space-between" }}>
                        <b style={{ fontSize: "13px", fontWeight: "600" }}>Quoted</b>
                        <span className="small">12</span>
                      </div>
                      <div style={{ padding: "10px", borderRadius: "10px", background: "rgba(255,255,255,.06)", fontSize: "12.5px" }}>
                        Daniel · Yala add-on
                      </div>
                      <div style={{ padding: "10px", borderRadius: "10px", background: "rgba(255,255,255,.06)", fontSize: "12.5px" }}>
                        Priya · Honeymoon
                      </div>
                    </div>
                    <div className="col" style={{ flex: "1", gap: "10px", padding: "12px", borderRadius: "16px", background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)" }}>
                      <div className="row" style={{ justifyContent: "space-between" }}>
                        <b style={{ fontSize: "13px", fontWeight: "600" }}>Confirmed</b>
                        <span className="small">8</span>
                      </div>
                      <div style={{ padding: "10px", borderRadius: "10px", background: "rgba(255,255,255,.06)", fontSize: "12.5px" }}>
                        Liam · Airport pickup
                      </div>
                    </div>
                    <div className="col" style={{ flex: "1", gap: "10px", padding: "12px", borderRadius: "16px", background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)" }}>
                      <div className="row" style={{ justifyContent: "space-between" }}>
                        <b style={{ fontSize: "13px", fontWeight: "600" }}>Travelling</b>
                        <span className="small">5</span>
                      </div>
                      <div style={{ padding: "10px", borderRadius: "10px", background: "rgba(255,255,255,.06)", fontSize: "12.5px" }}>
                        Müller family
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <span className="eyebrow">Operations</span>
              <h3 className="h2" style={{ fontSize: "clamp(32px,3.6vw,54px)" }}>Drivers, guides and hotels, in sync.</h3>
              <p className="lead" style={{ maxWidth: "480px" }}>
                Schedule vehicles, guides and suppliers, track confirmations and payments, and never miss a pickup.
              </p>
              <div className="pn-m island">
                <div className="glass col" style={{ borderRadius: "28px", padding: "28px", gap: "14px", height: "100%" }}>
                  <div className="row" style={{ justifyContent: "space-between" }}>
                    <span className="h4">Today’s operations</span>
                    <span className="small">Sample data</span>
                  </div>
                  <div className="row" style={{ gap: "14px", alignItems: "center", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,.07)" }}>
                    <span className="small" style={{ width: "52px" }}>06:30</span>
                    <div className="col" style={{ flex: "1" }}>
                      <b style={{ fontWeight: "600", fontSize: "15px" }}>Airport pickup · CMB</b>
                      <span className="small">Driver Kasun · Van 14</span>
                    </div>
                    <span className="chip" style={{ height: "26px", fontSize: "12px", color: "#12E2F0" }}>Confirmed</span>
                  </div>
                  <div className="row" style={{ gap: "14px", alignItems: "center", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,.07)" }}>
                    <span className="small" style={{ width: "52px" }}>09:00</span>
                    <div className="col" style={{ flex: "1" }}>
                      <b style={{ fontWeight: "600", fontSize: "15px" }}>Kandy city tour</b>
                      <span className="small">Guide Nimal</span>
                    </div>
                    <span className="chip" style={{ height: "26px", fontSize: "12px", color: "#12E2F0" }}>Confirmed</span>
                  </div>
                  <div className="row" style={{ gap: "14px", alignItems: "center", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,.07)" }}>
                    <span className="small" style={{ width: "52px" }}>13:00</span>
                    <div className="col" style={{ flex: "1" }}>
                      <b style={{ fontWeight: "600", fontSize: "15px" }}>Hotel check-in · Kandy</b>
                      <span className="small">Room 2 × double</span>
                    </div>
                    <span className="chip" style={{ height: "26px", fontSize: "12px", color: "#12E2F0" }}>Confirmed</span>
                  </div>
                  <div className="row" style={{ gap: "14px", alignItems: "center", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,.07)" }}>
                    <span className="small" style={{ width: "52px" }}>15:30</span>
                    <div className="col" style={{ flex: "1" }}>
                      <b style={{ fontWeight: "600", fontSize: "15px" }}>Yala safari jeep</b>
                      <span className="small">Supplier awaiting reply</span>
                    </div>
                    <span className="chip" style={{ height: "26px", fontSize: "12px", color: "#FFB27A" }}>Pending</span>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <span className="eyebrow">Insights</span>
              <h3 className="h2" style={{ fontSize: "clamp(32px,3.6vw,54px)" }}>Know what’s working.</h3>
              <p className="lead" style={{ maxWidth: "480px" }}>
                See response time, conversion and revenue live, by channel, market and team member.
              </p>
              <div className="pn-m island">
                <div className="glass col" style={{ borderRadius: "28px", padding: "28px", gap: "14px", height: "100%" }}>
                  <div className="row" style={{ justifyContent: "space-between" }}>
                    <span className="h4">Insights</span>
                  </div>
                  <div className="row" style={{ gap: "10px", flexWrap: "wrap" }}>
                    <div className="col" style={{ flex: "1", minWidth: "120px", padding: "14px", borderRadius: "14px", background: "rgba(255,255,255,.04)" }}>
                      <span className="small">Reply time</span>
                      <span className="d" style={{ fontSize: "28px" }}>4 sec</span>
                    </div>
                    <div className="col" style={{ flex: "1", minWidth: "120px", padding: "14px", borderRadius: "14px", background: "rgba(255,255,255,.04)" }}>
                      <span className="small">Conversion</span>
                      <span className="d" style={{ fontSize: "28px" }}>32%</span>
                    </div>
                    <div className="col" style={{ flex: "1", minWidth: "120px", padding: "14px", borderRadius: "14px", background: "rgba(255,255,255,.04)" }}>
                      <span className="small">Bookings</span>
                      <span className="d" style={{ fontSize: "28px" }}>+18%</span>
                    </div>
                  </div>
                  <div className="row" style={{ gap: "8px", alignItems: "flex-end", flex: "1", minHeight: "140px" }}>
                    <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "30%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.2))" }} />
                    <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "38%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.2))" }} />
                    <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "35%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.2))" }} />
                    <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "48%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.2))" }} />
                    <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "44%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.2))" }} />
                    <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "52%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.2))" }} />
                    <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "58%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.2))" }} />
                    <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "55%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.2))" }} />
                    <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "66%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.2))" }} />
                    <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "70%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.2))" }} />
                    <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "74%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.2))" }} />
                    <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "90%", background: "linear-gradient(180deg,#12E2F0,rgba(26,86,219,.2))" }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="pin">
            <div className="panel-stack">
              <div className="pn island">
                <div className="glass col" style={{ borderRadius: "28px", padding: "28px", gap: "14px", height: "100%" }}>
                  <div className="row" style={{ justifyContent: "space-between" }}>
                    <span className="h4">Unified inbox</span>
                    <span className="chip" style={{ height: "26px", background: "#FF6B4A", color: "#fff", border: "0" }}>
                      24 new
                    </span>
                  </div>
                  <div className="row" style={{ gap: "12px", alignItems: "center", padding: "12px 14px", borderRadius: "14px", background: "rgba(26,86,219,.25)", border: "1px solid rgba(61,123,255,.5)" }}>
                    <span className="av" style={{ width: "38px", height: "38px", fontSize: "12px", lineHeight: "38px" }}>SM</span>
                    <div className="col" style={{ flex: "1" }}>
                      <b style={{ fontSize: "14px", fontWeight: "600" }}>
                        {"Sarah Mitchell "}
                        <span className="small">· UK</span>
                      </b>
                      <span className="small" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        7-day Sri Lanka tour for 2 in March?
                      </span>
                    </div>
                    <span className="chip" style={{ height: "24px", fontSize: "11px", color: "#25D366" }}>WhatsApp</span>
                  </div>
                  <div className="row" style={{ gap: "12px", alignItems: "center", padding: "12px 14px", borderRadius: "14px", background: "rgba(255,255,255,.03)" }}>
                    <span className="av" style={{ width: "38px", height: "38px", fontSize: "12px", lineHeight: "38px" }}>DK</span>
                    <div className="col" style={{ flex: "1" }}>
                      <b style={{ fontSize: "14px", fontWeight: "600" }}>{"Daniel Kruger "}<span className="small">· AU</span></b>
                      <span className="small" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        Can you add a safari at Yala?
                      </span>
                    </div>
                    <span className="chip" style={{ height: "24px", fontSize: "11px", color: "#7FA8FF" }}>Email</span>
                  </div>
                  <div className="row" style={{ gap: "12px", alignItems: "center", padding: "12px 14px", borderRadius: "14px", background: "rgba(255,255,255,.03)" }}>
                    <span className="av" style={{ width: "38px", height: "38px", fontSize: "12px", lineHeight: "38px" }}>AT</span>
                    <div className="col" style={{ flex: "1" }}>
                      <b style={{ fontSize: "14px", fontWeight: "600" }}>{"Aiko Tanaka "}<span className="small">· JP</span></b>
                      <span className="small" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        Family trip, 4 people, Ella and the south
                      </span>
                    </div>
                    <span className="chip" style={{ height: "24px", fontSize: "11px", color: "#12E2F0" }}>Web chat</span>
                  </div>
                  <div className="row" style={{ gap: "12px", alignItems: "center", padding: "12px 14px", borderRadius: "14px", background: "rgba(255,255,255,.03)" }}>
                    <span className="av" style={{ width: "38px", height: "38px", fontSize: "12px", lineHeight: "38px" }}>LO</span>
                    <div className="col" style={{ flex: "1" }}>
                      <b style={{ fontSize: "14px", fontWeight: "600" }}>{"Liam O’Connor "}<span className="small">· NZ</span></b>
                      <span className="small" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        Airport pickup from CMB on Friday
                      </span>
                    </div>
                    <span className="chip" style={{ height: "24px", fontSize: "11px", color: "#FF7AA8" }}>Instagram</span>
                  </div>
                </div>
              </div>
              <div className="pn island">
                <div className="glass col" style={{ borderRadius: "28px", padding: "28px", gap: "14px", height: "100%" }}>
                  <span className="h4">AI auto-reply</span>
                  <div style={{ alignSelf: "flex-start", maxWidth: "80%", padding: "14px 16px", borderRadius: "18px 18px 18px 6px", background: "rgba(255,255,255,.08)", fontSize: "15px" }}>
                    Hallo! Wir sind zwei Erwachsene und möchten im März 7 Tage Sri Lanka erleben. Was kostet das?
                  </div>
                  <div style={{ alignSelf: "flex-end", maxWidth: "84%", padding: "1px", borderRadius: "18px 18px 6px 18px", background: "linear-gradient(135deg,#1A56DB,#12E2F0)" }}>
                    <div style={{ padding: "14px 16px", borderRadius: "17px 17px 5px 17px", background: "#0B1B4A", fontSize: "15px" }}>
                      Hallo! Hier ist Ihre 7-tägige Rundreise mit Sigiriya, Kandy, der Zugfahrt nach Ella und einer Safari im Yala. Reiseplan und Angebot sind angehängt.
                    </div>
                  </div>
                  <div className="row" style={{ alignSelf: "flex-end", gap: "8px", alignItems: "center", color: "#12E2F0", fontSize: "13px", fontWeight: "500" }}>
                    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
                      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
                    </svg>
                    {" Sent in 4 sec · replied in German"}
                  </div>
                  <div className="row" style={{ gap: "8px", flexWrap: "wrap", marginTop: "auto" }}>
                    <span className="chip">English</span>
                    <span className="chip">Deutsch</span>
                    <span className="chip">Français</span>
                    <span className="chip">Italiano</span>
                    <span className="chip">Español</span>
                    <span className="chip">中文</span>
                  </div>
                </div>
              </div>
              <div className="pn island">
                <div className="glass col" style={{ borderRadius: "28px", padding: "28px", gap: "14px", height: "100%" }}>
                  <div className="row" style={{ justifyContent: "space-between" }}>
                    <span className="h4">Grand Tour · 7 days</span>
                    <span className="chip" style={{ height: "26px" }}>Drag to reorder</span>
                  </div>
                  <div className="row" style={{ gap: "14px", alignItems: "center", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,.07)" }}>
                    <span style={{ width: "34px", height: "34px", flex: "none", borderRadius: "10px", background: "rgba(18,226,240,.12)", border: "1px solid rgba(18,226,240,.3)", color: "#12E2F0", font: "700 12px/34px Sora", textAlign: "center" }}>
                      1
                    </span>
                    <div className="col">
                      <b style={{ fontWeight: "600", fontSize: "15px" }}>Arrive Colombo · Negombo</b>
                      <span className="small">Transfer and beach hotel</span>
                    </div>
                    <span style={{ marginLeft: "auto", color: "#6F82A8" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m12 2 10 5-10 5L2 7z" />
                        <path d="m2 17 10 5 10-5M2 12l10 5 10-5" />
                      </svg>
                    </span>
                  </div>
                  <div className="row" style={{ gap: "14px", alignItems: "center", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,.07)" }}>
                    <span style={{ width: "34px", height: "34px", flex: "none", borderRadius: "10px", background: "rgba(18,226,240,.12)", border: "1px solid rgba(18,226,240,.3)", color: "#12E2F0", font: "700 12px/34px Sora", textAlign: "center" }}>
                      2
                    </span>
                    <div className="col">
                      <b style={{ fontWeight: "600", fontSize: "15px" }}>Sigiriya & Dambulla</b>
                      <span className="small">Rock fortress, cave temple</span>
                    </div>
                    <span style={{ marginLeft: "auto", color: "#6F82A8" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m12 2 10 5-10 5L2 7z" />
                        <path d="m2 17 10 5 10-5M2 12l10 5 10-5" />
                      </svg>
                    </span>
                  </div>
                  <div className="row" style={{ gap: "14px", alignItems: "center", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,.07)" }}>
                    <span style={{ width: "34px", height: "34px", flex: "none", borderRadius: "10px", background: "rgba(18,226,240,.12)", border: "1px solid rgba(18,226,240,.3)", color: "#12E2F0", font: "700 12px/34px Sora", textAlign: "center" }}>
                      3
                    </span>
                    <div className="col">
                      <b style={{ fontWeight: "600", fontSize: "15px" }}>Kandy</b>
                      <span className="small">Temple of the Tooth</span>
                    </div>
                    <span style={{ marginLeft: "auto", color: "#6F82A8" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m12 2 10 5-10 5L2 7z" />
                        <path d="m2 17 10 5 10-5M2 12l10 5 10-5" />
                      </svg>
                    </span>
                  </div>
                  <div className="row" style={{ gap: "14px", alignItems: "center", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,.07)" }}>
                    <span style={{ width: "34px", height: "34px", flex: "none", borderRadius: "10px", background: "rgba(18,226,240,.12)", border: "1px solid rgba(18,226,240,.3)", color: "#12E2F0", font: "700 12px/34px Sora", textAlign: "center" }}>
                      4
                    </span>
                    <div className="col">
                      <b style={{ fontWeight: "600", fontSize: "15px" }}>Ella</b>
                      <span className="small">Scenic train ride</span>
                    </div>
                    <span style={{ marginLeft: "auto", color: "#6F82A8" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m12 2 10 5-10 5L2 7z" />
                        <path d="m2 17 10 5 10-5M2 12l10 5 10-5" />
                      </svg>
                    </span>
                  </div>
                  <div className="row" style={{ gap: "14px", alignItems: "center", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,.07)" }}>
                    <span style={{ width: "34px", height: "34px", flex: "none", borderRadius: "10px", background: "rgba(18,226,240,.12)", border: "1px solid rgba(18,226,240,.3)", color: "#12E2F0", font: "700 12px/34px Sora", textAlign: "center" }}>
                      5
                    </span>
                    <div className="col">
                      <b style={{ fontWeight: "600", fontSize: "15px" }}>Yala</b>
                      <span className="small">Jeep safari</span>
                    </div>
                    <span style={{ marginLeft: "auto", color: "#6F82A8" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m12 2 10 5-10 5L2 7z" />
                        <path d="m2 17 10 5 10-5M2 12l10 5 10-5" />
                      </svg>
                    </span>
                  </div>
                  <div className="row" style={{ gap: "10px", marginTop: "auto" }}>
                    <span className="btn p sm">Send as PDF</span>
                    <span className="btn g sm">Share link</span>
                  </div>
                </div>
              </div>
              <div className="pn island">
                <div className="glass col" style={{ borderRadius: "28px", padding: "28px", gap: "14px", height: "100%" }}>
                  <span className="h4">Quotes & bookings</span>
                  <div className="row kan" style={{ gap: "10px", flex: "1" }}>
                    <div className="col" style={{ flex: "1", gap: "10px", padding: "12px", borderRadius: "16px", background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)" }}>
                      <div className="row" style={{ justifyContent: "space-between" }}>
                        <b style={{ fontSize: "13px", fontWeight: "600" }}>New</b>
                        <span className="small">24</span>
                      </div>
                      <div style={{ padding: "10px", borderRadius: "10px", background: "rgba(255,255,255,.06)", fontSize: "12.5px" }}>
                        Sarah · 7 days
                      </div>
                      <div style={{ padding: "10px", borderRadius: "10px", background: "rgba(255,255,255,.06)", fontSize: "12.5px" }}>
                        Aiko · 4 pax
                      </div>
                    </div>
                    <div className="col" style={{ flex: "1", gap: "10px", padding: "12px", borderRadius: "16px", background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)" }}>
                      <div className="row" style={{ justifyContent: "space-between" }}>
                        <b style={{ fontSize: "13px", fontWeight: "600" }}>Quoted</b>
                        <span className="small">12</span>
                      </div>
                      <div style={{ padding: "10px", borderRadius: "10px", background: "rgba(255,255,255,.06)", fontSize: "12.5px" }}>
                        Daniel · Yala add-on
                      </div>
                      <div style={{ padding: "10px", borderRadius: "10px", background: "rgba(255,255,255,.06)", fontSize: "12.5px" }}>
                        Priya · Honeymoon
                      </div>
                    </div>
                    <div className="col" style={{ flex: "1", gap: "10px", padding: "12px", borderRadius: "16px", background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)" }}>
                      <div className="row" style={{ justifyContent: "space-between" }}>
                        <b style={{ fontSize: "13px", fontWeight: "600" }}>Confirmed</b>
                        <span className="small">8</span>
                      </div>
                      <div style={{ padding: "10px", borderRadius: "10px", background: "rgba(255,255,255,.06)", fontSize: "12.5px" }}>
                        Liam · Airport pickup
                      </div>
                    </div>
                    <div className="col" style={{ flex: "1", gap: "10px", padding: "12px", borderRadius: "16px", background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)" }}>
                      <div className="row" style={{ justifyContent: "space-between" }}>
                        <b style={{ fontSize: "13px", fontWeight: "600" }}>Travelling</b>
                        <span className="small">5</span>
                      </div>
                      <div style={{ padding: "10px", borderRadius: "10px", background: "rgba(255,255,255,.06)", fontSize: "12.5px" }}>
                        Müller family
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="pn island">
                <div className="glass col" style={{ borderRadius: "28px", padding: "28px", gap: "14px", height: "100%" }}>
                  <div className="row" style={{ justifyContent: "space-between" }}>
                    <span className="h4">Today’s operations</span>
                    <span className="small">Sample data</span>
                  </div>
                  <div className="row" style={{ gap: "14px", alignItems: "center", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,.07)" }}>
                    <span className="small" style={{ width: "52px" }}>06:30</span>
                    <div className="col" style={{ flex: "1" }}>
                      <b style={{ fontWeight: "600", fontSize: "15px" }}>Airport pickup · CMB</b>
                      <span className="small">Driver Kasun · Van 14</span>
                    </div>
                    <span className="chip" style={{ height: "26px", fontSize: "12px", color: "#12E2F0" }}>Confirmed</span>
                  </div>
                  <div className="row" style={{ gap: "14px", alignItems: "center", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,.07)" }}>
                    <span className="small" style={{ width: "52px" }}>09:00</span>
                    <div className="col" style={{ flex: "1" }}>
                      <b style={{ fontWeight: "600", fontSize: "15px" }}>Kandy city tour</b>
                      <span className="small">Guide Nimal</span>
                    </div>
                    <span className="chip" style={{ height: "26px", fontSize: "12px", color: "#12E2F0" }}>Confirmed</span>
                  </div>
                  <div className="row" style={{ gap: "14px", alignItems: "center", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,.07)" }}>
                    <span className="small" style={{ width: "52px" }}>13:00</span>
                    <div className="col" style={{ flex: "1" }}>
                      <b style={{ fontWeight: "600", fontSize: "15px" }}>Hotel check-in · Kandy</b>
                      <span className="small">Room 2 × double</span>
                    </div>
                    <span className="chip" style={{ height: "26px", fontSize: "12px", color: "#12E2F0" }}>Confirmed</span>
                  </div>
                  <div className="row" style={{ gap: "14px", alignItems: "center", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,.07)" }}>
                    <span className="small" style={{ width: "52px" }}>15:30</span>
                    <div className="col" style={{ flex: "1" }}>
                      <b style={{ fontWeight: "600", fontSize: "15px" }}>Yala safari jeep</b>
                      <span className="small">Supplier awaiting reply</span>
                    </div>
                    <span className="chip" style={{ height: "26px", fontSize: "12px", color: "#FFB27A" }}>Pending</span>
                  </div>
                </div>
              </div>
              <div className="pn island">
                <div className="glass col" style={{ borderRadius: "28px", padding: "28px", gap: "14px", height: "100%" }}>
                  <div className="row" style={{ justifyContent: "space-between" }}>
                    <span className="h4">Insights</span>
                  </div>
                  <div className="row" style={{ gap: "10px", flexWrap: "wrap" }}>
                    <div className="col" style={{ flex: "1", minWidth: "120px", padding: "14px", borderRadius: "14px", background: "rgba(255,255,255,.04)" }}>
                      <span className="small">Reply time</span>
                      <span className="d" style={{ fontSize: "28px" }}>4 sec</span>
                    </div>
                    <div className="col" style={{ flex: "1", minWidth: "120px", padding: "14px", borderRadius: "14px", background: "rgba(255,255,255,.04)" }}>
                      <span className="small">Conversion</span>
                      <span className="d" style={{ fontSize: "28px" }}>32%</span>
                    </div>
                    <div className="col" style={{ flex: "1", minWidth: "120px", padding: "14px", borderRadius: "14px", background: "rgba(255,255,255,.04)" }}>
                      <span className="small">Bookings</span>
                      <span className="d" style={{ fontSize: "28px" }}>+18%</span>
                    </div>
                  </div>
                  <div className="row" style={{ gap: "8px", alignItems: "flex-end", flex: "1", minHeight: "140px" }}>
                    <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "30%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.2))" }} />
                    <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "38%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.2))" }} />
                    <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "35%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.2))" }} />
                    <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "48%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.2))" }} />
                    <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "44%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.2))" }} />
                    <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "52%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.2))" }} />
                    <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "58%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.2))" }} />
                    <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "55%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.2))" }} />
                    <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "66%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.2))" }} />
                    <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "70%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.2))" }} />
                    <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "74%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.2))" }} />
                    <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "90%", background: "linear-gradient(180deg,#12E2F0,rgba(26,86,219,.2))" }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Autopilot() {
  return (
    <section className="dark sect" style={{ paddingTop: "40px" }}>
      <div className="wrap">
        <div className="col center mx" style={{ gap: "22px", maxWidth: "860px", alignItems: "center" }}>
          <span className="eyebrow" data-r="">Autopilot</span>
          <Split as="h2" className="h2">From first message to finished trip.</Split>
        </div>
        <div className="grid4" style={{ marginTop: "56px" }}>
          <div className="dcard spot col" style={{ padding: "30px", gap: "14px" }} data-r="" data-d="0.0">
            <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
              <div className="ico ">
                <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <span className="d muted" style={{ fontSize: "40px", opacity: ".35" }}>01</span>
            </div>
            <h3 className="h4">Guest asks</h3>
            <p className="small">On WhatsApp, email, Instagram or your website, from any country.</p>
          </div>
          <div className="dcard spot col" style={{ padding: "30px", gap: "14px" }} data-r="" data-d="0.1">
            <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
              <div className="ico cy">
                <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
                  <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
                </svg>
              </div>
              <span className="d muted" style={{ fontSize: "40px", opacity: ".35" }}>02</span>
            </div>
            <h3 className="h4">AI replies</h3>
            <p className="small">An instant answer, in their language, with a draft itinerary.</p>
          </div>
          <div className="dcard spot col" style={{ padding: "30px", gap: "14px" }} data-r="" data-d="0.2">
            <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
              <div className="ico ">
                <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </div>
              <span className="d muted" style={{ fontSize: "40px", opacity: ".35" }}>03</span>
            </div>
            <h3 className="h4">You approve</h3>
            <p className="small">Check the quote, tweak a day, send it in one tap.</p>
          </div>
          <div className="dcard spot col" style={{ padding: "30px", gap: "14px" }} data-r="" data-d="0.30000000000000004">
            <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
              <div className="ico co">
                <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
                </svg>
              </div>
              <span className="d muted" style={{ fontSize: "40px", opacity: ".35" }}>04</span>
            </div>
            <h3 className="h4">Trip runs</h3>
            <p className="small">Drivers, guides and hotels are scheduled automatically.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function BuiltForTourism() {
  return (
    <section className="light sect">
      <div className="wrap">
        <div className="col" style={{ gap: "22px", maxWidth: "860px" }}>
          <span className="eyebrow" data-r="">Built for tourism</span>
          <Split as="h2" className="h2">Every kind of travel business.</Split>
          <p className="lead" data-r="" data-d=".15">
            From the first WhatsApp message to the five-star review, we build the tools travel teams use every day.
          </p>
        </div>
        <div className="bento" style={{ marginTop: "56px" }}>
          <div className="cell c2 spot" data-r="" data-d="0.0" style={{ minHeight: "240px" }}>
            <div className="ico ">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
              </svg>
            </div>
            <h3 className="h4" style={{ marginTop: "10px" }}>Travel agencies</h3>
            <p className="small">Inquiries, quotes and bookings in one place, answered day and night.</p>
          </div>
          <div className="cell c2 spot" data-r="" data-d="0.08" style={{ minHeight: "240px" }}>
            <div className="ico cy">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 3 3 6v15l6-3 6 3 6-3V3l-6 3z" />
                <path d="M9 3v15M15 6v15" />
              </svg>
            </div>
            <h3 className="h4" style={{ marginTop: "10px" }}>Tour operators & DMCs</h3>
            <p className="small">Itineraries, guides, drivers and suppliers that run like clockwork.</p>
          </div>
          <div className="cell c2 spot" data-r="" data-d="0.16" style={{ minHeight: "240px" }}>
            <div className="ico co">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 21V7l9-4 9 4v14" />
                <path d="M9 21v-6h6v6M8 10h.01M12 10h.01M16 10h.01" />
              </svg>
            </div>
            <h3 className="h4" style={{ marginTop: "10px" }}>Hotels & resorts</h3>
            <p className="small">Direct booking sites and AI concierges that sell rooms for you.</p>
          </div>
          <div className="cell c2 spot" data-r="" data-d="0.0" style={{ minHeight: "240px" }}>
            <div className="ico ">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 17h2v-4l-2-5H5L3 13v4h2" />
                <circle cx="7.5" cy="17.5" r="2" />
                <circle cx="16.5" cy="17.5" r="2" />
                <path d="M9.5 17.5h5" />
              </svg>
            </div>
            <h3 className="h4" style={{ marginTop: "10px" }}>Transfers & safaris</h3>
            <p className="small">Instant pricing and one-tap WhatsApp booking for every route.</p>
          </div>
          <div className="cell c2 spot" data-r="" data-d="0.08" style={{ minHeight: "240px" }}>
            <div className="ico cy">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
              </svg>
            </div>
            <h3 className="h4" style={{ marginTop: "10px" }}>Wellness & Ayurveda</h3>
            <p className="small">Treatments, doctors and branches presented beautifully.</p>
          </div>
          <div className="cell c2 spot" data-r="" data-d="0.16" style={{ minHeight: "240px" }}>
            <div className="ico co">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7" />
              </svg>
            </div>
            <h3 className="h4" style={{ marginTop: "10px" }}>Restaurants & experiences</h3>
            <p className="small">AI call agents and booking flows that never miss a guest.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Plans() {
  return (
    <section className="dark sect" id="plans">
      <div className="wrap">
        <div className="col center mx" style={{ gap: "22px", maxWidth: "860px", alignItems: "center" }}>
          <span className="eyebrow" data-r="">Plans</span>
          <Split as="h2" className="h2">Pick the plan that fits your agency.</Split>
        </div>
        <div className="grid3" style={{ marginTop: "56px" }}>
          <div className="dcard col spot" style={{ padding: "34px", gap: "18px", borderRadius: "28px" }} data-r="" data-d="0.0">
            <div className="row" style={{ justifyContent: "space-between" }}><span className="h4">Starter</span></div>
            <p className="small">For small agencies getting organised.</p>
            <div className="d" style={{ fontSize: "44px" }}>Custom</div>
            <div className="col" style={{ gap: "10px" }}>
              <span className="row small" style={{ gap: "10px", alignItems: "center" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                Unified inbox
              </span>
              <span className="row small" style={{ gap: "10px", alignItems: "center" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                AI auto-reply
              </span>
              <span className="row small" style={{ gap: "10px", alignItems: "center" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                Itinerary builder
              </span>
            </div>
            <Link to="/tourism-os#demo" className="btn g" style={{ marginTop: "auto" }}>Book a demo</Link>
          </div>
          <div className="glass col spot" style={{ padding: "34px", gap: "18px", borderRadius: "28px" }} data-r="" data-d="0.08">
            <div className="row" style={{ justifyContent: "space-between" }}>
              <span className="h4">Growth</span>
              <span className="chip pop">Most popular</span>
            </div>
            <p className="small">For busy tour operators and DMCs.</p>
            <div className="d" style={{ fontSize: "44px" }}>Custom</div>
            <div className="col" style={{ gap: "10px" }}>
              <span className="row small" style={{ gap: "10px", alignItems: "center" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                Everything in Starter
              </span>
              <span className="row small" style={{ gap: "10px", alignItems: "center" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                Quotes & bookings pipeline
              </span>
              <span className="row small" style={{ gap: "10px", alignItems: "center" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                Operations
              </span>
            </div>
            <Link to="/tourism-os#demo" className="btn p" style={{ marginTop: "auto" }}>Book a demo</Link>
          </div>
          <div className="dcard col spot" style={{ padding: "34px", gap: "18px", borderRadius: "28px" }} data-r="" data-d="0.16">
            <div className="row" style={{ justifyContent: "space-between" }}><span className="h4">Enterprise</span></div>
            <p className="small">For groups with many brands or markets.</p>
            <div className="d" style={{ fontSize: "44px" }}>Custom</div>
            <div className="col" style={{ gap: "10px" }}>
              <span className="row small" style={{ gap: "10px", alignItems: "center" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                Everything in Growth
              </span>
              <span className="row small" style={{ gap: "10px", alignItems: "center" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                Insights and custom reports
              </span>
              <span className="row small" style={{ gap: "10px", alignItems: "center" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                Integrations and onboarding
              </span>
            </div>
            <Link to="/tourism-os#demo" className="btn g" style={{ marginTop: "auto" }}>Book a demo</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function DemoForm() {
  return (
    <section className="mist sect" id="demo">
      <div className="wrap">
        <div className="split2">
          <div className="col" style={{ gap: "22px" }}>
            <div className="col" style={{ gap: "22px", maxWidth: "560px" }}>
              <span className="eyebrow" data-r="">See it live</span>
              <Split as="h2" className="h2">Book a Tourism OS demo.</Split>
              <p className="lead" data-r="" data-d=".15">
                See how Tourism OS turns more of your inquiries into bookings, with your own packages, channels and markets.
              </p>
            </div>
            <div className="col" style={{ gap: "12px" }} data-r="">
              <span className="row" style={{ gap: "12px", alignItems: "center" }}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1A56DB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                A short call, no long meetings
              </span>
              <span className="row" style={{ gap: "12px", alignItems: "center" }}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1A56DB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                Set up with your real tour packages
              </span>
              <span className="row" style={{ gap: "12px", alignItems: "center" }}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1A56DB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                No commitment
              </span>
            </div>
          </div>
          <div className="card col" style={{ padding: "40px", gap: "18px" }} data-r="scale">
            <h3 className="h3">See Tourism OS live</h3>
            <p className="small">Call us and we’ll set a time that suits you, or book on WhatsApp. Prefer email or a written quote? That works too.</p>
            <a className="btn p" href={CONTACT.callHref}>
              {`Call ${CONTACT.mobile} `}
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a className="btn wa-btn" href={CONTACT.whatsappChat("Hi Trex Labs, I'd like to book a Tourism OS demo. A good time for me is: ")} target="_blank" rel="noopener noreferrer">
              <WaIcon size={20} /> Book a demo on WhatsApp
            </a>
            <a className="btn g" href="mailto:info@trexlabs.net">info@trexlabs.net</a>
            <Link to="/contact?service=Tourism%20OS#quote" className="btn g">Get a Tourism OS quote</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function TourismOsPage() {
  return (
    <>
      <Hero />
      <Channels />
      <HowItWorks />
      <Autopilot />
      <BuiltForTourism />
      <ClientLogos travelOnly />
      <Plans />
      <DemoForm />
      <CtaSection title="Answer every guest, " />
    </>
  );
}
