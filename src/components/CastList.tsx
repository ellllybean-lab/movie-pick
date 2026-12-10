// 출연진 컴포넌트
import type { CastMember } from "../types";

export default function CastList(props: { cast: CastMember[] }) {
  const cast = props.cast;

  return (
    <section id="cast" className="mt-6 py-6 border-t border-slate">
      <h2 className="text-xl font-bold">출연진</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        <div className="rounded-lg bg-slate-800 p-4 border border-slate-700">
          <h3 className="font-bold text-white">{cast[0].name}</h3>
          <p className="text-sm text-amber-400">{cast[0].role}</p>
          <p className="mt-2 text-sm test-slate-300">{cast[0].introduce}</p>
        </div>

        <div className="rounded-lg bg-slate-800 p-4 border border-slate-700">
          <h3 className="font-bold text-white">{cast[1].name}</h3>
          <p className="text-sm text-amber-400">{cast[1].role}</p>
          <p className="mt-2 text-sm text-slate-300">{cast[1].introduce}</p>
        </div>

        <div className="rounded-lg bg-slate-800 p-4 border border-slate-700">
          <h3 className="font-bold text-white">{cast[2].name}</h3>
          <p className="text-sm text-amber-400">{cast[2].role}</p>
          <p className="mt-2 text-sm text-slate-300">{cast[2].introduce}</p>
        </div>
      </div>
    </section>
  );
}

// section 출연진  전체를 담는 큰 상자
// return 화면에 보여줄 전체 내용
// div  배유한명을 담는 작은상자
