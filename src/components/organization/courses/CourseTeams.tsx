const teams = [
  { name: "Flickor 2018", coaches: "Börje Thoresson, Linnéa Walldén" },
  { name: "Pojkar 2017", coaches: "Anders Svensson, Emma Olsson" },
];

export default function CourseTeams() {
  return (
    <>
      <h2>Lag</h2>
      {teams.map((team) => (
        <p key={team.name}>{team.name}</p>
      ))}
    </>
  );
}
