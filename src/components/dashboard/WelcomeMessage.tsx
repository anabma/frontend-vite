import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Button, Textarea } from "@heroui/react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import breaks from "remark-breaks";
import { FaPen } from "react-icons/fa";

import useUserStore from "@/store/useUserStore";
import { useApi } from "@/services/useApi";
import Section from "@/components/layout/Section";
import { IOrganization } from "@/types";
import Logo from "@/assets/logo_01.svg";

export default function WelcomeMessage() {
  const { user } = useUserStore();
  const api = useApi();
  const orgId = user?.organization?.id;
  const [logoError, setLogoError] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [newIntroText, setNewIntroText] = useState("");
  const queryClient = useQueryClient();

  const {
    data: orgResponse,
    isLoading,
    isError,
    error,
  } = api.organizations.useById(orgId);

  const handleSave = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/orgprofiles/${orgId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            introText: newIntroText,
            logo: org.profile.logo,
            colors: org.profile.colors,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Something went wrong while updating");
      }

      await queryClient.invalidateQueries({
        queryKey: ["organizations", orgId],
      });

      setIsEditing(false);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  if (!orgId) {
    return (
      <Section>
        <h1>Välkommen</h1>
        <p>Du är inte kopplad till någon organisation.</p>
      </Section>
    );
  }

  if (isLoading) return <Section>Laddar...</Section>;
  if (isError) return <Section>Fel: {error.message}</Section>;

  const org = orgResponse?.data || ({} as IOrganization);
  const introText = org.profile.introText || "Välkommen till vår förening!";

  const logoSrc =
    logoError || !org.profile?.logo
      ? Logo
      : `${import.meta.env.VITE_BACKEND_URL}/${org.profile.logo}`;

  return (
    <Section maxWidth="5xl">
      <div className="flex gap-10 flex-col sm:flex-row items-center">
        <img
          alt="deras logga"
          src={logoSrc}
          className="max-w-[180px] w-[20vw] min-w-[100px"
          onError={() => setLogoError(true)}
        />
        <div className="flex-1">
          <h1 className="text-4xl text-left">{org.name}</h1>

          <div className="flex justify-between">
            {isEditing ? (
              <div className="flex flex-col w-full gap-2">
                <Textarea
                  value={newIntroText}
                  onChange={(e) => setNewIntroText(e.target.value)}
                />
                <div className="flex justify-end gap-2">
                  <Button color="success" onPress={handleSave}>
                    Spara
                  </Button>
                  <Button
                    className="border-medium border-primary bg-white"
                    onPress={() => setIsEditing(false)}
                  >
                    Avbryt
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex gap-2">
                <div className="welcome-message flex flex-col gap-3">
                  <Markdown remarkPlugins={[remarkGfm, breaks]}>
                    {introText}
                  </Markdown>
                </div>
                {user.role === "ADMIN" && (
                  <Button
                    isIconOnly
                    className="rounded-full bg-slate-100"
                    onPress={() => {
                      setNewIntroText(introText);
                      setIsEditing(true);
                    }}
                  >
                    <FaPen className="text-primary" />
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}
