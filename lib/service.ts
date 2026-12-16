import { Pest, PestDetails } from "@/types/pest";

export const getPests = async (): Promise<Pest[]> => {
  try {
    const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");

    if (!res.ok) {
      throw new Error("The list did not come back. Status " + res.status);
    }

    const data = await res.json();

    return data.results;
  } catch (error) {
    console.log(error);
    return [];
  }
};


export const getPest = async (name: string): Promise<PestDetails | null> => {
  try {
    const res = await fetch("https://pokeapi.co/api/v2/pokemon/" + name);

    if (!res.ok) {
      throw new Error("The pest did not come back. Status " + res.status);
    }

    return await res.json();

    
  } catch (error) {
    console.log(error);
    return null;
  }
};