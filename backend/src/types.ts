export type Mode = "win" | "elimination";

export type Item = {
  id: string;
  name: string;
  points: number;
  eliminated: boolean;
};

export type Session = {
  id: string;
  ownerKey: string;
  mode: Mode;
  items: Item[];
};