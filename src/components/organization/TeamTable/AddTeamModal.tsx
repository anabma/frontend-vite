import { useState } from "react";
import { Button, Select, SelectItem } from "@heroui/react";
import { addToast } from "@heroui/react";

import GeneralModal, { GeneralModalRef } from "@/components/common/Modal";
import { useApi } from "@/services/useApi";
import useUserStore from "@/store/useUserStore";
import { IGameFormat } from "@/types/models/gameFormat";

export default function AddTeamModal({
  modalRef,
}: {
  modalRef: React.RefObject<GeneralModalRef>;
}) {
  const api = useApi();
  const { user } = useUserStore();
  const orgId = user?.organization?.id;

  const [formData, setFormData] = useState({
    year: "",
    gender: "",
    format: "",
  });

  const [createdTeam, setCreatedTeam] = useState<any>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  // Fetch existing teams to get used years
  const { data: teamsData, isLoading: isLoadingTeams } =
    api.teams.useByOrganization(orgId);

  // Generate year options based on existing teams and current year
  const currentYear = new Date().getFullYear();
  const usedYears = Array.from(
    new Set((teamsData?.data || []).map((team) => team.year))
  ).sort((a, b) => b - a); // Sort years in descending order

  // Fetch gender options from existing teams
  const genderOptions = Array.from(
    new Set((teamsData?.data || []).map((team) => team.gender))
  ).map((gender) => ({
    key: gender,
    label: gender,
  }));

  // Add default options if none exist
  if (genderOptions.length === 0) {
    genderOptions.push(
      { key: "Pojkar", label: "Pojkar" },
      { key: "Flickor", label: "Flickor" },
      { key: "Mix", label: "Mix" }
    );
  }

  // Fetch game formats
  const { data: gameFormatsData, isLoading: isLoadingFormats } =
    api.gameformats.useList();

  const { mutate: createTeam, isPending } = api.teams.useCreate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!orgId) {
      addToast({
        title: "Fel",
        description: "Föreningen kunde inte hittas",
        icon: "mingcute:close-circle-fill",
      });
      return;
    }

    // Get selected game format
    const selectedFormat = gameFormatsData?.data.find(
      (format) => format.id === formData.format
    );

    // Ensure year is a number
    const year = parseInt(formData.year);
    if (isNaN(year)) {
      addToast({
        title: "Fel",
        description: "Årskull måste vara ett giltigt nummer",
        icon: "mingcute:close-circle-fill",
      });
      return;
    }

    createTeam(
      {
        year,
        gender: formData.gender,
        organizationId: orgId,
        gameFormatId: selectedFormat?.id,
        coaches: [], // Empty array for initial creation
      },
      {
        onSuccess: (data) => {
          setCreatedTeam(data);
          setIsSuccess(true);
          addToast({
            title: "Lag skapat",
            description: "Laget har skapats framgångsrikt",
            icon: "mingcute:check-circle-fill",
          });
        },
        onError: (error) => {
          console.error("Team creation error:", error);
          addToast({
            title: "Fel",
            description:
              error.message || "Ett fel uppstod när laget skulle skapas",
            icon: "mingcute:close-circle-fill",
          });
        },
      }
    );
  };

  const handleAddCoaches = () => {
    // TODO: Open coach assignment modal
    console.log("Open coach assignment for team:", createdTeam);
    modalRef.current?.close();
  };

  const handleClose = () => {
    setCreatedTeam(null);
    setIsSuccess(false);
    modalRef.current?.close();
  };

  return (
    <GeneralModal
      ref={modalRef}
      title={isSuccess ? "Lag skapat" : "Skapa nytt lag"}
      aria-label={isSuccess ? "Lag skapat" : "Skapa nytt lag"}
    >
      {(data) => (
        <div className="space-y-4">
          {isSuccess ? (
            <div className="text-center">
              <p className="text-green-600 mb-4">
                Laget har skapats framgångsrikt!
              </p>
              <div className="flex gap-2 justify-center">
                <Button color="primary" onPress={handleAddCoaches}>
                  Lägg till tränare
                </Button>
                <Button color="default" variant="light" onPress={handleClose}>
                  Stäng
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="year"
                  className="block text-sm font-medium mb-1"
                >
                  Årskull
                </label>
                <Select
                  id="year"
                  selectedKeys={
                    formData.year ? new Set([formData.year]) : new Set()
                  }
                  onSelectionChange={(keys) => {
                    const selectedYear = Array.from(keys)[0] as string;
                    setFormData({
                      ...formData,
                      year: selectedYear,
                    });
                  }}
                  required
                  isLoading={isLoadingTeams}
                >
                  {usedYears.map((year) => (
                    <SelectItem key={year.toString()}>{year}</SelectItem>
                  ))}
                </Select>
              </div>

              <div>
                <label
                  htmlFor="gender"
                  className="block text-sm font-medium mb-1"
                >
                  Kön
                </label>
                <Select
                  id="gender"
                  selectedKeys={[formData.gender]}
                  onSelectionChange={(keys) =>
                    setFormData({
                      ...formData,
                      gender: Array.from(keys)[0] as string,
                    })
                  }
                  required
                  isLoading={isLoadingTeams}
                >
                  {genderOptions.map((option) => (
                    <SelectItem key={option.key}>{option.label}</SelectItem>
                  ))}
                </Select>
              </div>

              <div>
                <label
                  htmlFor="format"
                  className="block text-sm font-medium mb-1"
                >
                  Spelform
                </label>
                <Select
                  id="format"
                  selectedKeys={[formData.format]}
                  onSelectionChange={(keys) =>
                    setFormData({
                      ...formData,
                      format: Array.from(keys)[0] as string,
                    })
                  }
                  required
                  isLoading={isLoadingFormats}
                >
                  {(gameFormatsData?.data || []).map((format) => (
                    <SelectItem key={format.id}>{format.name}</SelectItem>
                  ))}
                </Select>
              </div>

              <div className="flex gap-2 pt-4">
                <Button color="primary" type="submit" isLoading={isPending}>
                  Skapa lag
                </Button>
                <Button color="default" variant="light" onPress={handleClose}>
                  Avbryt
                </Button>
              </div>
            </form>
          )}
        </div>
      )}
    </GeneralModal>
  );
}
