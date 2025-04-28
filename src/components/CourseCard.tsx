import { useState } from "react";
import { Card, CardHeader, CardBody, CardFooter, Button } from "@heroui/react";

interface CourseCardProps {
  title: string;
  description: string;
  playerCount?: number;
  trainerCount?: number;
  imageUrl?: string;
}

export default function CourseCard({
  title,
  description,
  playerCount,
  trainerCount,
  imageUrl,
}: CourseCardProps) {
  const [showManage, setShowManage] = useState(false);

  return (
    <Card className="w-full max-w-6xl bg-white shadow rounded-2xl p-6">
      <div className="flex flex-col md:flex-row justify-between gap-6">
        {/* Vänster - Textinnehåll */}
        <div className="flex-1 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-xl font-semibold">{title}</h3>
            </div>
            <Button
              className="bg-green-500 hover:bg-green-600"
              onClick={() => setShowManage(!showManage)}
            >
              {showManage ? "Stäng" : "Hantera kursen"}
            </Button>
          </div>

          <p className="text-gray-700 mt-2">{description}</p>

          {playerCount !== undefined && trainerCount !== undefined && (
            <p className="mt-4 text-gray-800 font-semibold">
              Lag: {playerCount} st, Tränare: {trainerCount} st
            </p>
          )}

          {showManage && (
            <div className="mt-4 flex flex-col gap-2">
              <Button variant="outline" className="w-full">
                Ändra beskrivning
              </Button>
              <Button variant="outline" className="w-full">
                + Lägg till spelare till kurs
              </Button>
            </div>
          )}
        </div>

        {/* Höger - Bild och Visa Kursen */}
        <div className="w-full md:w-64 flex flex-col items-center">
          {imageUrl && (
            <img
              src={imageUrl}
              alt="Kursbild"
              className="rounded-lg object-cover w-full h-40"
            />
          )}
          <Button className="mt-4 bg-yellow-400 hover:bg-yellow-500 w-full">
            Visa kursen
          </Button>
        </div>
      </div>
    </Card>
  );
}
