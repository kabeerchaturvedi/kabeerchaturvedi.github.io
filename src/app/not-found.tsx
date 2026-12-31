import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found | Kabeer Chaturvedi" };

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>Page not found</h1>
      <p>There is nothing at this address.</p>
      <Link className="button" href="/">
        Go to the home page
      </Link>
    </main>
  );
}
