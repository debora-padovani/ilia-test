import PlanetList from "@/components/PlanetListPage/PlanetList";
import { fetchPlanets } from "@/utils/api/planets";
import { fetchFilmsByUrls } from "@/utils/api/films";
import { LoadingIndicator } from '@/components/PlanetListPage/StatusMessages';
import { Suspense } from "react";

export const metadata = {
  title: 'Home - Planets Explorer',
  description: 'Explore planets across the galaxy'
};


async function getPlanetsData() {
  const firstPageData = await fetchPlanets({ page: 1 });
  const totalPages = Math.ceil(firstPageData.count / 10);
  
  const allPagesPromises = Array.from({ length: totalPages }, (_, i) => 
    fetchPlanets({ page: i + 1 })
  );
  const allPagesData = await Promise.all(allPagesPromises);
  
  const allPlanets = allPagesData
    .flatMap(page => page.results)
    .sort((a, b) => a.name.localeCompare(b.name));
  
  const firstPagePlanets = allPlanets.slice(0, 10);
  const planetsWithFilms = await Promise.all(
    firstPagePlanets.map(async (planet) => {
      const films = await fetchFilmsByUrls(planet.films);
      return { ...planet, films };
    })
  );

  return {
    initialPlanets: planetsWithFilms,
    allPlanets,
    totalCount: firstPageData.count,
  };
}

export default async function Home() {
  const { initialPlanets, allPlanets, totalCount } = await getPlanetsData();

  return (
    <Suspense fallback={<LoadingIndicator />}>
      <PlanetList 
        initialPlanets={initialPlanets}
        allPlanets={allPlanets}
        totalCount={totalCount}
      />
    </Suspense>
  );
}