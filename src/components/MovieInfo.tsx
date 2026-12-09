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
    <section className="space-y-3 rounded-xl bg-slate-100 p-6">
      {/* 영화 데이터에서 포스터 꺼내 그림을 보여줌*/}
      <img
        src={movie.poster}
        alt={`${movie.title} 포스터`}
        className="w-full max-w-56 rounded-lg"
      />

      <h1 className="text-3xl font-bold">{movie.title}</h1>
      <p>
        {movie.genre} · {runtime} · {movie.showstatus}
      </p>

      <span className={`rounded-full px-3 py-1 text-sm ${badge.className}`}>
        {badge.label}
      </span>

      <p>{average === null ? "리뷰 없음" : `평균 평점 ${average} / 5`}</p>
    </section>
  );
}
