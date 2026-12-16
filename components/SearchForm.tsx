import { FormEvent } from "react";

interface SearchFormProps {
  search: string;
  setSearch: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

const SearchForm = ({ search, setSearch, onSubmit }: SearchFormProps) => {
  return (
    <form onSubmit={onSubmit} className="mb-6 flex gap-2">
      <input
        type="text"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search by name"
        className="flex-1 rounded-sm border border-zinc-300 px-3 py-2"
      />
      <button
        type="submit"
        className="rounded-sm bg-zinc-900 px-4 py-2 text-white"
      >
        Search
      </button>
    </form>
  );
};

export default SearchForm;
