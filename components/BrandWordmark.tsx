import type { CSSProperties } from "react";

type BrandWordmarkProps = {
  className?: string;
  style?: CSSProperties;
};

/** His signature logotype in Ephesis (`--font-wordmark`). Text: Dr Tochukwu MacFoy. Never restyle it. */
export default function BrandWordmark({ className = "", style }: BrandWordmarkProps) {
  return (
    <span
      className={`font-wordmark leading-none tracking-[0.01em] text-white [font-feature-settings:'liga'_1,'calt'_1] ${className}`}
      style={style}
    >
      Dr Tochukwu MacFoy
    </span>
  );
}
