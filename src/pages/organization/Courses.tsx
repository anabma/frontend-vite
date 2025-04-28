// import Section from "@/components/layout/Section";
// import CourseCard from "@/components/CourseCard";


// export default function Courses() {
//   return (
//     <Section className="bg-green-700">
//       <h1 className={""}>Courses</h1>
//       <CourseCard />
//       <CourseCard />
//     </Section>
//   );
// }

import Section from "@/components/layout/Section";
import CourseCard from "@/components/CourseCard";

export default function Courses() {
    return (
        <Section className="bg-green-700">
            <h1 className="text-4xl text-white font-bold mb-8">Kurser</h1>

            <div className="flex flex-col gap-8">
                <CourseCard
                    title="Spelarutbildningsplan"
                    description="Lorem ipsum dolor sit amet, consectetur adipiscing elit..."
                    playerCount={10}
                    trainerCount={4}
                    imageUrl="/some-image.jpg"
                />
                <CourseCard
                    title="Spelform: 3v3"
                    description="Lorem ipsum dolor sit amet, consectetur adipiscing elit..."
                    playerCount={10}
                    trainerCount={4}
                    imageUrl="/some-image.jpg"
                />
                <CourseCard
                    title="Spelform: 5v5"
                    description="Lorem ipsum dolor sit amet, consectetur adipiscing elit..."
                    playerCount={10}
                    trainerCount={4}
                    imageUrl="/some-image.jpg"
                />
            </div>
        </Section>
    );
}


