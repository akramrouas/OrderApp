import BestSellers from "./_components/bestSellers";
import Hero from "./_components/hero";
import AboutPage from "./about/page";



export default  async function Home() {
 

  return (
  
   <main>
    <Hero />
    <BestSellers/>
    <AboutPage/>
   </main>
  );
}
