import Link from "next/link";
import HeroSection from "./components/HeroSection";
import Mission from "./components/Mission";
import Header from "./components/Header";
import OurTeam from "./components/OurTeam";
import Button from "./components/Button";


export default function Home(){
  return(
    <div className=""> 
    <Header/>  
    <div className="py-16"></div>
    <Button/>
  <HeroSection/>
  <Mission/>
  <OurTeam/>
    </div>
  );
}