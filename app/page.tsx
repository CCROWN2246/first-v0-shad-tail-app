import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-blue-500">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-white">Hello, Next.js + Tailwind 👋</h1>
        <p className="text-gray-200">
          You are editing <code className="font-mono">app/page.tsx</code>
        </p>
        <Link
          href="/about"
          className="inline-block px-4 py-2 bg-white text-blue-500 font-semibold rounded-lg shadow hover:bg-gray-100"
        >
          Go to About Page
        </Link>
      </div>
    </main>
  );
}
