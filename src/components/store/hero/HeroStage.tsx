import Image from "next/image";
import Podium from "./Podium";
import { heroAsset } from "@/lib/heroAssets";
import { CableArt, ChargerArt, EarbudsArt, MobileArt, WatchArt } from "@/components/store/home/CategoryArt";

// Each product is a PNG in /public/hero. If a file is missing, a drawn placeholder is shown instead.
const slots = [
  { file: "earbuds.png", Fallback: EarbudsArt, className: "left-[0%] bottom-[25%] z-20 h-[35%] w-[30%]", delay: "-2s", duration: "7s" },
  { file: "phone.png", Fallback: MobileArt, className: "left-[18%] bottom-[40%] z-10 h-[75%] w-[46%]", delay: "0s", duration: "6s", priority: true },
  { file: "charger.png", Fallback: ChargerArt, className: "left-[52%] bottom-[44%] z-20 h-[46%] w-[28%]", delay: "-4s", duration: "7s" },
  { file: "cable.png", Fallback: CableArt, className: "left-[52%] bottom-[24%] z-30 h-[47%] w-[26%]", delay: "-1s", duration: "8s", hideFallback: true },
  { file: "watch.png", Fallback: WatchArt, className: "right-0 bottom-[28%] z-10 h-[46%] w-[28%]", delay: "-3s", duration: "6.5s" },
];

export default function HeroStage() {
  return (
    <div className="relative">
      <div className="animate-fade-up mb-2 text-right font-script leading-none [animation-delay:250ms]">
        <p className="text-3xl text-white sm:text-5xl">Stay Connected</p>
        <span aria-hidden="true" className="ml-auto block h-[3px] w-3/4 rounded-full bg-gradient-to-r from-transparent to-brand" />
        <p className="-mt-1 pr-6 text-4xl text-brand sm:text-6xl">Always</p>
      </div>

      <div aria-hidden="true" className="animate-fade-up relative mx-auto aspect-[640/440] w-full max-w-xl [animation-delay:150ms]">
        <Podium className="absolute inset-x-0 bottom-0 w-full" />
        {slots.map(({ file, Fallback, className, delay, duration, priority, hideFallback }) => {
          const src = heroAsset(file);
          if (!src && hideFallback) return null;
          return (
            <div
              key={file}
              className={`animate-float absolute ${className}`}
              style={{ animationDelay: delay, animationDuration: duration }}
            >
              {src ? (
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 320px, 45vw"
                  priority={priority}
                  unoptimized={process.env.NODE_ENV === "development"}
                  className="object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.65)]"
                />
              ) : (
                <Fallback className="h-full w-full" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
