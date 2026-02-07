export default function Home() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-zaga-gray-50 px-6 py-16 text-zaga-text">
      <section className="w-full max-w-2xl rounded-2xl bg-zaga-gray-100 px-6 py-10 text-center shadow-sm sm:px-10 sm:py-14">
        <p>
          <span className="inline-flex items-center rounded-full bg-[hsl(var(--color-primary)/0.7)] px-3 py-1 text-xs font-medium tracking-[0.22em] text-zaga-white">
            ZAGA by Next-Lab
          </span>
        </p>

        <h1 className="mt-6 text-balance text-3xl font-semibold tracking-tight text-zaga-black sm:text-5xl">
          Estamos construyendo algo grande
        </h1>

        <div
          aria-hidden="true"
          className="mx-auto mt-6 h-px w-20 bg-[hsl(var(--color-primary)/0.7)]"
        />

        <p className="mt-4 text-pretty text-base leading-7 text-zaga-silver sm:text-lg">
          ZAGA se encuentra en etapa de desarrollo. Muy pronto estaremos
          operativos.
        </p>
      </section>
    </main>
  );
}
