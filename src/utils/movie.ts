// STEP 4. 유틸리티 함수 구현
// import type { Review } from "../types";
import type { AgeRating, Review } from "../types";

// 읽기 쉬운 형태로 변환하기 : 상영시간
// export : 다른파일에서도 쓸수 있게 하기
export function formatRuntime(runtime: number): string {
  // 벋
  const hours = Math.floor(runtime / 60); // 60분짜리가 몇개 있는지
  const mins = runtime % 60;
  if (hours === 0) {
    return `${runtime}분`;
  }
  if (mins === 0) {
    return `${hours}시간`;
  }
  return `${hours}시간 ${mins}분`;
}
// console.log(formatRuntime(126)); //잘돌아가는지 체크

// 평균평점 계산 : 리뷰 데이터 기반으로 평균 평점 계산
export function getAverageRating(reviews: Review[]): number | null {
  //몇개인지 length
  if (reviews.length === 0) {
    return null; // 리뷰가 없음 편균도 없음
  }
  let total = 0; // 0부터 시작하기
  for (const review of reviews) {
    total = total + review.rating; // 하나씩 꺼내기
  }
  return total / reviews.length; // 모든 점수를 리뷰 평균으로 돌려주기
}

// 등급 배지 처리 : 관람 등급에 맞는 배지 표시처리
export function getAgeRatingBadge(ageRating: AgeRating): {
  label: string; // 화면에 보여줄 글자
  className: string;
} {
  // 전체관람 초록이
  if (ageRating === "전체관람") {
    return {
      label: "전체관람",
      className: "bg-green-100 text-green-800",
    };
  }

  // 12세 이상은 노랭이
  if (ageRating === "12세이상관람") {
    return {
      label: "12세 이상",
      className: "bg-yellow-100 text-yellow-800",
    };
  }

  // 다른건 청소년관람불가
  return {
    label: "청소년 관람불가",
    className: "bg-red-100 text-red-800",
  };
}
