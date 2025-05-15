import WelcomeMessage from "@/components/dashboard/WelcomeMessage";
import useUserStore from "@/store/useUserStore";
import { useApi } from "@/services/useApi";
import Section from "@/components/layout/Section";
import TrainersCard from "@/components/UnusedOrOld/CoachesInterface/TrainersCard";
import AvailableSeats from "@/components/organization/AvailableSeats";
import { IOrganization } from "@/types";

export default function AdminDashboard() {
  const { user } = useUserStore();
  const api = useApi();

  const orgId = user?.organizationId;

  // Get organization data
  const {
    data: organizationData,
    isLoading,
    error,
  } = api.organizations.useById(orgId);

  // Get organization seats
  const { data: seatsData, isLoading: isLoadingSeats } =
    api.seats.useOrganizationSeats(orgId);

  const organization = organizationData?.data;
  const seats = seatsData?.data || [];

  // Create a merged organization object with seats
  const organizationWithSeats = organization
    ? {
        ...organization,
        seats: seats || organization.seats || [],
      }
    : null;

  return (
    <>
      <WelcomeMessage />
      <div className="bg-amber-50">
        <Section>
          <div className="flex flex-col md:flex-row gap-5  p-5 items-center">
            <AvailableSeats
              organization={organizationWithSeats as IOrganization}
            />
            <TrainersCard invitedAmount={100} registeredAmount={2} />
          </div>
        </Section>
      </div>
    </>
  );
}
