import { useEffect, useState } from "react";

import Hero from "@/components/layout/Hero";
// import heroImage from "@/assets/images/emilio-garcia-AWdCgDDedH0-unsplash.jpg";
import Section from "@/components/layout/Section";
import FreeMaterialCard from "@/components/FreeMaterialCard";
import { IDocument } from "@/types";


export default function Page() {
  const [document, setDocument] = useState<IDocument[]>([]);

  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        const response = await fetch(`http://localhost:3000/documents/`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (response.ok) {
          const data = await response.json();

          setDocument(data.data);
        }
      } catch (error) {
        console.error("Error: ", error);
      }
    };

    fetchDocuments();
  }, []);

  return (
    <div>
      {/* <Hero
        dark
        top
        minHeight="md"
        bgImg={heroImage}
        className="bg-green-800 text-shadow-lg/50"
        overlay="bg-green-700/70"
        imageFilter="contrast(1.5) saturate(1.1)"
      > */}
        <Section className="flex flex-col items-start gap-4" maxWidth="3xl">
          <h1 className="text-branding1">Gratis material</h1>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Molestiae
            voluptas nihil necessitatibus voluptate quidem porro ad tenetur
            numquam eveniet laudantium quo quod expedita iusto, blanditiis natus
            molestias provident. Totam, explicabo.
          </p>
        </Section>
      {/* </Hero> */}
      <Section className="bg-branding3 flex flex-col gap-4">
        <ul className="flex flex-col gap-5">
          {document.map((doc) => (
            <li key={doc.id}>
              <FreeMaterialCard
                title={doc.title}
                description={doc.description}
                imgURL={doc.imgURL}
                fileURL={doc.fileURL}
                id={doc.id}
              />
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
