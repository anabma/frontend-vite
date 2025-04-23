import TeamList from "@/components/TeamInterface/TeamList";
import { Button } from "@heroui/react";
import { Select, SelectItem } from "@heroui/react";
import { useEffect, useState } from "react";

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
        <div className="flex flex-col gap-8">
            <h2>Hammarby IK</h2>
            <div className="flex gap-4">
                <Button
                    onPress={() => setSelectedGender("Pojkar")}
                    className={
                        selectedGender === "Pojkar" ? "bg-blue-500 text-white" : ""
                    }
                >
                    Pojkar
                </Button>
                <Button
                    onPress={() => setSelectedGender("Flickor")}
                    className={
                        selectedGender === "Flickor" ? "bg-blue-500 text-white" : ""
                    }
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
        </div>
    );
}
