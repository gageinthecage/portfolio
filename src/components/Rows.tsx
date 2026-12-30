import Image from "next/image";
import Link from "next/link";
import { hasPage, pathTo, rowsFor, type Work } from "@/content/work";

function Row({ w }: { w: Work }) {
  const inside = (
    <>
      <Image src={w.thumb ?? `/thumbs/${w.slug}.png`} alt="" width={512} height={288} />
      <span className="main">
        <strong>{w.name}</strong>
        <span>{w.what}</span>
        {w.waitingOn && <span className="held">Not public yet. Waiting on {w.waitingOn}.</span>}
      </span>
      <span className="res"><em>{w.kind}</em>{w.result}</span>
      {hasPage(w) && (
        <svg className="arr" viewBox="0 0 34 16" aria-hidden="true">
          <path d="M0 8H32M25 1l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      )}
    </>
  );
  return hasPage(w) ? <Link className="row" href={pathTo(w)}>{inside}</Link> : <div className="row">{inside}</div>;
}

export default function Rows({ section }: { section: Work["section"] }) {
  return (
    <ul className="rows">
      {rowsFor(section).map((w) => <li key={w.slug}><Row w={w} /></li>)}
    </ul>
  );
}
