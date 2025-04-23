interface IBox {
  title: string;
  description?: string;
}

interface IUser {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  organizationId: string;
  role: string;
}

interface IOrgProfile {
  introText: string;
  colors?: string;
  logo: string;
}

interface ITrainingCard {
  title: string;
  description: string;
  tags: string[];
  link: string;
  progress: number;
}

interface IFormInput {
  name: string;
  email: string;
  förening: string;
  phone: number;
  message: string;
}

interface ITeam {
  id: string;
  year: number;
  gender: string;
  organizationID: string;
}

interface TeamItemProps {
  team: ITeam;
}

interface Props {
  teams: ITeam[];
}
