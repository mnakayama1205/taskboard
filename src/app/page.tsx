import { Taskboard } from "@/components/Taskboard";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold">Taskboard</h1>
      <Taskboard />
    </main>
  );
}
