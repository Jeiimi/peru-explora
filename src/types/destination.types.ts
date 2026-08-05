export type DestinationCategory =
  | "Historia"
  | "Naturaleza"
  | "Aventura"
  | "Cultura";

export interface Destination {
  id: number;
  name: string;
  region: string;
  description: string;
  image: string;
  category: DestinationCategory;
  latitude?: number;
  longitude?: number;
}