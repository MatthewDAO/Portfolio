import type { Metadata } from "next";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = { alternates: { canonical: "/contact" }, title: "Contact", description: "Hire the agency, collaborate, or just say hi." };

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const { topic } = await searchParams;
  return (
    <div className="grid gap-12 pt-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <header className="rise flex flex-col gap-4">
        <h1 className="font-display m-0 text-5xl leading-none font-bold tracking-[-0.035em]">Let&apos;s talk.</h1>
        <p className="m-0 text-lg leading-relaxed text-body">
          Running a Shopify brand on Meta and want a steadier flow of creative to test? Want to collaborate, or compare notes? Send a message and I&apos;ll reply by email.
        </p>
      </header>
      <div className="rise" style={{ animationDelay: ".1s" }}>
        <ContactForm defaultTopic={typeof topic === "string" ? topic : undefined} />
      </div>
    </div>
  );
}
