// Drawings that never move. They are plain SVG, so they work without JavaScript.
// Wide ones come in two sizes, and the stylesheet shows the one that fits.

const INK = "#15181a", INK2 = "#454b4f", BLUE = "#1c3f94";
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

function Both({ draw, label }: { draw: (narrow: boolean) => { box: string; art: React.ReactNode }; label: string }) {
  return (
    <>
      {[false, true].map((narrow) => {
        const { box, art } = draw(narrow);
        return <svg key={box} className={narrow ? "narrow" : "wide"} viewBox={box} role="img" aria-label={label}>{art}</svg>;
      })}
    </>
  );
}

/** A draft and the clauses it came from. The names are real entries in CivilFLOW's sample library. */
export function CivilDraft() {
  const sources = ["Delivery, FOB and risk of loss", "Inspection and acceptance", "Price, taxes and invoicing"];
  const heads = ["Delivery", "Inspection", "Invoicing"];
  const lines = (x: number, y: number, w: number, n: number, o: number) =>
    range(n).map((i) => <rect key={`${x}${y}${i}`} x={x} y={y + i * 13} width={w * (i === n - 1 ? 0.62 : 1 - ((i * 37) % 11) / 90)} height="2.4" fill={INK} opacity={o} />);
  return (
    <figure className="big">
      <Both label="Three clauses, each linked by a line to the part of a purchase order it supports" draw={(narrow) => {
        const s = narrow ? { w: 330, h: 74, y: [0, 88, 176] } : { w: 250, h: 122, y: [14, 182, 350] };
        const doc = narrow ? { x: 0, y: 300, w: 330, h: 400 } : { x: 420, y: 0, w: 380, h: 500 };
        const pad = narrow ? 18 : 32;
        return {
          box: narrow ? "-8 -8 396 730" : "-20 -14 850 560",
          art: (
            <>
              {sources.map((t, i) => (
                <g key={t}>
                  <rect x="0" y={s.y[i]} width={s.w} height={s.h} fill="#eef0f0" className="cast" />
                  <text x={narrow ? 16 : 20} y={s.y[i] + 31} fontSize={narrow ? 17 : 16} fontWeight="600" fill={INK}>{t}</text>
                  {lines(narrow ? 16 : 20, s.y[i] + 48, s.w - 44, narrow ? 2 : 4, 0.4)}
                </g>
              ))}
              <rect x={doc.x} y={doc.y} width={doc.w} height={doc.h} fill="#fafbfb" className="cast" />
              <text x={doc.x + pad} y={doc.y + 50} fontSize="27" fill={INK}>Purchase order</text>
              {lines(doc.x + pad, doc.y + 74, 190, 2, 0.4)}
              {heads.map((h, i) => {
                const y = doc.y + (narrow ? 128 : 134) + i * (narrow ? 90 : 118), from = s.y[i] + s.h / 2, to = y + 26;
                const lane = 346 + (2 - i) * 13;
                return (
                  <g key={h}>
                    <rect x={doc.x + pad - 8} y={y - 8} width={doc.w - 2 * pad + 16} height="66" fill="#dfe6f6" />
                    <text x={doc.x + pad} y={y + 10} fontSize="15" fontWeight="600" fill={INK}>{h}</text>
                    {lines(doc.x + pad, y + 22, doc.w - 2 * pad, 3, 0.7)}
                    <path fill="none" stroke={BLUE} strokeWidth="1.8" d={narrow
                      ? `M${s.w} ${from} H${lane - 8} Q${lane} ${from} ${lane} ${from + 8} V${to - 8} Q${lane} ${to} ${lane - 8} ${to} H${doc.w - pad + 8}`
                      : `M250 ${from} C340 ${from} 340 ${to} ${doc.x + pad - 8} ${to}`} />
                    <circle cx={s.w} cy={from} r="4.5" fill={BLUE} />
                    <circle cx={narrow ? doc.w - pad + 8 : doc.x + pad - 8} cy={to} r="4.5" fill={BLUE} />
                  </g>
                );
              })}
            </>
          ),
        };
      }} />
    </figure>
  );
}

const needle = (x: number, fill: string, base = 90) => <path d={`M${x} ${base + 14} l-3 -24 l3 -74 l3 74 z`} fill={fill} />;

