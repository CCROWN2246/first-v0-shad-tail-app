import Link from "next/link";
import { Button } from "@/components/ui/button"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"


export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-blue-500">
      <div className="space-y-6 max-w-lg mx-auto bg-yellow-100 p-6 rounded-xl shadow-lg">
        <h1 className="text-4xl font-bold text-blue-600">Hello, Tailwind!</h1>
        <p className="text-lg text-gray-700">
          Tailwind makes it easy to style directly in your markup. 🚀
        </p>
        <Input type="text" placeholder="Type something..." />
        <Button>Shadcn Button</Button>
        <Button variant="destructive">Delete</Button>
        <Button size="lg">Big Button</Button>
        <Button variant="outline">Outline Button</Button>
        <Button variant="success">Success Button</Button>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Card One</CardTitle>
              <CardDescription>First example card</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Content inside card one.</p>
            </CardContent>
            <CardFooter>
              <Button>Action</Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Card Two</CardTitle>
              <CardDescription>Second example card</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Content inside card two.</p>
            </CardContent>
            <CardFooter>
              <Button>Action</Button>
            </CardFooter>
          </Card>
        </div>


      </div>

    </main>
  );
}
