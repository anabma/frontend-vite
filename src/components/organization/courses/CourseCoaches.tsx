// export default function CourseTeams() {
//   return <h2>Tränare</h2>;
// }

import { useState } from "react";

// Dummy-data för tränare
const coaches = [
  { name: "Åke Olsson", team: "Flickor 2018" },
  { name: "Sara Persson", team: "Flickor 2018" },
];

export default function CourseCoaches() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCoaches = coaches.filter((coach) =>
    coach.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-4">
      {/* Sökfält + filter + sortering */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-4">
        <input
          type="text"
          placeholder="Sök efter tränare"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border border-gray-300 p-2 rounded-md flex-grow"
        />
        <select
          aria-label="Kursstatus"
          className="border border-gray-300 p-2 rounded-md">
          <option value="">Kursstatus</option>
          <option value="klar">Godkänd</option>
          <option value="ej_klar">Ej godkänd</option>
        </select>
        <button className="border border-gray-300 px-3 py-2 rounded-md text-sm">
          Sortera efter
        </button>
      </div>

      {/* Lista av tränare */}
      {filteredCoaches.length > 0 ? (
        filteredCoaches.map((coach) => (
          <div
            key={coach.name}
            className="border rounded-lg p-4 flex justify-between items-center"
          >
            <div className="flex items-center gap-3">
              {/* Ikon */}
              <div className="bg-gray-100 p-2 rounded-full">
                ⚽️
              </div>
              {/* Info */}
              <div>
                <p className="font-semibold text-base">{coach.name}</p>
                <p className="text-sm text-gray-600">{coach.team}</p>
              </div>
            </div>

            {/* Status + hantera */}
            <div className="flex items-center gap-3">
              <span title="Godkänd" className="text-green-500 text-lg">✅</span>
              <button className="border border-gray-300 px-3 py-1 rounded-md text-sm">
                Hantera tränare
              </button>
            </div>
          </div>
        ))
      ) : (
        <p className="text-sm text-gray-500 italic">Inga tränare matchar din sökning.</p>
      )}
    </div>
  );
}

