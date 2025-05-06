import { useState } from "react";

const teams = [
  { name: "Flickor 2018", coaches: "Börje Thoresson, Linnéa Walldén" },
  { name: "Pojkar 2017", coaches: "Anders Svensson, Emma Olsson" },
];

export default function CourseTeams() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTeams = teams.filter((team) => {
    const lowerSearch = searchTerm.toLowerCase();

    return (
      team.name.toLowerCase().includes(lowerSearch) ||
      team.coaches.toLowerCase().includes(lowerSearch)
    );
  });

  // const handleSave = () => {
  //   console.log("Spara klickad! Just nu filtrerade lag:", filteredTeams);
  //   alert("Lag sparade (simulerat)!");
  // };

  return (
    <div className="space-y-4">
      {/* Sökfält + sortera */}
      <div className="flex items-center mb-4">
        <input
          type="text"
          placeholder="Sök efter lag"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border border-gray-300 p-2 rounded-md flex-grow mr-2"
        />
        <button className="border border-gray-300 px-3 py-2 rounded-md text-sm">
          Sortera efter
        </button>
      </div>

      {/* Lista av lag */}
      {filteredTeams.length > 0 ? (
        filteredTeams.map((team) => (
          <div
            key={team.name}
            className="border rounded-lg p-4 flex justify-between items-center"
          >
            {/* Vänster: ikon + laginfo */}
            <div className="flex items-center gap-3">
              {/* Ikon */}
              <div className="bg-gray-100 p-2 rounded-full">
                ⚽️
              </div>
              {/* Laginfo */}
              <div>
                <p className="font-semibold text-base">{team.name}</p>
                <p className="text-sm text-gray-600">{team.coaches}</p>
              </div>
            </div>

            {/* Hantera-knapp */}
            <button className="border border-gray-300 px-3 py-1 rounded-md text-sm">
              Hantera lag
            </button>
          </div>
        ))
      ) : (
        <p className="text-sm text-gray-500 italic">Inga lag matchar din sökning.</p>
      )}
    </div>
  );
}
