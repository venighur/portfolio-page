export interface IAbout {
  avatar: string;
  text: string;
}

export interface IImage {
  name: string;
  img: string;
  description: string;
}

export interface IData {
  about: IAbout;
  portfolio: IImage[];
}