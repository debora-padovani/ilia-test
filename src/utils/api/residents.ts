import { Resident, Species, Vehicle, ResidentWithDetails } from '@/types/resident';

export async function fetchResidentByUrl(
  url: string,
  options: { revalidate?: number; cache?: RequestCache } = {}
): Promise<Resident | null> {
  try {
    const response = await fetch(url, {
      next: { revalidate: options.revalidate ?? 3600 },
      cache: options.cache ?? 'force-cache',
    });

    if (!response.ok) return null;

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching resident:', error);
    return null;
  }
}

export async function fetchResidentsByUrls(
  urls: string[],
  options: { revalidate?: number; cache?: RequestCache } = {}
): Promise<Resident[]> {
  if (!urls.length) return [];

  try {
    const residents = await Promise.all(
      urls.map((url) => fetchResidentByUrl(url, options))
    );

    return residents.filter((resident): resident is Resident => resident !== null);
  } catch (error) {
    console.error('Error fetching residents:', error);
    return [];
  }
}

export async function fetchSpeciesByUrl(
  url: string,
  options: { revalidate?: number; cache?: RequestCache } = {}
): Promise<Species | null> {
  try {
    const response = await fetch(url, {
      next: { revalidate: options.revalidate ?? 3600 },
      cache: options.cache ?? 'force-cache',
    });

    if (!response.ok) return null;

    const data = await response.json();
    return { name: data.name, url: data.url };
  } catch (error) {
    console.error('Error fetching species:', error);
    return null;
  }
}

export async function fetchSpeciesByUrls(
  urls: string[],
  options: { revalidate?: number; cache?: RequestCache } = {}
): Promise<Species[]> {
  if (!urls.length) return [];

  try {
    const species = await Promise.all(
      urls.map((url) => fetchSpeciesByUrl(url, options))
    );

    return species.filter((s): s is Species => s !== null);
  } catch (error) {
    console.error('Error fetching species:', error);
    return [];
  }
}

export async function fetchVehicleByUrl(
  url: string,
  options: { revalidate?: number; cache?: RequestCache } = {}
): Promise<Vehicle | null> {
  try {
    const response = await fetch(url, {
      next: { revalidate: options.revalidate ?? 3600 },
      cache: options.cache ?? 'force-cache',
    });

    if (!response.ok) return null;

    const data = await response.json();
    return { name: data.name, model: data.model, url: data.url };
  } catch (error) {
    console.error('Error fetching vehicle:', error);
    return null;
  }
}

export async function fetchVehiclesByUrls(
  urls: string[],
  options: { revalidate?: number; cache?: RequestCache } = {}
): Promise<Vehicle[]> {
  if (!urls.length) return [];

  try {
    const vehicles = await Promise.all(
      urls.map((url) => fetchVehicleByUrl(url, options))
    );

    return vehicles.filter((v): v is Vehicle => v !== null);
  } catch (error) {
    console.error('Error fetching vehicles:', error);
    return [];
  }
}

export async function resolveResidentDetails(
  resident: Resident,
  options: { revalidate?: number; cache?: RequestCache } = {}
): Promise<ResidentWithDetails> {
  const [species, vehicles] = await Promise.all([
    fetchSpeciesByUrls(resident.species, options),
    fetchVehiclesByUrls(resident.vehicles, options),
  ]);

  return {
    ...resident,
    species,
    vehicles,
  };
}

export async function fetchResidentsWithDetails(
  residentUrls: string[],
  options: { revalidate?: number; cache?: RequestCache } = {}
): Promise<ResidentWithDetails[]> {
  if (!residentUrls.length) return [];

  try {
    const residents = await fetchResidentsByUrls(residentUrls, options);

    const residentsWithDetails = await Promise.all(
      residents.map((resident) => resolveResidentDetails(resident, options))
    );

    return residentsWithDetails;
  } catch (error) {
    console.error('Error fetching residents with details:', error);
    return [];
  }
}
