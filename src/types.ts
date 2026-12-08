// Union Type 설계 3개
export type Genre = "액션" | "SF" | "슈퍼히어로" 
export type AgeRating = "전체관람" | "12세이상관람" | "청소년관람불가"
export type ShowStatus = "상영예정" | "상영중" | "상영종료"

// 객체 Type 설계 3개 
export type Movie = {
    title: string;              //  제목
    genre: Genre;               //  장르
    agerating: AgeRating;       //  연령가
    showstatus: ShowStatus;     //  상영여부
    runtime: number;            //  상영시간
    synopsis: string;           //  줄거리
    cast: CastMember[];         //  캐스팅
    review: Review[];           //  평가
    poster: string;             // 이미지
};

export type CastMember = {
    name: string;               //  본명
    role: string;               //  역할
    introduce: string;          //  소개
};

export type Review = {
    author: string;             //  평가자
    rating: number;             //  평점
    review: string;             //  평가내용
};