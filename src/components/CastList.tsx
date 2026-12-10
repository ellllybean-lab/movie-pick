// 출연진 컴포넌트
import type {CastMember} from "../types";

export default function CastList(props:  {cast: CastMember[]})
{
    const cast = props.cast;

    return (
        <section className="mt-6 rounded-xl bg-slate-100 p-6">
            <h2 className="text-xl font-bold">출연진</h2>

            <div>
                <h3>{cast[0].name}</h3>
                <p>{cast [0].role}</p>
                <p>{cast [0].introduce}</p>
            </div>

                <div>
                    <h3>{cast[1].name}</h3>
                    <p>{cast[1].role}</p>
                    <p>{cast[1].introduce}</p>

                </div>

                <div>
                    <h3>{cast[2].name}</h3>
                    <p>{cast[2].role}</p>
                    <p>{cast[2].introduce}</p>

                </div>

            </section>
    );
}

// section 출연진  전체를 담는 큰 상자
// return 화면에 보여줄 전체 내용
// div  배유한명을 담는 작은상자 
