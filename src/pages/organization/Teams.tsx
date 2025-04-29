import { Button } from "@heroui/react";
import { Select, SelectItem } from "@heroui/react";
import { useEffect, useState } from "react";

import { ITeam } from "@/types";
import Section from "@/components/layout/Section";
import TeamList from "@/components/TeamInterface/TeamList";

export default function TeamPage() {
  const [teams, setTeams] = useState<ITeam[]>([]);
  const [selectedGender, setSelectedGender] = useState<string | null>(null);

  useEffect(() => {
    const fetchTeams = async () => {
      try {
        const response = await fetch(`http://localhost:3000/teams/`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (response.ok) {
          const { data } = await response.json();

          console.log("Data: ", data);
          setTeams(data.slice(0, 20));
        }
      } catch (error) {
        console.error("Error: ", error);
      }
    };

    fetchTeams();
  }, []);

  const filteredTeams = selectedGender
    ? teams.filter((team) => team.gender === selectedGender)
    : teams;

  return (
    <Section>
      <h1>Hammarby IK</h1>
      <div className="flex gap-4">
        <Button
          className={
            selectedGender === "Pojkar" ? "bg-blue-500 text-white" : ""
          }
          onPress={() => setSelectedGender("Pojkar")}
        >
          Pojkar
        </Button>
        <Button
          className={
            selectedGender === "Flickor" ? "bg-blue-500 text-white" : ""
          }
          onPress={() => setSelectedGender("Flickor")}
        >
          Flickor
        </Button>
      </div>
      <Select className="max-w-xs" label="Ålder" placeholder="Välj ålder">
        <SelectItem>2011</SelectItem>
        <SelectItem>2012</SelectItem>
        <SelectItem>2013</SelectItem>
        <SelectItem>2014</SelectItem>
      </Select>

      <div className="flex">
        <TeamList teams={filteredTeams} />
        <TeamList teams={filteredTeams} />
      </div>
    </Section>
  );
}
