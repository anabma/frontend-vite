import { addToast } from "@heroui/react";

import { SelectionAction } from "@/components/common/DataTable";
import { ITeam } from "@/types/models/team";
import { useApi } from "@/services/useApi";

/**
 * Creates a set of selection actions for team tables
 *
 * @param options Additional options and callbacks
 * @returns Array of selection actions for the DataTable
 */
export function useTeamSelectionActions(options?: {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}): SelectionAction<ITeam>[] {
  const api = useApi();

  return [
    {
      label: "Lägg till tränare",
      icon: "mingcute:user-add-line",
      color: "primary",
      onClick: (selectedTeams) => {
        console.log("Add coaches to teams:", selectedTeams);
        // In a real implementation, you would open a modal to add coaches
        // For example:
        // openCoachAssignmentModal(selectedTeams);

        // Show success message when done
        addToast({
          title: "Tränare tillagda",
          description: `Tränare har lagts till för ${selectedTeams.length} lag`,
          timeout: 3000,
          icon: "mingcute:check-circle-fill",
        });
        if (options?.onSuccess) options.onSuccess();
      },
    },
    {
      label: "Ta bort",
      icon: "mingcute:delete-line",
      color: "danger",
      variant: "flat",
      onClick: async (selectedTeams) => {
        if (
          confirm(
            `Är du säker på att du vill ta bort ${selectedTeams.length} lag?`
          )
        ) {
          try {
            // Show pending toast with promise
            addToast({
              title: "Tar bort lag...",
              description: `Tar bort ${selectedTeams.length} lag`,
              // Display a loading indicator that resolves with the promise
              promise: Promise.all(
                selectedTeams.map((team) =>
                  api.teams.useDelete().mutateAsync(team.id),
                ),
              )
                .then(() => {
                  // This will transform the toast to success state
                  return {
                    title: "Lag borttagna",
                    description: `${selectedTeams.length} lag har tagits bort`,
                    icon: "mingcute:check-circle-fill",
                  };
                })
                .catch((error) => {
                  // This will transform the toast to error state
                  if (options?.onError) options.onError(error as Error);

                  return {
                    title: "Fel",
                    description: "Ett fel uppstod när lagen skulle tas bort",
                    icon: "mingcute:close-circle-fill",
                  };
                }),
            });

            // Wait for deletion to complete
            await Promise.all(
              selectedTeams.map((team) =>
                api.teams.useDelete().mutateAsync(team.id)
              )
            );

            if (options?.onSuccess) options.onSuccess();
          } catch (error) {
            console.error(error);
          }
        }
      },
    },
    {
      label: "Exportera",
      icon: "mingcute:download-line",
      color: "primary",
      onClick: (selectedTeams) => {
        // Create CSV headers
        const headers = "Kön,Årskull,Antal tränare,Spelform\n";

        // Create CSV rows from team data
        const rows = selectedTeams
          .map((team) => {
            const formatName = team.format?.name || "Ej angiven";

            return `${team.gender},${team.year},${team.coaches?.length || 0},${formatName}`;
          })
          .join("\n");

        // Combine headers and rows
        const csv = headers + rows;

        // Create and download the file
        const blob = new Blob([csv], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");

        a.href = url;
        a.download = "teams-export.csv";
        a.click();

        // Clean up
        URL.revokeObjectURL(url);

        // Show success message
        addToast({
          title: "Export slutförd",
          description: `${selectedTeams.length} lag har exporterats`,
          timeout: 3000,
          shouldShowTimeoutProgress: true,
          icon: "mingcute:check-circle-fill",
        });
      },
    },
  ];
}
