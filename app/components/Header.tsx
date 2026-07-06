import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-black text-white h-16 flex items-center justify-between px-8">

      <h1 className="text-2xl font-bold text-red-600">
        CineFlix
      </h1>

      <nav className="flex gap-8">

        <Link href="/">Início</Link>

        <Link href="/filmes">Filmes</Link>

        <Link href="/series">Séries</Link>

        <Link href="/animes">Animes</Link>

      </nav>

    </header>
  );
}