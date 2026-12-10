import type { Movie } from "../types"; //  양식 타입 Movie 에서 가져오기
import ironManPoster from "../images/ironman.png"; /// 사진불러오기
import ironMan2Poster from "../images/ironman2.png"
import avangersPoster from "../images/ironman2.png"
import antmanPoster from "../images/ironman2.png"


export const movies: Movie[] = [
  {
    title: "아이언맨", //  제목
    genre: "액션", //  장르
    agerating: "12세이상관람", //  연령가
    showstatus: "상영종료", //  상영여부
    runtime: 126, //  상영시간
    synopsis:
      "무기 회사의 CEO이자 천재 발명가인 토니 스타크는 아프가니스탄에서 신무기를 시연한 뒤 돌아가던 중 습격을 받아 납치된다. 동굴에 갇힌 그는 함께 붙잡힌 인센의 도움으로 장갑 슈트를 만들어 탈출한다. 미국으로 돌아온 토니는 자신의 회사가 만든 무기가 사람들을 위협하고 있다는 사실을 깨닫고 무기 생산을 중단하겠다고 선언한다. 토니가 슈트를 개량해 사람들을 구하기 시작하자, 회사 내부에서도 그를 위협하는 움직임이 일어난다", //  줄거리
    cast: [
      {
        name: "로버트 다우니 주니어",
        role: "토니 스타크 / 아이언맨",
        introduce: "스타크 인더스트리의 CEO 이자 슈트를 직접 개발한 발명가",
      },
      {
        name: "기네스 펠트로",
        role: "페퍼 포츠",
        introduce: "토니가 신뢰하는 비서이자 조력자",
      },
      {
        name: "테렌스 하워드",
        role: "제임스 로즈",
        introduce: "스타크 인더스트리의 경영진이자 토니 아버지의 오랜 동료",
      },
    ],

    review: [
      {
        author: "김태희",
        rating: 5.0,
        review:
          "토니가 첫 비행 테스트에서 균형을 잃고 넘어지는 장면이 기억에 남았어요. 시행착오를 거쳐 슈트가 완성되는 과정이 재미있었어요",
      },
      {
        author: "카리나",
        rating: 4.5,
        review:
          "로다주의 능청스러운 연기가 토니와 잘 어울렸고 농담을 던지던 토니가 자신이 만든 무기의 피해를 마주하는 순간에는 표정부터 달라지는게 인상 깊었어요",
      },
      {
        author: "장원영",
        rating: 4.0,
        review:
          "마지막 전투는 조금 짧게 느껴졌지만, 동굴에서 제한된 부품으로 첫 슈트를 만드는 장면은 긴장감이 좋았습니다.",
      },
    ],
    poster: ironManPoster,
  },
  {
    title: "아이언맨2",
    genre: "액션",
    agerating: "12세이상관람",
    showstatus: "상영종료",
    runtime: 124,
    poster: ironMan2Poster,
    synopsis:
      "정체를 공개한 토니 스타크는 슈트의 기술을 넘기라는 압박을 받는다. 그사이 스타크 가문에 원한을 품은 이반 반코가 습격을 한다.",
    cast: [],
    review: [],
  },
  {
    title: "어벤져스",
    genre: "SF",
    agerating: "12세이상관람",
    showstatus: "상영종료",
    runtime: 143,
    poster: avangersPoster,
    synopsis:
      "쉴드의 닉퓨티는 아이언맨과 캡틴아메리카 등 슈퍼히어로를 모아 각자의 능력을 살려 함께 싸운다",
    cast: [],
    review: [],
  },
  {
    title: "앤트맨",
    genre: "슈퍼히어로",
    agerating: "12세이상관람",
    showstatus: "상영종료",
    runtime: 117,
    poster: antmanPoster,
    synopsis:
      "출소한 스콧 랭은 과착자 행크 핌에게 몸을 작게 줄일 수 있는 슈트를 건내 받는다. 스콧은 호프의 도움으로 슈트 사용 법을 익히고, 대런 크로스의 연구 시설에 잠입할 계획을 세운다. ",
    cast: [],
    review: [],
  },
];
