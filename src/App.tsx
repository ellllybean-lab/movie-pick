import Synopsis from "./components/Synopsis";
import MovieInfo from "./components/MovieInfo";
import { movies } from "./data/movies";

export default function App() {
  // 아이언맨 꺼내기
  const mainMovie = movies[0];

  return (
    <main className="mx-auto max-w-4xl p-6">
      <MovieInfo movie={mainMovie} />
      <Synopsis text={mainMovie.synopsis} />
    </main>
  );
}
