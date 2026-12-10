import Synopsis from "./components/Synopsis";
import MovieInfo from "./components/MovieInfo";
import { movies } from "./data/movies";
import Header from "./components/Header";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import RecommendedMovies from "./components/RecommendedMovies";

export default function App() {
  // 아이언맨 꺼내기
  const mainMovie = movies[0];
  const recommendedMovies = movies.slice(1);

  // 가져온 컴포넌트 화면에 표시하기

  return (
    <main className="mx-auto max-w-6xl p-4 md:p-8">
      <Header />
      <MovieInfo movie={mainMovie} />
      <Synopsis text={mainMovie.synopsis} />
      <CastList cast={mainMovie.cast} />
      <ReviewList reviews={mainMovie.review} />
      <RecommendedMovies movies={recommendedMovies} />
    </main>
  );
}
