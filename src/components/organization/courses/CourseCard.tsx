import { useState } from "react";
import { Card, Button } from "@heroui/react";

import AddCoachModal from "./AddCoachModal";
import EditDescriptionModal from "./EditDescriptionModal";

import image from "@/assets/images/tobias-flyckt-5yNJx9NO3Yc-unsplash.jpg";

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
  description: initialDescription,
  playerCount = 0,
  trainerCount = 0,
  imageUrl = image,
  onManage,
}: CourseCardProps) {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedCoaches, setSelectedCoaches] = useState<Coach[]>([]);
  const [description, setDescription] = useState(initialDescription);

  const handleAddCoaches = (selected: Coach[]) => {
    setSelectedCoaches(selected);
    setIsAddModalOpen(false);
  };

  const handleSaveDescription = (newDesc: string) => {
    setDescription(newDesc);
    setIsEditModalOpen(false);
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

            <p className="text-gray-700 mt-2 line-clamp-3 overflow-hidden">
              {description}
            </p>

            {/* Lag och tränare info */}
            {playerCount !== undefined && trainerCount !== undefined && (
              <p className="mt-4 text-gray-800 font-semibold">
                Lag: {playerCount} st, Tränare: {trainerCount} st
              </p>
            )}

            {/* Tillagda tränare */}
            {selectedCoaches.length > 0 && (
              <div className="mt-2">
                <p className="text-sm font-medium text-gray-700 mb-1">
                  Tillagda tränare:
                </p>
                <ul className="text-sm text-gray-600 list-disc list-inside">
                  {selectedCoaches.map((c) => (
                    <li key={c.id}>
                      {c.name} – {c.team}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Knappar */}
            <div className="mt-4 flex flex-col md:flex-row gap-4">
              <Button
                variant="bordered"
                className="w-full"
                onPress={() => setIsEditModalOpen(true)} // ✅ Det här gör att modalen visas
              >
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
      {/* Modal: Ändra beskrivning */}
      <EditDescriptionModal
        isOpen={isEditModalOpen}
        initialValue={description}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleSaveDescription}
      />
    </>
  );
}
