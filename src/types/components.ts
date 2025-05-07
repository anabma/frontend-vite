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
}
