import Hero from "@/components/sections/Hero";
import Sobre from "@/components/sections/Sobre";
import Artistas from "@/components/sections/Artistas";
import Servicos from "@/components/sections/Servicos";
import Repertorio from "@/components/sections/Repertorio";
import Galeria from "@/components/sections/Galeria";
import Videos from "@/components/sections/Videos";
import Contato from "@/components/sections/Contato";

export default function Home() {
  return (
    <>
      <Hero />
      <Sobre />
      <Artistas />
      <Servicos />
      <Repertorio />
      <Galeria />
      <Videos />
      <Contato />
    </>
  );
}
