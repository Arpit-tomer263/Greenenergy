import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section id="home" className="relative h-[calc(100vh-4rem)] w-full">
      <Image
        src="https://picsum.photos/1920/1080"
        alt="Solar panels and wind turbines"
        data-ai-hint="solar panels wind turbines"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 flex h-full items-center justify-center">
        <div className="container text-center text-white">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Powering a Sustainable Future
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-neutral-200">
            Pioneering the transition to clean energy with state-of-the-art solar, wind, and smart grid solutions.
          </p>
          <div className="mt-10">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="#about">Learn More</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
