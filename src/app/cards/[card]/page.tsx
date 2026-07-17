import { cards } from "@/data/cards";
export default async function CardPage({

  params,
}: {
  params: Promise<{ card: string }>;
}) {
  const { card } = await params;
const foundCard = cards.find((c) => c.id === card);

if (!foundCard) {
  return <h1>Karta nie istnieje.</h1>;
}
 return (
  <main className="min-h-screen p-8 flex justify-center">
    <div className="w-80 rounded-2xl bg-zinc-900 p-6 shadow-lg">
      <img
        src={foundCard.image}
        className="h-96 w-full rounded-xl object-cover"
      />

      <h1 className="mt-4 text-3xl font-bold">
        {foundCard.name}
      </h1>

      <p className="text-zinc-400">
        {foundCard.set}
      </p>

      <p className="mt-2">
        ⭐ {foundCard.rarity}
      </p>

      <p>
        💰 {foundCard.price}
      </p>
    </div>
  </main>
);
}

