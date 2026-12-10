import {movie} from "../types";
import { formatRuntime } from "../utils/movie";

export default function RecommendedMovies(props:{movies:movie[]}){
    const movies = props.movies;

    return(
        <section className="mt-6 rounded-xl bg-slate-100 p-6">
            <h2 className="text-xl fonr-bold">추천 영화</h2>

            <div>
                <img src={movies[0].poster} />
                <h3>{movies[0].title}</h3>
                <p>{movies[0].genre}</p>
                <p>{formatRuntime(movies[0].runtime)}</p>
            </div>
        </section>
    )
}