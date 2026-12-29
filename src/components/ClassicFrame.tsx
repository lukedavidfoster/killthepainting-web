import type { ReactNode } from "react";
export function ClassicFrame({ children }: { children: ReactNode }) {
  return (
    <div className="@container mx-auto w-full max-w-[24rem] bg-white">
      <div className="px-[2.565%] pt-[2.169%]">
        <div className="relative">
          {children}
          <p className="pointer-events-none absolute inset-x-0 bottom-[0.8cqw] text-center font-[Arial,sans-serif] text-[4cqw] leading-none font-bold text-white">
            starring Michael Pezzuto
          </p>
        </div>
      </div>
      <p className="flex h-[4.56cqw] items-start justify-center text-center font-[Arial,sans-serif] text-[4cqw] leading-[1.1] font-bold text-black">
        a film by Luke David Foster
      </p>
    </div>
  );
}
