import { SortDescriptor } from "@heroui/react";

import { ITeam } from "@/types/models/team";

/**
 * Filter teams based on search text
 */
export function filterTeams(team: ITeam, filterValue: string): boolean {
  const lowercasedFilter = filterValue.toLowerCase();

  // Create searchable text from team properties
  const teamName = `${team.gender} ${team.year}`.toLowerCase();

  const coachNames =
    team.coaches
      ?.map((coach) => `${coach.firstName} ${coach.lastName}`.toLowerCase())
      .join(" ") || "";

  const formatName = team.format?.name?.toLowerCase() || "";

  // Check if any fields match the filter
  return (
    teamName.includes(lowercasedFilter) ||
    coachNames.includes(lowercasedFilter) ||
    formatName.includes(lowercasedFilter)
  );
}

/**
 * Sort teams based on column and direction
 */
export function sortTeams(teams: ITeam[], descriptor: SortDescriptor): ITeam[] {
  return [...teams].sort((a, b) => {
    let first, second;
    const columnKey = descriptor.column as string;

    // Get sortable values based on column
    switch (columnKey) {
      case "name":
        first = `${a.gender} ${a.year}`;
        second = `${b.gender} ${b.year}`;
        break;
      case "year":
        first = a.year;
        second = b.year;
        break;
      case "coaches":
        first = a.coaches?.length || 0;
        second = b.coaches?.length || 0;
        break;
      case "format":
        first = a.format?.name || "";
        second = b.format?.name || "";
        break;
      default:
        if (typeof columnKey === "string" && columnKey in a) {
          first = a[columnKey as keyof ITeam];
          second = b[columnKey as keyof ITeam];
        } else {
          first = "";
          second = "";
        }
    }

    // Compare values
    const cmp =
      typeof first === "number" && typeof second === "number"
        ? first - second
        : String(first || "").localeCompare(String(second || ""));

    return descriptor.direction === "descending" ? -cmp : cmp;
  });
}
