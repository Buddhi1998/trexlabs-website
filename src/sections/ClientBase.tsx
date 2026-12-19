import { Split } from "../components/Split";

import type { Tone } from "../lib/types";

/** "Our client base": counters, clients grouped by industry, and the four markets. */
export function ClientBase({ tone }: { tone: Tone }) {
  return (
    <section className={`${tone} sect`} id="clients">
      <div className="wrap">
        <div className="split2" style={{ alignItems: "end", gap: "40px" }}>
          <div className="col" style={{ gap: "22px", maxWidth: "640px" }}>
            <span className="eyebrow" data-r="">Our client base</span>
            <Split as="h2" className="h2">300+ clients, with travel at the heart.</Split>
            <p className="lead" data-r="" data-d=".15">
              From family tour companies to wellness resorts and transfer services, travel brands trust us with how they win and serve guests.
            </p>
          </div>
          <div className="cstats" data-r="">
            <div>
              <span className="d grad"><span data-count="300" data-suf="+">300+</span></span>
              <span className="small">happy clients</span>
            </div>
            <div>
              <span className="d grad"><span data-count="8" data-suf="+">8+</span></span>
              <span className="small">years of experience</span>
            </div>
            <div>
              <span className="d grad"><span data-count="4" data-suf="">4</span></span>
              <span className="small">countries</span>
            </div>
            <div>
              <span className="d grad"><span data-count="3" data-suf="">3</span></span>
              <span className="small">continents</span>
            </div>
          </div>
        </div>
        <div className="inds">
          <div className="ind big" data-r="" data-d="0.0">
            <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
              <span className="ico sm ">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
                </svg>
              </span>
              <span className="ind-n">10</span>
            </div>
            <h3 className="h4">Travel and tours</h3>
            <div className="ind-names">
              <span>Ceylon Loop</span>
              <span>Fast Track Travels & Tours</span>
              <span>Roll Trips Tours</span>
              <span>HeyDay Tours</span>
              <span>Ceylora Travels</span>
              <span>Ceylonian Travels</span>
              <span>Elephant Leo Travels</span>
              <span>Alcora Holidays</span>
              <span>Visiting Lanka</span>
              <span>Ceylonvo Cab Service & Tours</span>
            </div>
          </div>
          <div className="ind" data-r="" data-d="0.06">
            <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
              <span className="ico sm cy">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                  <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                </svg>
              </span>
              <span className="ind-n">2</span>
            </div>
            <h3 className="h4">Wellness and beauty</h3>
            <div className="ind-names">
              <span>Ayurveda Seth Arana</span>
              <span>Salon Manali</span>
            </div>
          </div>
          <div className="ind" data-r="" data-d="0.12">
            <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
              <span className="ico sm co">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21V7l9-4 9 4v14" />
                  <path d="M9 21v-6h6v6M8 10h.01M12 10h.01M16 10h.01" />
                </svg>
              </span>
              <span className="ind-n">1</span>
            </div>
            <h3 className="h4">Property and services</h3>
            <div className="ind-names">
              <span>FixNow (New Zealand)</span>
            </div>
          </div>
          <div className="ind" data-r="" data-d="0.0">
            <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
              <span className="ico sm ">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 17h2v-4l-2-5H5L3 13v4h2" />
                  <circle cx="7.5" cy="17.5" r="2" />
                  <circle cx="16.5" cy="17.5" r="2" />
                  <path d="M9.5 17.5h5" />
                </svg>
              </span>
              <span className="ind-n">4</span>
            </div>
            <h3 className="h4">Automotive and mobile</h3>
            <div className="ind-names">
              <span>RedDot Auto Lanka</span>
              <span>Imandi Motors</span>
              <span>Red Mobile</span>
              <span>One-Tech Mobile</span>
            </div>
          </div>
          <div className="ind" data-r="" data-d="0.06">
            <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
              <span className="ico sm cy">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </span>
              <span className="ind-n">2</span>
            </div>
            <h3 className="h4">Events and community</h3>
            <div className="ind-names">
              <span>Dreamcraft Events</span>
              <span>AIDED Foundation</span>
            </div>
          </div>
          <div className="ind" data-r="" data-d="0.12">
            <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
              <span className="ico sm co">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="8" cy="21" r="1" />
                  <circle cx="19" cy="21" r="1" />
                  <path d="M2 2h3l2.7 12.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
                </svg>
              </span>
              <span className="ind-n">4</span>
            </div>
            <h3 className="h4">Retail and more</h3>
            <div className="ind-names">
              <span>Sukie Ceylon</span>
              <span>redapple</span>
              <span>Cricket Hub</span>
              <span>SL Agro Tech</span>
            </div>
          </div>
        </div>
        <div className="cmk" data-r="">
          <div className="cm">
            <span className="flag">LK</span>
            <div>
              <b>Sri Lanka</b>
              <span className="small">Head office · most clients</span>
            </div>
          </div>
          <div className="cm">
            <span className="flag">UK</span>
            <div>
              <b>United Kingdom</b>
              <span className="small">Clients</span>
            </div>
          </div>
          <div className="cm">
            <span className="flag">AU</span>
            <div>
              <b>Australia</b>
              <span className="small">Clients</span>
            </div>
          </div>
          <div className="cm">
            <span className="flag">NZ</span>
            <div>
              <b>New Zealand</b>
              <span className="small">Clients, including FixNow</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
