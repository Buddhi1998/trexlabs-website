import { Split } from "../components/Split";

import type { Tone } from "../lib/types";
import { asset } from "../lib/asset";
import { useAutoTabs } from "../lib/useAutoTabs";

/** "Travel platforms we build": tabbed concept screens (marketplace, reviews, hotel, transfers, B2B portal, guest app). */
export function Platforms({ tone }: { tone: Tone }) {
  const { cur, root, strip, tab, panel } = useAutoTabs(6, 7000);
  return (
    <section className={`${tone} sect`} id="platforms" style={{ overflow: "hidden" }}>
      <div className="wrap">
        <div>
          <div className="col" style={{ gap: "22px", maxWidth: "820px" }}>
            <span className="eyebrow" data-r="">Travel platforms we build</span>
            <Split as="h2" className="h2">The platforms travel runs on, built for your brand.</Split>
            <p className="lead" data-r="" data-d=".15">
              Marketplaces, review guides, booking engines, transfer sites, partner portals and guest apps, the same kinds of platforms the world’s biggest travel sites run on, built for your business and your markets.
            </p>
          </div>
        </div>
        <div {...root} data-r="">
          <div className="pts" role="tablist" aria-label="Travel platforms" ref={strip}>
            <button {...tab(0)}>
              <span className="pt-i">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 3 3 6v15l6-3 6 3 6-3V3l-6 3z" />
                  <path d="M9 3v15M15 6v15" />
                </svg>
              </span>
              <span className="pt-t">Tours and activities marketplace</span>
              <span className="pt-bar"><i key={cur} /></span>
            </button>
            <button {...tab(1)}>
              <span className="pt-i">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />
                </svg>
              </span>
              <span className="pt-t">Travel reviews and guides</span>
              <span className="pt-bar"><i key={cur} /></span>
            </button>
            <button {...tab(2)}>
              <span className="pt-i">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21V7l9-4 9 4v14" />
                  <path d="M9 21v-6h6v6M8 10h.01M12 10h.01M16 10h.01" />
                </svg>
              </span>
              <span className="pt-t">Hotel and stay booking</span>
              <span className="pt-bar"><i key={cur} /></span>
            </button>
            <button {...tab(3)}>
              <span className="pt-i">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 17h2v-4l-2-5H5L3 13v4h2" />
                  <circle cx="7.5" cy="17.5" r="2" />
                  <circle cx="16.5" cy="17.5" r="2" />
                  <path d="M9.5 17.5h5" />
                </svg>
              </span>
              <span className="pt-t">Transfers and taxi booking</span>
              <span className="pt-bar"><i key={cur} /></span>
            </button>
            <button {...tab(4)}>
              <span className="pt-i">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </span>
              <span className="pt-t">B2B portal for operators and DMCs</span>
              <span className="pt-bar"><i key={cur} /></span>
            </button>
            <button {...tab(5)}>
              <span className="pt-i">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="5" y="2" width="14" height="20" rx="2" />
                  <path d="M12 18h.01" />
                </svg>
              </span>
              <span className="pt-t">Guest travel app</span>
              <span className="pt-bar"><i key={cur} /></span>
            </button>
          </div>
          <div className="pps">
            <div {...panel(0)}>
              <div className="pp-text">
                <h3 className="h3">Tours and activities marketplace</h3>
                <p className="small">
                  Sell tours, day trips and experiences from many suppliers, with live availability, reviews and instant booking.
                </p>
                <ul className="pp-list">
                  <li>
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Multi-supplier listings
                  </li>
                  <li>
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Live availability
                  </li>
                  <li>
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Instant booking and payment
                  </li>
                  <li>
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Reviews and ratings
                  </li>
                </ul>
              </div>
              <div className="pp-mock island">
                <div className="bf ">
                  <div className="bf-bar">
                    <i />
                    <i />
                    <i />
                    <span>tours.yourbrand.com</span>
                  </div>
                  <div className="bf-body">
                    <div className="mk-top">
                      <span className="mk-logo">yourbrand</span>
                      <div className="mk-search">
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="11" cy="11" r="8" />
                          <path d="m21 21-4.3-4.3" />
                        </svg>
                        {" Things to do in Sri Lanka"}
                        <span className="mk-go">Search</span>
                      </div>
                    </div>
                    <div className="mk-pills">
                      <span className="on">All</span>
                      <span>Day trips</span>
                      <span>Safaris</span>
                      <span>Food</span>
                      <span>Culture</span>
                      <span>Water sports</span>
                    </div>
                    <div className="mk-grid3">
                      <div className="mk-card">
                        <div className="mk-ph" style={{ backgroundImage: `url(${asset("art/lk-sigiriya.svg")})` }}>
                          <span className="mk-heart">♥</span>
                        </div>
                        <div className="mk-cb">
                          <span className="mk-k">Day trip · 8 hours</span>
                          <b>Sigiriya and Dambulla day tour</b>
                          <span className="mk-r"><span className="mk-stars">★★★★★</span>{" 4.9 (1,284)"}</span>
                          <span className="mk-p">{"From "}<b>US$ 65</b>{" per person"}</span>
                        </div>
                      </div>
                      <div className="mk-card">
                        <div className="mk-ph" style={{ backgroundImage: `url(${asset("art/lk-yala-safari.svg")})` }}>
                          <span className="mk-heart">♥</span>
                        </div>
                        <div className="mk-cb">
                          <span className="mk-k">Wildlife · 4 hours</span>
                          <b>Yala National Park jeep safari</b>
                          <span className="mk-r"><span className="mk-stars">★★★★★</span>{" 4.8 (962)"}</span>
                          <span className="mk-p">{"From "}<b>US$ 48</b>{" per person"}</span>
                        </div>
                      </div>
                      <div className="mk-card">
                        <div className="mk-ph" style={{ backgroundImage: `url(${asset("art/lk-kandy-temple.svg")})` }}>
                          <span className="mk-heart">♥</span>
                        </div>
                        <div className="mk-cb">
                          <span className="mk-k">Culture · 3 hours</span>
                          <b>Kandy city walk and tea factory</b>
                          <span className="mk-r"><span className="mk-stars">★★★★★</span>{" 4.9 (517)"}</span>
                          <span className="mk-p">{"From "}<b>US$ 29</b>{" per person"}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div {...panel(1)}>
              <div className="pp-text">
                <h3 className="h3">Travel reviews and guides</h3>
                <p className="small">
                  A destination guide where travellers rate places, write reviews and book tours from the same page.
                </p>
                <ul className="pp-list">
                  <li>
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Ratings and reviews
                  </li>
                  <li>
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Destination and attraction pages
                  </li>
                  <li>
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Traveller Q&A
                  </li>
                  <li>
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Tours booked in place
                  </li>
                </ul>
              </div>
              <div className="pp-mock island">
                <div className="bf ">
                  <div className="bf-bar">
                    <i />
                    <i />
                    <i />
                    <span>guide.yourbrand.com</span>
                  </div>
                  <div className="bf-body">
                    <div className="mk-hero" style={{ backgroundImage: `linear-gradient(180deg,rgba(0,0,0,0) 40%,rgba(0,0,0,.65)),url(${asset("art/lk-sigiriya-wide.svg")})` }}>
                      <span className="mk-badge">Top rated 2026</span>
                      <div>
                        <b>Sigiriya Rock Fortress</b>
                        <span><span className="mk-bub">●●●●●</span>{" 4.8 · 2,310 reviews"}</span>
                      </div>
                    </div>
                    <div className="mk-tabs">
                      <span className="on">Reviews</span>
                      <span>Things to do</span>
                      <span>Tours</span>
                      <span>Hotels nearby</span>
                      <span>Q&A</span>
                    </div>
                    <div className="mk-split">
                      <div>
                        <div className="mk-rev">
                          <span className="mk-av">EM</span>
                          <div>
                            <b>Emma</b>
                            {" "}
                            <span className="mk-muted">· United Kingdom</span>
                            <div className="mk-bub">●●●●●</div>
                            <p>Climbed at sunrise. Our guide knew every story. Worth every step.</p>
                          </div>
                        </div>
                        <div className="mk-rev">
                          <span className="mk-av">JT</span>
                          <div>
                            <b>Jonas</b>
                            {" "}
                            <span className="mk-muted">· Germany</span>
                            <div className="mk-bub">●●●●●</div>
                            <p>Go early, take water, and book a guide. Amazing views.</p>
                          </div>
                        </div>
                      </div>
                      <div className="mk-score">
                        <b>4.8</b>
                        <span>Excellent</span>
                        <div className="mk-barrow">
                          <span>Excellent</span>
                          <i><em style={{ width: "82%" }} /></i>
                        </div>
                        <div className="mk-barrow">
                          <span>Good</span>
                          <i><em style={{ width: "13%" }} /></i>
                        </div>
                        <div className="mk-barrow">
                          <span>Average</span>
                          <i><em style={{ width: "3%" }} /></i>
                        </div>
                        <div className="mk-barrow">
                          <span>Poor</span>
                          <i><em style={{ width: "1%" }} /></i>
                        </div>
                        <div className="mk-barrow">
                          <span>Terrible</span>
                          <i><em style={{ width: "1%" }} /></i>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div {...panel(2)}>
              <div className="pp-text">
                <h3 className="h3">Hotel and stay booking</h3>
                <p className="small">
                  Direct booking for hotels, villas and resorts, so guests book with you instead of through a third party.
                </p>
                <ul className="pp-list">
                  <li>
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Room and rate search
                  </li>
                  <li>
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Date and guest picker
                  </li>
                  <li>
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Free-cancellation rules
                  </li>
                  <li>
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Direct booking, no commission
                  </li>
                </ul>
              </div>
              <div className="pp-mock island">
                <div className="bf ">
                  <div className="bf-bar">
                    <i />
                    <i />
                    <i />
                    <span>stay.yourbrand.com</span>
                  </div>
                  <div className="bf-body">
                    <div className="mk-dates">
                      <div>
                        <span className="mk-muted">Where</span>
                        <b>Bentota</b>
                      </div>
                      <div>
                        <span className="mk-muted">Check in</span>
                        <b>12 Mar</b>
                      </div>
                      <div>
                        <span className="mk-muted">Check out</span>
                        <b>16 Mar</b>
                      </div>
                      <div>
                        <span className="mk-muted">Guests</span>
                        <b>2 adults</b>
                      </div>
                      <span className="mk-go">Search</span>
                    </div>
                    <div className="mk-room">
                      <div className="mk-ph" style={{ backgroundImage: `url(${asset("art/lk-ocean-room.svg")})` }} />
                      <div className="mk-cb">
                        <b>Ocean view deluxe</b>
                        <span className="mk-muted">2 guests · breakfast included</span>
                        <span className="mk-ok">Free cancellation</span>
                      </div>
                      <div className="mk-pr">
                        <span className="mk-muted">per night</span>
                        <b>US$ 140</b>
                        <span className="mk-btn">Reserve</span>
                      </div>
                    </div>
                    <div className="mk-room">
                      <div className="mk-ph" style={{ backgroundImage: `url(${asset("art/lk-garden-villa.svg")})` }} />
                      <div className="mk-cb">
                        <b>Garden villa</b>
                        <span className="mk-muted">4 guests · private pool</span>
                        <span className="mk-ok">Free cancellation</span>
                      </div>
                      <div className="mk-pr">
                        <span className="mk-muted">per night</span>
                        <b>US$ 260</b>
                        <span className="mk-btn">Reserve</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div {...panel(3)}>
              <div className="pp-text">
                <h3 className="h3">Transfers and taxi booking</h3>
                <p className="small">
                  Instant prices for airport pickups, safaris and city transfers, with WhatsApp booking built in.
                </p>
                <ul className="pp-list">
                  <li>
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Instant route pricing
                  </li>
                  <li>
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Car, van and coach options
                  </li>
                  <li>
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    WhatsApp booking
                  </li>
                  <li>
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Driver assignment
                  </li>
                </ul>
              </div>
              <div className="pp-mock island">
                <div className="bf ">
                  <div className="bf-bar">
                    <i />
                    <i />
                    <i />
                    <span>transfers.yourbrand.com</span>
                  </div>
                  <div className="bf-body">
                    <div className="mk-route">
                      <div>
                        <span className="mk-dot a" />
                        <div>
                          <span className="mk-muted">From</span>
                          <b>Colombo Airport (CMB)</b>
                        </div>
                      </div>
                      <div>
                        <span className="mk-dot b" />
                        <div>
                          <span className="mk-muted">To</span>
                          <b>Ella</b>
                        </div>
                      </div>
                      <div className="mk-meta">
                        <span>
                          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="4" width="18" height="18" rx="2" />
                            <path d="M16 2v4M8 2v4M3 10h18" />
                          </svg>
                          {" 14 Mar · 09:30"}
                        </span>
                        <span>
                          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="6" cy="19" r="3" />
                            <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
                            <circle cx="18" cy="5" r="3" />
                          </svg>
                          {" 205 km · about 5 h"}
                        </span>
                      </div>
                    </div>
                    <div className="mk-vlist">
                      <div className="mk-veh ">
                        <span className="mk-vi">
                          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M19 17h2v-4l-2-5H5L3 13v4h2" />
                            <circle cx="7.5" cy="17.5" r="2" />
                            <circle cx="16.5" cy="17.5" r="2" />
                            <path d="M9.5 17.5h5" />
                          </svg>
                        </span>
                        <div>
                          <b>Car</b>
                          <span className="mk-muted">Up to 3 guests · 2 bags</span>
                        </div>
                        <b className="mk-vp">US$ 95</b>
                      </div>
                      <div className="mk-veh on">
                        <span className="mk-vi">
                          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M8 6v6M15 6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" />
                            <circle cx="7" cy="18" r="2" />
                            <path d="M9 18h5" />
                            <circle cx="16" cy="18" r="2" />
                          </svg>
                        </span>
                        <div>
                          <b>Van</b>
                          <span className="mk-muted">Up to 8 guests · 6 bags</span>
                        </div>
                        <b className="mk-vp">US$ 120</b>
                      </div>
                      <div className="mk-veh ">
                        <span className="mk-vi">
                          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M8 6v6M15 6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" />
                            <circle cx="7" cy="18" r="2" />
                            <path d="M9 18h5" />
                            <circle cx="16" cy="18" r="2" />
                          </svg>
                        </span>
                        <div>
                          <b>Mini coach</b>
                          <span className="mk-muted">Up to 20 guests</span>
                        </div>
                        <b className="mk-vp">US$ 210</b>
                      </div>
                    </div>
                    <div className="mk-row">
                      <span className="mk-btn">Book now</span>
                      <span className="mk-btn wa">
                        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9z" />
                          <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
                        </svg>
                        {" Book on WhatsApp"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div {...panel(4)}>
              <div className="pp-text">
                <h3 className="h3">B2B portal for operators and DMCs</h3>
                <p className="small">
                  A partner portal where travel agents see net rates, check allotments and book group packages.
                </p>
                <ul className="pp-list">
                  <li>
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Agent accounts and net rates
                  </li>
                  <li>
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Allotments and availability
                  </li>
                  <li>
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Group package booking
                  </li>
                  <li>
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Invoices and statements
                  </li>
                </ul>
              </div>
              <div className="pp-mock island">
                <div className="bf ">
                  <div className="bf-bar">
                    <i />
                    <i />
                    <i />
                    <span>partners.yourbrand.com</span>
                  </div>
                  <div className="bf-body">
                    <div className="mk-split w">
                      <div>
                        <div className="mk-h">
                          {"B2B bookings "}
                          <span className="mk-muted">· net rates</span>
                        </div>
                        <table className="mk-tbl">
                          <thead>
                            <tr>
                              <th>Package</th>
                              <th>Start</th>
                              <th>Net</th>
                              <th>Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td><b>Grand Tour · 7 days</b><span className="mk-muted">Agent: Nordic Travel</span></td>
                              <td>14 Mar</td>
                              <td>US$ 890</td>
                              <td><span className="mk-st confirmed">Confirmed</span></td>
                            </tr>
                            <tr>
                              <td><b>Cultural Triangle · 4 days</b><span className="mk-muted">Agent: Atlas Holidays</span></td>
                              <td>18 Mar</td>
                              <td>US$ 520</td>
                              <td><span className="mk-st pending">Pending</span></td>
                            </tr>
                            <tr>
                              <td><b>South coast escape · 5 days</b><span className="mk-muted">Agent: Sunway Tours</span></td>
                              <td>21 Mar</td>
                              <td>US$ 610</td>
                              <td><span className="mk-st confirmed">Confirmed</span></td>
                            </tr>
                            <tr>
                              <td><b>Hill country rail · 3 days</b><span className="mk-muted">Agent: Blue Planet</span></td>
                              <td>25 Mar</td>
                              <td>US$ 340</td>
                              <td><span className="mk-st quote sent">Quote sent</span></td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <div>
                        <div className="mk-h">Allotment · March</div>
                        <div className="mk-cal">
                          <i className="" />
                          <i className="f" />
                          <i className="" />
                          <i className="h" />
                          <i className="f" />
                          <i className="" />
                          <i className="" />
                          <i className="f" />
                          <i className="h" />
                          <i className="" />
                          <i className="" />
                          <i className="f" />
                          <i className="" />
                          <i className="" />
                          <i className="h" />
                          <i className="f" />
                          <i className="" />
                          <i className="" />
                          <i className="f" />
                          <i className="" />
                          <i className="f" />
                          <i className="" />
                          <i className="h" />
                          <i className="" />
                          <i className="" />
                          <i className="f" />
                          <i className="" />
                          <i className="" />
                          <i className="f" />
                          <i className="" />
                        </div>
                        <div className="mk-leg">
                          <span><i />Open</span>
                          <span><i className="h" />Few left</span>
                          <span><i className="f" />Full</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div {...panel(5)}>
              <div className="pp-text">
                <h3 className="h3">Guest travel app</h3>
                <p className="small">A mobile app with the full itinerary, tickets and a chat that answers in seconds.</p>
                <ul className="pp-list">
                  <li>
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Day-by-day itinerary
                  </li>
                  <li>
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Tickets and vouchers
                  </li>
                  <li>
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    AI concierge chat
                  </li>
                  <li>
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Driver and guide details
                  </li>
                </ul>
              </div>
              <div className="pp-mock island">
                <div className="mk-phones">
                  <div className="mk-phone">
                    <div className="mk-notch" />
                    <div className="mk-scr">
                      <span className="mk-muted">Day 3 of 7</span>
                      <b className="mk-big">Your trip today</b>
                      <div className="mk-card2" style={{ backgroundImage: `linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.6)),url(${asset("art/lk-pinnawala.svg")})` }}>
                        <b>Kandy and Pinnawala</b>
                      </div>
                      <div className="mk-tl">
                        <span className="mk-tt">09:30</span>
                        <div>
                          <b>Pickup at hotel</b>
                          <span className="mk-muted">Driver Kasun · white van</span>
                        </div>
                      </div>
                      <div className="mk-tl">
                        <span className="mk-tt">11:00</span>
                        <div>
                          <b>Pinnawala</b>
                          <span className="mk-muted">Entry tickets in the app</span>
                        </div>
                      </div>
                      <div className="mk-tl">
                        <span className="mk-tt">15:30</span>
                        <div>
                          <b>Kandy</b>
                          <span className="mk-muted">Temple of the Tooth</span>
                        </div>
                      </div>
                      <div className="mk-nav">
                        <span className="on">
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="6" cy="19" r="3" />
                            <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
                            <circle cx="18" cy="5" r="3" />
                          </svg>
                        </span>
                        <span>
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="4" width="18" height="18" rx="2" />
                            <path d="M16 2v4M8 2v4M3 10h18" />
                          </svg>
                        </span>
                        <span>
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                          </svg>
                        </span>
                        <span>
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                            <circle cx="9" cy="7" r="4" />
                            <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="mk-phone sm">
                    <div className="mk-notch" />
                    <div className="mk-scr">
                      <b className="mk-big">Chat</b>
                      <div className="mk-msg in">Can we add a cooking class tomorrow?</div>
                      <div className="mk-msg out">Yes! I’ve added it for 4 pm. It’s in your plan now.</div>
                      <div className="mk-msg in">Perfect, thank you</div>
                      <span className="mk-muted" style={{ marginTop: "auto" }}>Replied in 6 sec · AI concierge</span>
                    </div>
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
