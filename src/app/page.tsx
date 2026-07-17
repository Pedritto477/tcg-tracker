"use client";
import Link from "next/link";
import { useState } from "react";
import { cards } from "@/data/cards";

  function getRandomCard() {
  const random = Math.floor(Math.random() * cards.length);
  return cards[random];
}


export default function Home() {
const [openedCard, setOpenedCard] = useState<(typeof cards)[number] | null>(null);
const [packOpened, setPackOpened] = useState(false);
const [search, setSearch] = useState("");
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-4xl font-bold">
        TCG Tracker
      </h1>
      <div className="mt-8 flex justify-center">
      <input
  type="text"
  placeholder="Search card..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="mt-8 w-80 rounded-xl border border-zinc-700 bg-zinc-900 p-3 text-white outline-none focus:border-blue-500"
/>
</div>
<div className="mt-8 flex justify-center">
  {!packOpened && (
  
    <button
    onClick={() => {
      setOpenedCard(getRandomCard());
      setPackOpened(true);
    }}
    className="mt-6 w-48 h-64 rounded-2xl bg-gradient-to-br from-red-600 to-purple-600 text-white font-bold cursor-pointer hover:scale-110 active:scale-95 transition duration-200 shadow-lg"
  >
    BOOSTER PACK
  </button>
)}
 </div> 
{openedCard && (
  
  <div
  key={openedCard.name}
  className={`mt-8 w-64 rounded-2xl bg-zinc-900 p-4 shadow-lg animate-card ${
    openedCard.rarity === "1/1"
      ? "holo-card"
      : ""
  }`}
>
    <img
      src={openedCard.image}
      className="h-80 w-full rounded-xl object-cover"
    />

    <h2 className="mt-4 text-xl font-bold">
      {openedCard.name}
    </h2>

    <p className="text-zinc-400">
      {openedCard.set}
    </p>

    <p>
      Rarity: {openedCard.rarity}
    </p>

    <p>
      Cena: {openedCard.price}
    </p>
  </div>
)}
{openedCard && (
  <button
    onClick={() => {
      setOpenedCard(null);
      setPackOpened(false);
    }}
    className="mt-6 rounded-xl bg-blue-500 px-6 py-3 font-bold cursor-pointer hover:scale-105 transition"
  >
    OPEN AGAIN
  </button>
)}

      <section className="mt-8 flex gap-6 flex-wrap">


{cards
  .filter((card) =>
    card.name.toLowerCase().includes(search.toLowerCase())
  )
  .map((card) => (
  <Link
  href={`/cards/${card.id}`}
  key={card.name}
>
  <div className="w-64 rounded-2xl bg-zinc-900 p-4 shadow-lg hover:scale-105 transition cursor-pointer">
    <img
  src={card.image}
  className="h-80 w-full rounded-xl object-cover"
/>
    <h2 className="mt-4 text-xl font-bold">
      {card.name}
    </h2>

    <p className="text-zinc-400">
      {card.set}
    </p>

    <p className="mt-2">
      Cena: {card.price}
    </p>
    <p className="text-yellow-400">
  {card.rarity}
</p>
  </div>
</Link>
))}

</section>
        


        
      
    </main>
  );
}