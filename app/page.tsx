import Link from "next/link";

export default function Home(){
  return (
    <main className="p-8 max-w-2x1">
      <h1 className="text-3x1 font-bold">
        Hi, I'm Mike Palapar
      </h1>
      <p className="mt-2">
        Welcome to my first next.js app.

      </p>
      <Link href="/projects" className="mt-4 inline-block underline">
        See my Projects
      </Link>
    
    </main>
  )
}