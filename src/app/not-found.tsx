import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page">
      <h1>There’s nothing at this address.</h1>
      <p className="gap">The page may have moved. <Link href="/projects">Projects</Link> and <Link href="/research">Research</Link> list everything.</p>
    </main>
  );
}
