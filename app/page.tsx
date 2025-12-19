"use client";
import Image from "next/image";
import Link from "next/link";
import { StripedPattern } from "@/components/magicui/striped-pattern";
import { Search, Settings, HomeIcon, Github, Info } from "lucide-react";
import { LineShadowText } from "@/components/ui/line-shadow-text";
import { Dock, DockIcon } from "@/components/ui/dock";
import { useTheme } from "next-themes";
import { Highlighter } from "@/components/ui/highlighter";
import {PixelImage} from "@/components/ui/pixel-image";

export default function Home() {
  const theme = useTheme();
  const shadowColor = theme.resolvedTheme === "dark" ? "white" : "black";
  return (
    <div className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden rounded-lg border">
      <StripedPattern className="stroke-[0.3] [stroke-dasharray:8,4] z-0" />
      <h1 className="text-5xl leading-none font-semibold tracking-tighter text-balance sm:text-6xl md:text-7xl lg:text-8xl">
        My Name is {" "}
        <LineShadowText className="italic" shadowColor={shadowColor}>
          Swapnendu
        </LineShadowText>
      </h1>
      <p className="mt-6 max-w-xl text-center text-lg md:text-xl lg:text-2xl text-gray-700 dark:text-gray-300">
        I{" "}
        <Highlighter action="underline" color="#FF9800">
          love building
        </Highlighter>{" "}
        new softwares{" "}
        <Highlighter action="highlight" color="#87CEFA">
          that solve problems
        </Highlighter>{" "}
        using code.
      </p>
      <PixelImage src="/public/image" grid="8x8" />
      <div className="relative ">
        <Dock iconMagnification={60} iconDistance={100}>
          <DockIcon className="bg-black/10 dark:bg-white/10">
            <HomeIcon className="size-full" />
          </DockIcon>
          <Link href="/about"><DockIcon className="bg-black/10 dark:bg-white/10">
            <Info className="size-full" />
          </DockIcon></Link>
          <DockIcon className="bg-black/10 dark:bg-white/10" onClick={()=> alert("Button Clicked")}>
            <Github className="size-full" />
          </DockIcon>
        </Dock>
      </div>
    </div>

  );
}
