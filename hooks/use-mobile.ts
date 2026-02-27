// [바퀴 재발명 아님] usehooks-ts의 useMediaQuery를 그대로 활용하는 얇은 래퍼
// 목적: Tailwind의 md 브레이크포인트(768px) 값을 단일 출처로 고정
//       여러 컴포넌트에서 동일한 쿼리 문자열을 반복 작성하지 않기 위함
//
// 주의: useLocalStorage, useDebounce 등 다른 훅은
//       컴포넌트에서 usehooks-ts를 직접 import하여 사용
//       이 파일 외에 커스텀 훅 구현 파일을 만들지 않는다
import { useMediaQuery } from "usehooks-ts"

// 767px 이하를 모바일로 정의 — Tailwind md 브레이크포인트(768px)와 일치
export const useIsMobile = () => useMediaQuery("(max-width: 767px)")
