import FlutuantHeader from "@/components/FlutuantHeader";
import Footer from "@/components/Footer";
import Logo from "@/components/Logo";
import MovieCarousel from "@/components/MovieCarousel";

export default async function Home() {
  return (
    <>
      <FlutuantHeader center={<Logo />} />
      <MovieCarousel />
      <Footer />
    </>
  );
}
