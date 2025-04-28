import Hero from "@/components/layout/Hero";
import heroImage from "@/assets/images/emilio-garcia-AWdCgDDedH0-unsplash.jpg";
import Section from "@/components/layout/Section";
import FreeMaterialCard from "@/components/FreeMaterialCard";
import { Icon } from "@iconify/react";

export default function Page() {
  return (
    <div>
      <Hero
        dark
        top
        minHeight="md"
        bgImg={heroImage}
        className="bg-green-800 text-shadow-lg/50"
        overlay="bg-green-700/70"
        imageFilter="contrast(1.5) saturate(1.1)"
      >
        <Section className="flex flex-col items-start gap-4" maxWidth="2xl">
          <h1>Gratis material</h1>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Molestiae
            voluptas nihil necessitatibus voluptate quidem porro ad tenetur
            numquam eveniet laudantium quo quod expedita iusto, blanditiis natus
            molestias provident. Totam, explicabo.
          </p>
        </Section>
      </Hero>
      <Section className=" flex flex-col gap-4">
        <FreeMaterialCard title="Filnamn" fileURL="hej" />
        <FreeMaterialCard title="Filnamn2" fileURL="hej" />
        <FreeMaterialCard title="Filnamn3" fileURL="hej" />
      </Section>
    </div>
  );
}
