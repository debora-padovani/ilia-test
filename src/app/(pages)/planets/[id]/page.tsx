import { notFound } from 'next/navigation';
import PlanetDetails from '@/components/PlanetDetailsPage/PlanetDetails';
import { Planet, PlanetWithResidents } from '@/types/planets';
import { fetchResidentsWithDetails } from '@/utils/api/residents';
import { API_CONFIG } from '@/utils/constants';
import { Suspense } from 'react';
import { LoadingIndicator } from '@/components/PlanetListPage/StatusMessages';

interface PlanetPageProps {
  params: Promise<{ id: string }>;
}

async function getPlanetById(id: string): Promise<Planet | null> {
  try {
    const url = `${API_CONFIG.BASE_URL}/planets/${id}`;
    const response = await fetch(url, {
      next: {
        tags: ['planet-details', id],
        revalidate: API_CONFIG.DEFAULT_REVALIDATE,
      },
      cache: API_CONFIG.DEFAULT_CACHE,
    });
    
    if (!response.ok) return null;
    
    return await response.json();
  } catch (error) {
    console.error(`Error fetching planet ${id}:`, error);
    return null;
  }
}

export default async function PlanetPage({ params }: PlanetPageProps) {
  const { id } = await params;
  const planet = await getPlanetById(id);

  if (!planet) {
    notFound();
  }

  const residents = await fetchResidentsWithDetails(planet.residents, {
    revalidate: API_CONFIG.DEFAULT_REVALIDATE,
    cache: API_CONFIG.DEFAULT_CACHE,
  });

  const planetWithResidents: PlanetWithResidents = {
    ...planet,
    residents,
  };

  return (
    <Suspense fallback={<LoadingIndicator />}>
      <PlanetDetails planet={planetWithResidents} />
    </Suspense>
  );
}