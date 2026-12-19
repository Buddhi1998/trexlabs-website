import { CONTACT } from "../data/company";
import { asset } from "../lib/asset";

/** Official-looking rosette seal: scalloped edge, ribbon tails and the company name running round the rim. */
function Seal() {
  const teeth = 36;
  const pts: string[] = [];
  for (let i = 0; i < teeth * 2; i++) {
    const a = (i / (teeth * 2)) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 ? 44 : 48;
    pts.push(`${(60 + r * Math.cos(a)).toFixed(2)},${(56 + r * Math.sin(a)).toFixed(2)}`);
  }
  return (
    <svg className="wc-seal" viewBox="0 0 120 132" aria-hidden="true">
      <defs>
        <linearGradient id="wcSealG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3D7BFF" />
          <stop offset=".55" stopColor="#1A56DB" />
          <stop offset="1" stopColor="#0B2A86" />
        </linearGradient>
        <path id="wcRim" d="M60 56 m-31 0 a31 31 0 1 1 62 0 a31 31 0 1 1 -62 0" />
      </defs>
      <path d="M38 88 30 128l14-9 9 13 7-40z" fill="#0E3AA8" />
      <path d="M82 88l8 40-14-9-9 13-7-40z" fill="#12A8D8" />
      <polygon points={pts.join(" ")} fill="url(#wcSealG)" />
      <circle cx="60" cy="56" r="38" fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="1" />
      <circle cx="60" cy="56" r="24" fill="none" stroke="rgba(255,255,255,.4)" strokeWidth=".8" />
      <text className="wc-seal-t">
        <textPath href="#wcRim" startOffset="0">TREX LABS · WARRANTY · VERIFIED ·</textPath>
      </text>
      <path d="M60 44.5l8.5 3.2v6.4c0 5.4-3.7 9-8.5 11.2-4.8-2.2-8.5-5.8-8.5-11.2v-6.4z" fill="#fff" />
      <path d="m56 55.5 3 3 5.5-5.5" fill="none" stroke="#1A56DB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * A sample of the written warranty certificate every client receives at handover.
 * It is a visual, not a real certificate: the fields show what the real one states.
 */
export function WarrantyCertificate({ compact = false }: { compact?: boolean }) {
  return (
    <figure className={"cert wc" + (compact ? " sm" : "")} data-r="" aria-label="Sample Trex Labs warranty certificate">
      <div className="wc-paper">
        <div className="wc-frame">
          <img className="wc-wm" src={asset("trex-mark-on-dark.webp")} alt="" aria-hidden="true" />
          <div className="wc-top">
            <img className="wc-logo" src={asset("logo-on-light.webp")} alt="Trex Labs" width={120} height={32} />
            <span className="wc-no">
              No. TL-WC-0001
              <span className="wc-ok">
                <svg aria-hidden="true" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                Verified
              </span>
            </span>
          </div>

          <div className="wc-head">
            <span className="wc-k">
              <i />
              Certificate of
              <i />
            </span>
            <span className="wc-t">Warranty</span>
          </div>

          <p className="wc-p">
            Your project is covered for <b>fixes, security updates and support</b>, as set out in your signed agreement. A legally binding commitment, not a courtesy note.
          </p>

          <dl className="wc-dl">
            <div>
              <dt>Project</dt>
              <dd>Your website, app or system</dd>
            </div>
            <div>
              <dt>Covers</dt>
              <dd>Fixes · Updates · Support</dd>
            </div>
            <div>
              <dt>Issued</dt>
              <dd>At handover</dd>
            </div>
            <div>
              <dt>Issued by</dt>
              <dd>Trex Labs (Pvt) Ltd<span className="wc-reg">Reg. {CONTACT.regNo}</span></dd>
            </div>
          </dl>

          <div className="wc-foot">
            <span className="wc-sign">
              <svg viewBox="0 0 120 32" aria-hidden="true">
                <path className="wc-ink" d="M4 24c10-14 18-18 22-12s-6 12 2 10 14-18 20-14-4 14 4 12 10-10 16-8 6 8 14 4 14-8 30-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" pathLength="1" />
              </svg>
              <span className="wc-line">Authorised signatory</span>
            </span>
            <Seal />
          </div>
        </div>
      </div>
      <figcaption className="cert-cap">Not just a piece of paper: a signed, legally binding commitment from a registered company (Companies Act No. 7 of 2007).</figcaption>
    </figure>
  );
}
