import { cn } from "@/lib/utils";

export default function LogoSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 166.5 113.18"
      className={cn([className])}
    >
      <g id="Layer_1-2" data-name="Layer 1">
        <g>
          <path
            className="cls-1"
            d="m0,30.74h43.88l31.41,55.23,9.34-16.9h15.31l-25.47,44.11L31.07,37.96,0,30.74Z"
          />
          <path
            className="cls-1"
            d="m166.5,82.43h-43.88l-31.41-55.23-9.34,16.9h-15.31L92.02,0l43.41,75.22,31.07,7.21Z"
          />
          <path
            className="cls-1"
            d="m81.63,62.23c3.19,0,5.79-2.6,5.79-5.79s-2.6-5.79-5.79-5.79-5.79,2.6-5.79,5.79,2.6,5.79,5.79,5.79Z"
          />
        </g>
      </g>
    </svg>
  );
}
