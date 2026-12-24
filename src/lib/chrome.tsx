import content from "../content.json";

export function Monogram() {
  return (
    <span className="mono" aria-hidden="true">
      IK
    </span>
  );
}

export function FooterQuote() {
  return (
    <div className="footer-quote">
      <p className="orn" aria-hidden="true">
        &middot; &middot; &middot;
      </p>
      <p className="q">&ldquo;{content.philosophy.quote}&rdquo;</p>
      <p className="footer-note">{content.philosophy.note}</p>
      <p className="sig">Indra, Bekasi</p>
    </div>
  );
}
