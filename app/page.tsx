import CategorySection from "@/components/home/CategorySection";
import CollagenInfo from "@/components/home/CollagenInfo";
import FinalCTA from "@/components/home/FinalCTA";
import FlavouredFormula from "@/components/home/FlavourFormula";
import FromCatchToSachet from "@/components/home/FromCatchToSachet";
import HeroSection from "@/components/home/Hero";
import HomeReviews from "@/components/home/HomeReview";
import HonestByDesign from "@/components/home/HonestByDesing";
import HowToUse from "@/components/home/HowtoUse";
import MeetFounders from "@/components/home/MeetFounder";
import ProductShowcase from "@/components/home/ProductShowcase";
import QuickFAQs from "@/components/home/QuickFAQs";
import TrustBar from "@/components/home/TrustBar";
// import Image from "next/image";

export default function Home() {
  return (
      <main className="">
       <HeroSection/>
       <TrustBar/>
       <ProductShowcase/>
       <CollagenInfo/>
       <HowToUse/>
       {/* <FlavouredFormula/> */}
       {/* <HonestByDesign/> */}
       {/* <FromCatchToSachet/> */}

       {/* <MeetFounders/> */}
       <HomeReviews/>
       <QuickFAQs/>
       <FinalCTA/>
       {/* <CategorySection/> */}
      </main>
  );
}
