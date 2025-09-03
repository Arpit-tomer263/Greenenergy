import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sun, Wind, Network, Briefcase } from "lucide-react";

const services = [
  {
    icon: <Sun className="h-10 w-10 text-primary" />,
    title: "Solar Energy Solutions",
    description: "Comprehensive solar solutions, from residential rooftops to large-scale solar farms, designed for maximum efficiency and return on investment.",
  },
  {
    icon: <Wind className="h-10 w-10 text-primary" />,
    title: "Wind Energy Infrastructure",
    description: "Development and construction of onshore and offshore wind farms, harnessing the power of wind to generate clean electricity.",
  },
  {
    icon: <Network className="h-10 w-10 text-primary" />,
    title: "Smart Grid Integration",
    description: "Modernizing energy grids with smart technology for improved reliability, efficiency, and integration of renewable energy sources.",
  },
  {
    icon: <Briefcase className="h-10 w-10 text-primary" />,
    title: "Energy Consultation",
    description: "Expert advisory services to help businesses and communities transition to sustainable energy practices and infrastructure.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24 bg-secondary/50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Our Services</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We provide end-to-end solutions to power a greener tomorrow.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Card key={index} className="text-center shadow-md hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="items-center">
                {service.icon}
                <CardTitle className="mt-4">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
