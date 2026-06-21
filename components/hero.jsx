

"use client";
import Link from "next/link";
import { useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const HeroSection = () => {
   const imageRef = useRef(null);

   useEffect(() => {
    const imageElement = imageRef.current;
   
    const handleScroll = () => {
      const scrollposition = window.scrollY;
      const scrollthreshold = 100;


        if (scrollposition > scrollthreshold) {
          imageElement.classList.add("scrolled");
        } else {
          imageElement.classList.remove("scrolled");
        }
      };
    window.addEventListener("scroll", handleScroll);
     return () => window.removeEventListener("scroll", handleScroll);

  }, []);
  return (
    <section className="w-full pt-36 md:pt-48 pb-10">
        <div className="space-y-6 text-center">
            <div className="space-y-6 mx-auto">
                <h1 className=" text-5xl font-bold md:text-6xl lg:text-7xl xl:text-8xl gradient-title">
                    Welcome to AI Mock Interview
                    <br />
                    Professional Preparation
                </h1>
                  <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl">
            Accelerate your career with tailored guidance,
             expert interview preparation, and AI-driven tools for landing your next job.
          </p>
            </div>

        <div className="flex justify-center space-x-4">
         <Link href="/dashboard">
            <Button size="lg" className="px-8 "  variant="outline">
                 GET STARTED </Button>
         </Link>
         <Link href="https://www.youtube.com/watch?v=UbXpRv5ApKA&t=613s">
            <Button size="lg" variant="outline" className="px-8" >
                 Learn it </Button>
         </Link>
         </div>
         <div className="hero-image-wrapper mt-5 md:mt-0" ref={imageRef}>
            <div>
                <Image
                src={"/banner.jpeg"}
                width={1280}
                height={720}
                alt="Banner AI"
                className="hero-image rounded-lg shadow-2xl border mx-auto"
                priority
                />
            </div>
         </div>
         </div>

    </section>
  );
}

export default HeroSection;
