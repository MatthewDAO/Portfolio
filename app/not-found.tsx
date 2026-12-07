import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col gap-4 py-24">
      <p className="m-0 font-mono text-sm text-muted">404</p>
      <h1 className="m-0 text-4xl font-bold">This page isn&apos;t in the notebook yet.</h1>
      <Link href="/" className="font-mono text-link">← back to the start</Link>
    </div>
  );
}
