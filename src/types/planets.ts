import { ResidentWithDetails } from './resident';

export interface Planet {
  name: string;
  rotation_period: string;
  orbital_period: string;
  diameter: string;
  climate: string;
  gravity: string;
  terrain: string;
  surface_water: string;
  population: string;
  residents: string[];
  films: string[];
  url: string;
}

export type PlanetListItem = Pick<Planet, "name" | "terrain" | "diameter" | "climate" | "films" | "url">;

export interface PlanetWithFilms extends Omit<PlanetListItem, 'films'> {
  films: Array<{ title: string; url: string }>;
}

export interface PlanetWithResidents extends Omit<Planet, 'residents'> {
  residents: ResidentWithDetails[];
}
