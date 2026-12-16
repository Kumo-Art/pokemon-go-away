import PestList from "@/components/PestList";
import { getPests } from "@/lib/service";

export default async function Home() {

  const pests = await getPests();

  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="mb-2 text-3xl font-bold">Pokemon Go Away</h1>
      <p className="mb-6 text-zinc-500">We remove what you cannot.</p>
      <PestList pests={pests} />
    </main>
  );
}