/** What each version of the radar reports when nothing is there. */
export function Phantom() {
  return (
    <Both label="A distance scale from 0 to 700 cm. The original points at 646, the rewrite at 0." draw={(narrow) => {
      const W = narrow ? 400 : 1296, x = (c: number) => (c / 700) * W, step = narrow ? 200 : 100, size = narrow ? 17 : 20;
      return {
        box: `-4 0 ${W + 8} 140`,
        art: (
          <>
            <line x2={W} y1="90" y2="90" stroke={INK} />
            {range(narrow ? 36 : 71).map((i) => {
              const c = i * (narrow ? 20 : 10), major = c % 100 === 0;
              return <line key={c} x1={x(c)} x2={x(c)} y1="90" y2={major ? 106 : 97} stroke={INK} strokeWidth={major ? 1.6 : 0.8} />;
            })}
            {range(700 / step + 1 | 0).map((i) => (
              <text key={i} x={x(i * step)} y="132" fontSize={size} fill={INK} textAnchor={i ? (i * step === 700 ? "end" : "middle") : "start"}>{i * step}{i * step === 700 && " cm"}</text>
            ))}
            {needle(x(646), "#7c868b")}{needle(0, BLUE)}
            <text x={x(646) - 12} y={narrow ? 50 : 26} fontSize={size} fill={INK2} textAnchor="end">{narrow ? "the original: 646 cm" : "the original, with nothing there: 646 cm"}</text>
            <text x="14" y="26" fontSize={size} fill={BLUE} fontWeight="600">the rewrite: 0</text>
          </>
        ),
      };
    }} />
  );
}

/** Every fifth angle of a sweep out and back. The original stops on 165 twice. */
export function Twice() {
  return (
    <Both label="Ticks for each sweep. The original doubles the tick at 165 degrees, the rewrite does not." draw={(narrow) => {
      const left = narrow ? 0 : 180, step = narrow ? 6.5 : 17.75, W = narrow ? 400 : 1296;
      const tick = (x: number, y: number, hot: boolean) => (
        <line key={`${x}${y}${hot}`} x1={x} x2={x} y1={y - (hot ? 10 : 0)} y2={y + (hot ? 42 : 32)} stroke={hot ? BLUE : INK} strokeWidth={hot ? 3 : 1.2} />
      );
      return {
        box: `-2 0 ${W + 4} ${narrow ? 176 : 156}`,
        art: [["the original", 9], ["the rewrite", 0]].map(([name, extra], row) => {
          const y = narrow ? 34 + row * 92 : 22 + row * 82, gap = narrow && extra ? 7 : Number(extra), top = left + 30 * step;
          return (
            <g key={name}>
              <text x="0" y={narrow ? y - 14 : y + 22} fontSize={narrow ? 17 : 20} fontWeight="600" fill={row ? BLUE : INK2}>{name}</text>
              {range(30).map((i) => tick(left + i * step, y, false))}
              {tick(top, y, true)}
              {gap > 0 && tick(top + gap, y, true)}
              {range(30).map((i) => tick(top + gap + (i + 1) * step, y, false))}
            </g>
          );
        }),
      };
    }} />
  );
}

/** 220th of 4,012 on a ruler. */
export function CupScale({ rank, field }: { rank: number; field: number }) {
  return (
    <Both label={`Finishing position, ${rank}th of ${field.toLocaleString("en-US")}`} draw={(narrow) => {
      const W = narrow ? 400 : 900, x = W * (1 - (rank - 1) / (field - 1)), n = narrow ? 40 : 80;
      return {
        box: `-1 4 ${W + 2} 68`,
        art: (
          <>
            <line x2={W} y1="34" y2="34" stroke={INK} />
            {range(n + 1).map((i) => <line key={i} x1={(i * W) / n} x2={(i * W) / n} y1="34" y2={i % 10 ? 40 : 46} stroke={INK} strokeWidth={i % 10 ? 0.7 : 1.4} />)}
            <rect x={x} y="20" width={W - x} height="14" fill={BLUE} />
            <text x="0" y="66" fontSize="17" fill={INK2}>{field.toLocaleString("en-US")}th</text>
            <text x={W} y="66" fontSize="17" fill={INK2} textAnchor="end">1st</text>
            <text x={x - 12} y="26" fontSize="18" fontWeight="600" fill={BLUE} textAnchor="end">finished in here</text>
          </>
        ),
      };
    }} />
  );
}
