import { createTableUtils } from "@/components/common/DataTable/utils";
import { IUser } from "@/types";

// One simple call creates both filter and sort functions
export const { filterFunction: filterCoaches, sortFunction: sortCoaches } =
  createTableUtils<IUser>({
    filter: {
      // Specify which fields to search in
      searchFields: ["name", "email", "team", "fullName"],
      // Add custom field extractors for complex fields
      fieldExtractors: {
        // teamName: (team) => `${team.gender} ${team.year}`,
      },
    },
    sort: {
      // Add custom sort handlers for specific columns
      // columnHandlers: {
      //   name: (a, b) => [`${a.gender} ${a.year}`, `${b.gender} ${b.year}`],
      //   coaches: (a, b) => [a.coaches?.length || 0, b.coaches?.length || 0],
      //   format: (a, b) => [a.format?.name || "", b.format?.name || ""],
      // },
      // Default sort field
      defaultField: "name",
    },
  });
