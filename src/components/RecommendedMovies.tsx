import type { Movie } from "../types";
import { formatRuntime } from "../utils/movie";

export default function RecommendedMovies(props: { movies: Movie[] }) {
  const movies = props.movies;

  return (
    <section className="mt-6 py-6 border-t border-slate-700">
      <h2 className="text-xl font-bold">함께 보면 좋은 영화</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        <div className="rounded-lg bg-slate-800 p-4 border border-slate-700">
          <img
            src={movies[0].poster}
            alt={movies[0].title}
            className="w-full aspect-video object-cover rounded-lg"
          />
          <h3 className="mt-3 text-lg font-bold">{movies[0].title}</h3>
          <p className="text-sm text-slate-300">{movies[0].genre}</p>
          <p className="text-sm">{formatRuntime(movies[0].runtime)}</p>
          <p className="mt-3 text-sm text-slate-300 leading-relaxed">
            {movies[0].synopsis}
          </p>
        </div>

        <div className="rounded-lg bg-slate-800 p-4 border border-slate-700">
          <img
            src={movies[1].poster}
            alt={movies[1].title}
            className="w-full aspect-video object-cover rounded-lg"
          />
          <h3 className="mt-3 text-lg font-bold">{movies[1].title}</h3>
          <p className="text-sm text-slate-300">{movies[1].genre}</p>
          <p className="text-sm">{formatRuntime(movies[1].runtime)}</p>
          <p className="mt-3 text-sm text-slate-300 leading-relaxed">
            {movies[1].synopsis}
          </p>
        </div>

        <div className="rounded-lg bg-slate-800 p-4 border border-slate-700">
          <img
            src={movies[2].poster}
            alt={movies[2].title}
            className="w-full aspect-video object-cover rounded-lg"
          />
          <h3 className="mt-3 text-lg font-bold">{movies[2].title}</h3>
          <p className="text-sm text-slate-300">{movies[2].genre}</p>
          <p className="text-sm">{formatRuntime(movies[2].runtime)}</p>
          <p className="mt-3 text-sm text-slate-300 leading-relaxed">
            {movies[2].synopsis}
          </p>
        </div>
      </div>
    </section>
  );
}
