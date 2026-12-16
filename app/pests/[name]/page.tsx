import { getPest } from "@/lib/service";

interface PestPageProps{
    params: Promise<{name: string}>;
}

const PestPage = async ({params}: PestPageProps) => {

    const {name} = await params;
    const pest = await getPest(name);

    if(pest === null){
        return <p className="text-zinc-500">No pest by that name.</p>
    }

  return (
    <main className="mx-auto max-w-2xl p-8">
         <h1 className="mb-6 text-3xl font-bold capitalize">{name}</h1>
         <p className="text-zinc-600">Height: {pest.height}</p>
    </main>
  )
}

export default PestPage