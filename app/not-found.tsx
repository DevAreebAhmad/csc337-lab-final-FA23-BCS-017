import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-16 text-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="mt-2">This clinic slot or page does not exist.</p>
      <Link href="/resources" className="mt-4 inline-block text-teal-700 underline">Back to clinic slots</Link>
    </section>
  );
}
