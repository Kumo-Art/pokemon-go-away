import Link from "next/link";

interface PestCardProps {
  name: string;
}

const PestCard = ({ name }: PestCardProps) => {
  return (
    <li className="flex items-center gap-3 rounded-sm border border-zinc-200 bg-white px-4 py-3">
      <Link href={`/pests/${name}`} className="font-medium capitalize text-zinc-900 hover:underline">{name}</Link>
    </li>
  );
};

export default PestCard;
