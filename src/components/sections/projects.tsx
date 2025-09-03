import Image from "next/image";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const projects = [
  {
    title: "Mojave Solar Farm",
    description: "A 250 MW solar power facility providing clean energy to over 100,000 homes in Southern California.",
    image: "https://picsum.photos/600/400?random=1",
    aiHint: "solar farm",
  },
  {
    title: "North Sea Wind Park",
    description: "An offshore wind project with 150 turbines, powering coastal communities and reducing carbon emissions.",
    image: "https://picsum.photos/600/400?random=2",
    aiHint: "wind farm",
  },
  {
    title: "City Smart Grid Upgrade",
    description: "A comprehensive grid modernization project that improved energy efficiency and reliability for a major metropolitan area.",
    image: "https://picsum.photos/600/400?random=3",
    aiHint: "smart grid",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Our Projects</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            A look at some of our successful renewable energy initiatives.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group">
              <CardHeader className="p-0">
                <div className="relative aspect-video">
                  <Image
                    src={project.image}
                    alt={project.title}
                    data-ai-hint={project.aiHint}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-muted-foreground">{project.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
