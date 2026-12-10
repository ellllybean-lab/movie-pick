import type {Review} from "../types";
import {getAverageRating} from "../utils/movie";

export default function ReviewList (props: {reviews:Review[] }) {
    const reviews = props.reviews;
    const average = getAverageRating(reviews);

    return (
        <section className="mt-6 rounded-xl bg-slate-100 p-6">
            <h2 className="text-xl font-bold">관람객 리뷰</h2>
            <p>평균 평점:{average} /5</p>

            <div>
                <h3>{reviews[0].author}</h3>
                <p>{reviews[0].rating}</p>
                <p>{reviews[0].review}</p>
            </div>
            <div>
                <h3>{reviews[1].author}</h3>
                <p>{reviews[1].rating}</p>
                <p>{reviews[1].review}</p>
            </div>

            <div>
                <h3>{reviews[2].author}</h3>
                <p>{reviews[2].rating}</p>
                <p>{reviews[2].review}</p>
            </div>
        </section>
    );
}