import GeneralModal, { GeneralModalRef } from "@/components/common/Modal";
import { IFeedback } from "./models";

export interface ITrainingCard {
  title: string;
  description: string;
  tags: string[];
  link: string;
  progress: number;
}

export interface DescriptionEditorProps {
  initialValue?: string;
  onChange: (value: string) => void;
}

export interface ImageUploadProps {
  selectedImage: File | null;
  setSelectedImage: (file: File | null) => void;
  currentLogo?: string | null;
}

export interface FeedbackFormData {
  category: "BUG" | "SUGGESTION" | "OTHER";
  message: string;
  rating: number;
  email?: string;
}

export interface FeedbackFormProps {
  modalRef: React.RefObject<GeneralModalRef>;
  submitted: boolean;
  setSubmitted: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface RatingProps {
  value: number;
  onChange: (value: number) => void;
}

export interface superadminCardProps {
  title: string;
  number: number;
  footerText?: string;
  unit?: string;
}

export interface InboxProps {
    feedback: IFeedback[];
    onOpen: (msg: IFeedback) => void;
    selected: IFeedback | null
  }

export interface OpenMessageProps {
  feedback: IFeedback;
}