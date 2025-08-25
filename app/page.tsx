import Link from "next/link";
import { Button } from "@/components/ui/button"


export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-blue-500">
      <div className="space-y-6 max-w-lg mx-auto bg-yellow-100 p-6 rounded-xl shadow-lg">
        <h1 className="text-4xl font-bold text-blue-600">Hello, Tailwind!</h1>
        <p className="text-lg text-gray-700">
          Tailwind makes it easy to style directly in your markup. 🚀
        </p>
        <Button>Shadcn Button</Button>
      </div>

    </main>
  );
}
