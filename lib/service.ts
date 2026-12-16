import { Pest } from "@/types/pest";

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
