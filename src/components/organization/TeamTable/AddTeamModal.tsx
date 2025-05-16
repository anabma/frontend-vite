import { useState } from "react";
import {
  Button,
  Select,
  SelectItem,
  Autocomplete,
  AutocompleteItem,
} from "@heroui/react";
import { addToast } from "@heroui/react";

import GeneralModal, { GeneralModalRef } from "@/components/common/Modal";
import { useApi } from "@/services/useApi";
import useUserStore from "@/store/useUserStore";
import { IGameFormat } from "@/types/models/gameFormat";
import { ApiError } from "@/services/api/client";
import logo from "@/assets/logo_02.svg";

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
  });

  const [isSuccess, setIsSuccess] = useState(false);

  // Fetch existing teams to get used years
  const { data: teamsData, isLoading: isLoadingTeams } =
    api.teams.useByOrganization(orgId);

  // Generate year options based on current year
  const currentYear = new Date().getFullYear();
  const yearOptions = Array.from({ length: 20 }, (_, i) => currentYear - i);

  // Fetch gender options from existing teams
  const genderOptions = [
    { key: "Pojkar", label: "Pojkar" },
    { key: "Flickor", label: "Flickor" },
  ];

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

    // Create team data object
    const teamData = {
      year,
      gender: formData.gender,
      organizationId: orgId,
      coaches: [], // Empty array since we don't assign coaches here
    };

    console.log("Creating team with data:", teamData);

    createTeam(teamData, {
      onSuccess: () => {
        setIsSuccess(true);
        addToast({
          title: "Lag skapat",
          description: "Laget har skapats framgångsrikt",
          icon: "mingcute:check-circle-fill",
        });
        // Close modal after a short delay
        setTimeout(() => {
          handleClose();
        }, 1500);
      },
      onError: (error: Error) => {
        console.error("Team creation error:", error);
        if (error instanceof ApiError) {
          console.error("Error details:", {
            status: error.status,
            data: error.data,
            message: error.message,
          });
          addToast({
            title: "Fel",
            description:
              error.data?.error ===
              "No game format found for the given birth year"
                ? "Inget spelformat hittades för den angivna årskullen"
                : error.data?.error ||
                  error.message ||
                  "Ett fel uppstod när laget skulle skapas",
            icon: "mingcute:close-circle-fill",
          });
        } else {
          addToast({
            title: "Fel",
            description: "Ett fel uppstod när laget skulle skapas",
            icon: "mingcute:close-circle-fill",
          });
        }
      },
    });
  };

  const handleClose = () => {
    setIsSuccess(false);
    modalRef.current?.close();
  };

  return (
    <GeneralModal
      ref={modalRef}
      title={(data: unknown) =>
        isSuccess ? (
          "Lag skapat"
        ) : (
          <div className="flex items-center gap-2">
            <img src={logo} alt="Logo" className="w-8 h-8" />
            <span>Skapa nytt lag</span>
          </div>
        )
      }
      aria-label={isSuccess ? "Lag skapat" : "Skapa nytt lag"}
    >
      {(data) => (
        <div className="space-y-4">
          {isSuccess ? (
            <div className="text-center">
              <p className="text-green-600 mb-4">
                Laget har skapats framgångsrikt!
              </p>
              <Button color="default" variant="light" onPress={handleClose}>
                Stäng
              </Button>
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
                <Autocomplete
                  id="year"
                  value={formData.year}
                  defaultSelectedKey={formData.year}
                  onSelectionChange={(key) => {
                    setFormData({
                      ...formData,
                      year: key?.toString() || "",
                    });
                  }}
                  required
                  placeholder="Välj årskull"
                >
                  {yearOptions.map((year) => (
                    <AutocompleteItem key={year.toString()}>
                      {year}
                    </AutocompleteItem>
                  ))}
                </Autocomplete>
              </div>

              <div>
                <label
                  htmlFor="gender"
                  className="block text-sm font-medium mb-1"
                >
                  Kön
                </label>
                <Autocomplete
                  id="gender"
                  value={formData.gender}
                  defaultSelectedKey={formData.gender}
                  onSelectionChange={(key) => {
                    setFormData({
                      ...formData,
                      gender: key?.toString() || "",
                    });
                  }}
                  required
                  placeholder="Välj kön"
                >
                  {genderOptions.map((option) => (
                    <AutocompleteItem key={option.key}>
                      {option.label}
                    </AutocompleteItem>
                  ))}
                </Autocomplete>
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
