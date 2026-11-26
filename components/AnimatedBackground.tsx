export default function AnimatedBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-background" />

      <div className="absolute inset-0 opacity-[0.55] bg-[radial-gradient(circle_at_1px_1px,rgba(148,163,184,0.16)_1px,transparent_0)] bg-[length:40px_40px] dark:opacity-[0.28]" />

      <div className="animate-float-slow absolute -left-32 top-8 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--primary)_18%,transparent)_0%,transparent_70%)] sm:h-[34rem] sm:w-[34rem]" />

      <div className="animate-float-slow absolute -right-32 top-32 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--accent)_16%,transparent)_0%,transparent_70%)] sm:h-[38rem] sm:w-[38rem] [animation-delay:-7s]" />

      <div className="animate-pulse-soft absolute -bottom-24 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--primary)_12%,transparent)_0%,transparent_70%)] sm:h-[36rem] sm:w-[36rem] [animation-delay:-12s]" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0,transparent_55%,rgba(15,23,42,0.04)_100%)] dark:bg-[radial-gradient(circle_at_center,transparent_0,transparent_55%,rgba(2,6,23,0.16)_100%)]" />
    </div>
  );
}