export interface IOrganization {
  id: string;
  name: string;
  logo: string;
  colors: string[];
  intoText: string;
  ownerId: string;
}

export interface IOrgProfile {
  introText: string;
  colors?: string;
  logo: string;
}
