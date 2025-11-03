
interface FilmItemProps {
  url: string
}

type NextRequestOptions = RequestInit & {
  next: {
    tags: string[];
    revalidate: number;
  };
}

async function getFilmFromUrl(url: string) {
  const options: NextRequestOptions = {
    next: {
      tags: ['film', url],
      revalidate: 3600
    },
    cache: 'force-cache'
  };

  const response = await fetch(url, options);

  const data = await response.json();
  return data.title;
}

export async function FilmItem({ url }: FilmItemProps) {
  const filmName = await getFilmFromUrl(url);

  return (
    <p>{filmName}</p>
  );
}
