import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#0B1020] px-6 text-center text-[#F5F7FF]">
      <p className="text-sm font-semibold uppercase tracking-widest text-[#22D3EE]">404</p>
      <h1 className="text-3xl font-extrabold sm:text-4xl">Page not found</h1>
      <p className="max-w-md text-[#A5AECB]">The page you are looking for does not exist or has moved.</p>
      <Link
        href="/"
        className="rounded-full px-6 py-3 font-bold text-white transition hover:brightness-110"
        style={{ background: "linear-gradient(135deg, #4F46E5 0%, #6D5AF0 55%, #0EA5E9 100%)" }}
      >
        Back to home
      </Link>
    </main>
  );
}
