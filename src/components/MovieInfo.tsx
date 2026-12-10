import type { Movie } from "../types";
import {
  formatRuntime,
  getAverageRating,
  getAgeRatingBadge,
} from "../utils/movie";

export default function MovieInfo(props: { movie: Movie }) {
  const movie = props.movie;
  const runtime = formatRuntime(movie.runtime);
  const average = getAverageRating(movie.review);
  const badge = getAgeRatingBadge(movie.agerating);

  return (
    <section
      id="movie"
      className="flex flex-col md:flex-row items-center gap-8 py-6"
    >
      {/* 영화 데이터에서 포스터 꺼내 그림을 보여줌*/}
      <img
        src={movie.poster}
        alt={`${movie.title} 포스터`}
        className="w-full max-w-56 rounded-lg"
      />
      <div className="flex flex-col items-start gap-5">
        <h1 className="text-3xl font-bold">{movie.title}</h1>
        <p>
          {movie.genre} · {runtime} · {movie.showstatus}
        </p>

        <span className={`rounded-full px-3 py-1 text-sm ${badge.className}`}>
          {badge.label}
        </span>

        <p className="text-xl font-bold text-amber-400">
          {average === null ? "리뷰 없음" : `★ ${average} / 5`}
        </p>
      </div>
    </section>
  );
}
