import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 antialiased">
      {/* Hero */}
      <header className="relative overflow-hidden px-4 pt-16 pb-24 sm:px-6 sm:pt-24 sm:pb-32 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(59,130,246,0.15),transparent)]" aria-hidden />
        <div className="relative mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Performance Masculina{" "}
            <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
              Levada a Sério
            </span>
          </h1>
          <p className="mt-6 text-base text-slate-400 sm:text-lg md:max-w-2xl md:mx-auto md:text-xl">
            Ciência, evidências e rotinas pensadas para homens 30+ que querem mais energia, foco e vitalidade.
          </p>
        </div>
      </header>

      {/* Seção de Artigos */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8" aria-labelledby="artigos-heading">
        <h2 id="artigos-heading" className="sr-only">
          Artigos em destaque
        </h2>
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Card Biohacking */}
            <article className="group relative rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition duration-300 hover:border-blue-500/50 hover:shadow-[0_0_30px_-5px_rgba(59,130,246,0.2)] sm:p-8">
              <Link href="/artigo/biohacking-sono" className="block">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition group-hover:bg-blue-500/20">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white sm:text-2xl">
                  Biohacking
                </h3>
                <p className="mt-3 text-slate-400 leading-relaxed">
                  Otimize sono, nutrição e recuperação com protocolos baseados em evidências para ganhar energia e longevidade.
                </p>
                <span className="mt-4 inline-block text-sm font-medium text-blue-400 group-hover:text-blue-300">
                  Ler mais →
                </span>
              </Link>
            </article>

            {/* Card Testosterona */}
            <article className="group relative rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition duration-300 hover:border-blue-500/50 hover:shadow-[0_0_30px_-5px_rgba(59,130,246,0.2)] sm:p-8">
              <Link href="/artigo/testosterona-lifestyle" className="block">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition group-hover:bg-blue-500/20">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white sm:text-2xl">
                  Testosterona
                </h3>
                <p className="mt-3 text-slate-400 leading-relaxed">
                  Entenda como estilo de vida, treino e alimentação influenciam seus níveis hormonais e o que a ciência comprova.
                </p>
                <span className="mt-4 inline-block text-sm font-medium text-blue-400 group-hover:text-blue-300">
                  Ler mais →
                </span>
              </Link>
            </article>

            {/* Card Níveis de Testosterona 30-50 */}
            <article className="group relative rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition duration-300 hover:border-blue-500/50 hover:shadow-[0_0_30px_-5px_rgba(59,130,246,0.2)] sm:p-8">
              <Link href="/artigo/niveis-testosterona-30-40-50-anos" className="block">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition group-hover:bg-blue-500/20">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white sm:text-2xl">
                  Níveis de Testosterona 30-50 anos
                </h3>
                <p className="mt-3 text-slate-400 leading-relaxed">
                  O que é considerado normal aos 30, 40 e 50 anos? Valores de referência e quando procurar avaliação médica.
                </p>
                <span className="mt-4 inline-block text-sm font-medium text-blue-400 group-hover:text-blue-300">
                  Ler mais →
                </span>
              </Link>
            </article>

            {/* Card Foco Mental */}
            <article className="group relative rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition duration-300 hover:border-blue-500/50 hover:shadow-[0_0_30px_-5px_rgba(59,130,246,0.2)] sm:p-8">
              <Link href="/artigo/foco-mental-produtividade" className="block">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition group-hover:bg-blue-500/20">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white sm:text-2xl">
                  Foco Mental
                </h3>
                <p className="mt-3 text-slate-400 leading-relaxed">
                  Produtividade, clareza e resiliência: técnicas e hábitos para manter a cabeça no jogo no trabalho e na vida.
                </p>
                <span className="mt-4 inline-block text-sm font-medium text-blue-400 group-hover:text-blue-300">
                  Ler mais →
                </span>
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* Rodapé */}
      <footer className="border-t border-slate-800 px-4 py-6 sm:px-6 lg:px-8" role="contentinfo">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-slate-500">
            © 2026 Performance Masculina. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/80 px-4 py-2 text-sm font-medium text-slate-400">
            <span className="inline-block h-2 w-2 rounded-full bg-amber-500" aria-hidden />
            Conteúdo para Maiores de 18
          </div>
        </div>
      </footer>
    </div>
  );
}
