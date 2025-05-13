import GeneralModal, { GeneralModalRef } from "@/components/common/Modal";
import { IUser } from "@/types";

export default function CoachTableModal({ user }: { user: IUser }) {
  return (
    <h2>{user.fullName}</h2>
  );
}
