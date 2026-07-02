"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, MouseEvent } from "react";
import { FrameConfig, flagEmoji } from "@/data/product";

export default function FramePreview({ config }: { config: FrameConfig }) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 150,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 150,
    damping: 20,
  });
  const glareX = useTransform(mouseX, [-0.5, 0.5], ["20%", "80%"]);
  const glareY = useTransform(mouseY, [-0.5, 0.5], ["20%", "80%"]);

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }
  function onLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  const isDuo = config.type === "duo";

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="w-full flex items-center justify-center py-8"
      style={{ perspective: "1400px" }}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        whileHover={{ scale: 1.04 }}
        transition={{ scale: { type: "spring", stiffness: 200, damping: 25 } }}
        className="relative"
      >
        {/* Outer frame (brushed metal) */}
        <div
          className="relative rounded-[20px] p-[14px] shadow-2xl"
          style={{
            width: "min(78vw, 380px)",
            aspectRatio: "3/4",
            background:
              "linear-gradient(135deg,#2a2a30 0%,#16161a 30%,#0e0e11 60%,#26262c 100%)",
            boxShadow:
              "0 40px 80px -20px rgba(0,0,0,0.8), inset 0 1px 2px rgba(255,255,255,0.15)",
          }}
        >
          {/* gold inner bevel */}
          <div
            className="relative w-full h-full rounded-[10px] overflow-hidden"
            style={{
              background: "linear-gradient(135deg,#e2c987,#8f6f2c)",
              padding: "3px",
            }}
          >
            {/* mat board */}
            <div
              className="relative w-full h-full rounded-[8px] overflow-hidden flex flex-col"
              style={{
                background:
                  "radial-gradient(120% 120% at 30% 10%,#1a1a1f 0%,#0c0c0e 70%)",
              }}
            >
              {/* content */}
              <div className="relative z-10 flex flex-col h-full px-5 py-6 text-center">
                {/* header */}
                <div className="mb-2">
                  <div className="text-[9px] tracking-[0.35em] gold-text font-semibold uppercase">
                    TrophyFrames
                  </div>
                  <div className="mx-auto mt-2 h-px w-12 bg-gradient-to-r from-transparent via-accent to-transparent" />
                </div>

                {/* central visual */}
                <div className="flex-1 flex items-center justify-center py-3">
                  <div
                    className="relative rounded-lg overflow-hidden border border-white/10 flex items-center justify-center"
                    style={{
                      width: "68%",
                      aspectRatio: "1",
                      background:
                        "radial-gradient(circle at 50% 30%,#26262d,#111114)",
                    }}
                  >
                    {config.centralImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={config.centralImage}
                        alt="Visuel central"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center text-mist/70">
                        <svg
                          width="34"
                          height="34"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        >
                          <path d="M7 21h10M12 17v4M6 4h12v5a6 6 0 0 1-12 0V4zM6 6H4a2 2 0 0 0 0 4h.5M18 6h2a2 2 0 0 1 0 4h-.5" />
                        </svg>
                        <span className="text-[8px] mt-1 tracking-widest">
                          VOTRE VISUEL
                        </span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/30 via-transparent to-white/5" />
                  </div>
                </div>

                {/* time — hero stat */}
                <div className="mb-1">
                  <div className="text-[8px] tracking-[0.3em] text-mist uppercase">
                    {isDuo ? "Temps équipe" : "Temps"}
                  </div>
                  <div
                    className="gold-text font-bold tracking-tight leading-none"
                    style={{ fontSize: "clamp(22px,7vw,34px)" }}
                  >
                    {config.time || "--:--:--"}
                  </div>
                </div>

                {/* names */}
                <div className="mt-2 mb-3">
                  {isDuo ? (
                    <div className="text-pearl">
                      <div className="text-[13px] font-semibold leading-tight">
                        {config.partner1 || "Participant 1"}
                      </div>
                      <div className="text-[9px] text-mist my-0.5">&amp;</div>
                      <div className="text-[13px] font-semibold leading-tight">
                        {config.partner2 || "Participant 2"}
                      </div>
                    </div>
                  ) : (
                    <div className="text-pearl">
                      <span className="text-[10px] text-mist uppercase tracking-wide">
                        {config.firstName || "Prénom"}{" "}
                      </span>
                      <div className="text-[15px] font-bold uppercase tracking-wide">
                        {config.lastName || "Nom"}
                      </div>
                    </div>
                  )}
                </div>

                {/* meta grid */}
                <div className="grid grid-cols-2 gap-y-2 gap-x-3 text-left border-t border-white/[0.08] pt-3">
                  <MetaItem label="Pays">
                    {flagEmoji(config.countryCode)} {config.country}
                  </MetaItem>
                  <MetaItem label="Ville">{config.city || "—"}</MetaItem>
                  <MetaItem label="Catégorie">{config.category || "—"}</MetaItem>
                  <MetaItem label="Année">{config.year || "—"}</MetaItem>
                  <MetaItem label="Classement">
                    <span className="gold-text font-bold">
                      #{config.ranking || "—"}
                    </span>
                  </MetaItem>
                  <div className="flex items-end justify-end">
                    <div className="text-[7px] text-mist/60 tracking-widest">
                      ÉDITION UNIQUE
                    </div>
                  </div>
                </div>
              </div>

              {/* subtle vignette */}
              <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_60px_rgba(0,0,0,0.6)]" />
            </div>
          </div>

          {/* GLASS overlay: reflections + moving glare */}
          <motion.div
            className="pointer-events-none absolute inset-[14px] rounded-[10px] z-20"
            style={{
              background: useTransform(
                [glareX, glareY],
                ([x, y]) =>
                  `radial-gradient(600px circle at ${x} ${y}, rgba(255,255,255,0.18), transparent 45%)`
              ),
            }}
          />
          <div
            className="pointer-events-none absolute inset-[14px] rounded-[10px] z-20"
            style={{
              background:
                "linear-gradient(115deg, rgba(255,255,255,0.10) 0%, transparent 25%, transparent 60%, rgba(255,255,255,0.06) 100%)",
            }}
          />
          {/* diagonal glass streak */}
          <div
            className="pointer-events-none absolute inset-[14px] rounded-[10px] z-20 overflow-hidden"
          >
            <div
              className="absolute -inset-y-10 left-[-40%] w-1/3 rotate-12 opacity-40"
              style={{
                background:
                  "linear-gradient(90deg,transparent,rgba(255,255,255,0.25),transparent)",
              }}
            />
          </div>
        </div>

        {/* floor reflection */}
        <div
          className="mx-auto mt-2 opacity-30 blur-sm"
          style={{
            width: "min(70vw, 340px)",
            height: "40px",
            background:
              "radial-gradient(ellipse at center, rgba(201,162,75,0.35), transparent 70%)",
          }}
        />
      </motion.div>
    </div>
  );
}

function MetaItem({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="text-[7px] text-mist uppercase tracking-[0.2em]">
        {label}
      </div>
      <div className="text-[10px] text-pearl font-medium truncate">
        {children}
      </div>
    </div>
  );
}
