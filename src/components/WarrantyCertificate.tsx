import { CONTACT } from "../data/company";

/**
 * A sample of the written warranty certificate every client receives at handover.
 * It is a visual, not a real certificate: the fields show what the real one states.
 */
export function WarrantyCertificate({ compact = false }: { compact?: boolean }) {
  return (
    <figure className={"cert" + (compact ? " sm" : "")} aria-label="Sample Trex Labs warranty certificate">
      <div className="cert-in">
        <div className="cert-top">
          <span className="cert-brand">TREX LABS</span>
          <span className="cert-no">No. TL-WC-0001</span>
        </div>
        <span className="cert-k">Certificate of</span>
        <span className="cert-t">Warranty</span>
        <p className="cert-p">
          This certifies that the work below was delivered by Trex Labs (Pvt) Ltd and is covered by our written
          warranty for bug fixes, security updates and support, as set out in the signed project agreement. It is a legally binding commitment, not a courtesy note.
        </p>
        <dl className="cert-dl">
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
            <dd>Registered company, Companies Act No. 7 of 2007</dd>
          </div>
        </dl>
        <div className="cert-foot">
          <span className="cert-sign">
            <svg viewBox="0 0 120 32" aria-hidden="true">
              <path d="M4 24c10-14 18-18 22-12s-6 12 2 10 14-18 20-14-4 14 4 12 10-10 16-8 6 8 14 4 14-8 30-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span>Authorised signatory · Reg. {CONTACT.regNo}</span>
          </span>
          <span className="cert-seal" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </span>
        </div>
      </div>
      <figcaption className="cert-cap">Not just a piece of paper: a legally binding, signed commitment from a registered company, backed by your project agreement.</figcaption>
    </figure>
  );
}
