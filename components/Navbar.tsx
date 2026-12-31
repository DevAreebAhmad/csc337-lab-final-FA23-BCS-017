import Link from "next/link";
import AuthButton from "./AuthButton";

export default function Navbar() {
  return (
    <nav className="bg-teal-700 text-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-4 px-4 py-3">
        <Link href="/" className="font-bold">Campus Clinic Booking</Link>
        <Link href="/resources">Clinic slots</Link>
        <Link href="/dashboard">My appointments</Link>
        <Link href="/staff">Staff</Link>
        <span className="ml-auto"><AuthButton /></span>
      </div>
    </nav>
  );
}
