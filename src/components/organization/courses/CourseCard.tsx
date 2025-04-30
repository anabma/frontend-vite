import { useState } from "react";
import AddCoachModal from "./AddCoachModal";
import { Card, Button } from "@heroui/react";
interface Coach {
  id: string;
  name: string;
  team: string;
}

interface CourseCardProps {
  title: string;
  description: string;
  playerCount?: number;
  trainerCount?: number;
  imageUrl?: string;
  onManage?: () => void;
}

export default function CourseCard({
  title,
  description,
  playerCount,
  trainerCount,
  imageUrl,
  onManage,
}: CourseCardProps) {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedCoaches, setSelectedCoaches] = useState<Coach[]>([]);

  const handleAddCoaches = (selected: Coach[]) => {
    setSelectedCoaches(selected);
    setIsAddModalOpen(false);
  };

  return (
    <>
      <Card className="w-full max-w-6xl bg-white shadow rounded-2xl p-6">
        <div className="flex flex-col md:flex-row justify-between gap-6">
          {/* Vänster - Text */}
          <div className="flex-1 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <h3 className="text-xl font-semibold">{title}</h3>
              <Button
                className="bg-green-500 hover:bg-green-600"
                onPress={onManage}
              >
                Hantera kursen
              </Button>
            </div>

            <p className="text-gray-700 mt-2">{description}</p>

            {/* Lag och tränare info */}
            {playerCount !== undefined && trainerCount !== undefined && (
              <p className="mt-4 text-gray-800 font-semibold">
                Lag: {playerCount} st, Tränare: {trainerCount} st
              </p>
            )}

            {/* Tillagda tränare */}
            {selectedCoaches.length > 0 && (
              <div className="mt-2">
                <p className="text-sm font-medium text-gray-700 mb-1">Tillagda tränare:</p>
                <ul className="text-sm text-gray-600 list-disc list-inside">
                  {selectedCoaches.map((c) => (
                    <li key={c.id}>{c.name} – {c.team}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Knappar */}
            <div className="mt-4 flex flex-col md:flex-row gap-4">
              <Button variant="bordered" className="w-full">
                Ändra beskrivning
              </Button>
              <Button
                variant="bordered"
                className="w-full"
                onPress={() => setIsAddModalOpen(true)}
              >
                + Lägg till tränare
              </Button>
            </div>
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

      {/* MODAL: Lägg till tränare */}
      <AddCoachModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddCoaches}
      />
    </>
  );
}
