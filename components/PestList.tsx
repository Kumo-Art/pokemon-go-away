"use client";

import { FormEvent,  useState } from "react";
import { getPests } from "@/lib/service";
import { Pest } from "@/types/pest";
import PestCard from "@/components/PestCard";
import SearchForm from "@/components/SearchForm";

interface PestListProps {
  pests: Pest[];
}



const PestList = ({pests}: PestListProps) => {
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");

 

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setQuery(search);
  };


  if (pests.length === 0) {
    return <p className="text-zinc-500">No pests came back.</p>;
  }

  const matches = pests.filter((pest) =>
    pest.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <SearchForm
        search={search}
        setSearch={setSearch}
        onSubmit={handleSubmit}
      />

      {matches.length === 0 ? (
        <p className="text-zinc-500">Nothing matched {query}.</p>
      ) : (
        <ul className="space-y-2">
          {matches.map((pest) => (
            <PestCard key={pest.name} name={pest.name} />
          ))}
        </ul>
      )}
    </div>
  );
};

export default PestList;
