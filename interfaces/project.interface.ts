export interface ProjectType {
  id: number;
  title: string;
  description: string;
  datetime: Date;
  tags: string[];
  imgSrc: string[];
  type: string;
  projectLink: string;
  globalLink?: string;
  addInfo?: string;
  isUsed?: boolean;
}
