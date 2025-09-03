import Image from "next/image";
import { Card } from "@/components/ui/card";

export default function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="relative aspect-video">
             <Image
              src="https://picsum.photos/600/400"
              alt="Team working on renewable energy project"
              data-ai-hint="renewable energy"
              fill
              className="rounded-lg object-cover shadow-lg"
            />
          </div>
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">About GREEN ENARGY INFRASTRUCTURE</h2>
            <p className="text-lg text-muted-foreground">
              GREEN ENARGY INFRASTRUCTURE is at the forefront of the global energy transition. We are a team of dedicated professionals committed to developing, constructing, and operating high-quality renewable energy solutions.
            </p>
            <p className="text-muted-foreground">
              Our expertise spans across solar and wind power generation, as well as the integration of smart grid infrastructure to create a more resilient and efficient energy system. We believe in a sustainable future, and our mission is to make clean energy accessible and affordable for everyone.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
