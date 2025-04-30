export interface ITrainingCard {
  title: string;
  description: string;
  tags: string[];
  link: string;
  progress: number;
}

export interface DescriptionEditorProps {
  initialValue?: string;
  onSave: (value: string) => void;
}
