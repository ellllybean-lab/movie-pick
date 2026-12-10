export default function Header() {
  // 다른 팡일 꿀어다 스기
  return (
    //화면에 보여주기
    <header className="bg-slate-950 px-7 py-4 flex justify-between items-center mb-6">
      <h1 className="text-xl font-bold tracking-widest text-amber-400">
        MOVIE PICK
      </h1>
      <nav className="flex gap-4 text-sm text-slate-300">
        <a href="#movie">소개</a>
        <a href="#cast">출연진</a>
        <a href="#review">리뷰</a>
      </nav>
    </header>
  );
}
