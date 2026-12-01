import { Fragment } from "react";

/**
 * 진행 중 작업 표시용 말줄임 애니메이션 (bounce).
 * 규칙: 진행 중(running)은 AnimatedDots, 짧은 상태 전환·로딩은 Spinner — 같은 작업에 둘을 함께 쓰지 않는다.
 */
export function AnimatedDots() {
  return (
    <span className="inline-flex items-baseline gap-[2px] ml-1" aria-hidden="true">
      <span className="inline-block animate-bounce" style={{ animationDelay: "0ms" }}>.</span>
      <span className="inline-block animate-bounce" style={{ animationDelay: "150ms" }}>.</span>
      <span className="inline-block animate-bounce" style={{ animationDelay: "300ms" }}>.</span>
    </span>
  );
}

/** 라벨 + AnimatedDots. 라벨 끝의 정적 말줄임(… / ...)은 제거해 중복을 막는다. */
export function LoadingText({ text }: { text: string }) {
  return (
    <span className="inline-flex items-baseline">
      {text.replace(/\s*(\.\.\.|…)\s*$/, "")}
      <AnimatedDots />
    </span>
  );
}

/** 서버 메시지 안의 '...' 을 AnimatedDots로 교체. 말줄임이 없으면 원문 그대로. */
export function MessageWithDots({ text }: { text: string }) {
  if (!text.includes("...") && !text.includes("…")) return <>{text}</>;
  const parts = text.split(/\.\.\.|…/);
  return (
    <span className="inline-flex items-baseline flex-wrap">
      {parts.map((part, i) => (
        <Fragment key={i}>{part}{i < parts.length - 1 && <AnimatedDots />}</Fragment>
      ))}
    </span>
  );
}
