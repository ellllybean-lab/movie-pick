export default function Synopsis(props: { text: string }) {
  // App에서 보내 준 줄거리 글을 화면에 보여즈기
  return (
    <section className="mt-6 py-6 border-t border-slate-700">
      <h2 className="mb-2 text-xl font-bold">줄거리</h2>
      <p className="leading-relaxed text-slate-300">{props.text}</p>
    </section>
  );
}
