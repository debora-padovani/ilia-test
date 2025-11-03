export interface Resident {
  name: string;
  hair_color: string;
  eye_color: string;
  gender: string;
  species: string[];
  vehicles: string[];
  url: string;
}

export interface Species {
  name: string;
  url: string;
}

export interface Vehicle {
  name: string;
  model: string;
  url: string;
}

export interface ResidentWithDetails extends Omit<Resident, 'species' | 'vehicles'> {
  species: Species[];
  vehicles: Vehicle[];
}
