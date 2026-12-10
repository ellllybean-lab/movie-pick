import type { Review } from "../types";
import { getAverageRating } from "../utils/movie";

export default function ReviewList(props: { reviews: Review[] }) {
  const reviews = props.reviews;
  const average = getAverageRating(reviews);

  return (
    <section id="review" className="mt-6 border-t border-slate-700">
      <h2 className="mt-2 text-amber-400 font-bold">관람객 리뷰</h2>
      <p className="mt-2 text-amber-400 font-bold">평균 평점 : {average} / 5</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        <div className="rounded-lg bg-slate-800 p-4 border border-slate-700 min-h-32 flex flex-col justify-center">
          <div className="flex items-center gap-3">
            <h3 className="font-bold leading-none">{reviews[0].author}</h3>
            <p className="text-amber-400 font-bold">
              {"★".repeat(Math.floor(reviews[0].rating))}
              {"☆".repeat(5 - Math.floor(reviews[0].rating))}{" "}
              {reviews[0].rating}
            </p>
          </div>
          <p className="mt-2 text-sm text-slate-300">{reviews[0].review} </p>
        </div>

        <div className="rounded-lg bg-slate-800 p-4 border border-slate-700 min-h-32 flex flex-col justify-center">
          <div className="flex items-center gap-3">
            <h3 className="font-bold">{reviews[1].author}</h3>
            <p className="text-amber-400 font-bold">
              {"★".repeat(Math.floor(reviews[1].rating))}
              {"☆".repeat(5 - Math.floor(reviews[1].rating))}{" "}
              {reviews[1].rating}
            </p>
          </div>
          <p className="mt-2 text-sm text-slate-300">{reviews[1].review}</p>
        </div>

        <div className="rounded-lg bg-slate-800 p-4 border border-slate-700 min-h-32 flex flex-col justify-center">
          <div className="flex items-center gap-3">
            <h3 className="font-bold">{reviews[2].author}</h3>
            <p className="text-amber-400 font-bold">
              {"★".repeat(Math.floor(reviews[2].rating))}
              {"☆".repeat(5 - Math.floor(reviews[2].rating))}{" "}
              {reviews[2].rating}
            </p>
          </div>
          <p className="mt-2 text-sm text-slate-300">{reviews[2].review}</p>
        </div>
      </div>
    </section>
  );
}
