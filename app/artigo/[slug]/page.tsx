import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ARTICLES,
  getArticle,
  getRelatedArticles,
  type Article,
  type ArticleFaq,
  type RelatedArticle,
} from "@/lib/articles";

interface PageProps {
  params: Promise<{ slug: string }>;
}

function ArticleJsonLd({ article, baseUrl }: { article: Article; baseUrl: string }) {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    author: {
      "@type": "Person",
      name: article.author,
    },
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    publisher: {
      "@type": "Organization",
      name: "Performance Masculina",
      url: baseUrl,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${baseUrl}/artigo/${article.slug}`,
    },
    description: article.excerpt ?? article.title,
  };

  const faqSchema = article.faq?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: article.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      }
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
    </>
  );
}

function ArticleFaqSection({ faq }: { faq: ArticleFaq[] }) {
  return (
    <section className="faq-section mt-12 rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8" aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="mb-6 border-b border-slate-700 pb-4 text-xl font-semibold text-white">
        FAQ – Perguntas Frequentes
      </h2>
      <dl className="space-y-0">
        {faq.map((item, index) => (
          <div key={index} className="faq-item border-b border-slate-800 py-5 last:border-0 last:pb-0">
            <dt className="faq-question mb-2 text-base font-semibold text-white sm:text-lg">
              {item.question}
            </dt>
            <dd className="faq-answer text-slate-400 leading-relaxed">
              {item.answer}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function formatDate(dateStr: string) {
  return new Date(dateStr + "T12:00:00").toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function RelatedArticlesSidebar({ articles }: { articles: RelatedArticle[] }) {
  return (
    <aside
      className="space-y-6 lg:sticky lg:top-8"
      aria-labelledby="related-heading"
    >
      <h2
        id="related-heading"
        className="text-sm font-semibold uppercase tracking-wider text-slate-500"
      >
        Artigos Relacionados
      </h2>
      <nav className="flex flex-col gap-3">
        {articles.map((item) => (
          <Link
            key={item.slug}
            href={`/artigo/${item.slug}`}
            className="group block rounded-xl border border-slate-800 bg-slate-900/50 p-4 transition hover:border-blue-500/30 hover:bg-slate-900"
          >
            <span className="text-xs font-medium text-blue-400">{item.category}</span>
            <p className="mt-1 text-sm font-medium text-slate-200 group-hover:text-blue-400">
              {item.title}
            </p>
          </Link>
        ))}
      </nav>
    </aside>
  );
}

export function generateStaticParams() {
  return Object.keys(ARTICLES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) {
    return { title: "Artigo não encontrado" };
  }

  return {
    title: `${article.title} | Performance Masculina`,
    description: article.excerpt ?? article.title,
    openGraph: {
      title: article.title,
      description: article.excerpt ?? article.title,
      type: "article",
      publishedTime: article.publishedAt,
      authors: [article.author],
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  const related = getRelatedArticles(slug);

  if (!article) {
    notFound();
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://performancemasculina.com.br";

  return (
    <>
      <ArticleJsonLd article={article} baseUrl={baseUrl} />

      <div className="min-h-screen bg-slate-950 text-slate-200 antialiased">
        {/* Hero do artigo */}
        <header className="relative overflow-hidden border-b border-slate-800 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(59,130,246,0.08),transparent)]"
            aria-hidden
          />
          <div className="relative mx-auto max-w-4xl">
            <Link
              href="/"
              className="mb-6 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-blue-400 transition-colors"
            >
              ← Voltar para Home
            </Link>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl leading-tight">
              {article.title}
            </h1>
            {article.heroImage && (
              <div className="mt-8 overflow-hidden rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.25),0_0_1px_rgba(148,163,184,0.1)]">
                <Image
                  src={article.heroImage}
                  alt={article.heroImageAlt ?? article.title}
                  width={1200}
                  height={630}
                  className="w-full object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 896px"
                />
              </div>
            )}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400">
              <span className="font-medium text-slate-300">{article.author}</span>
              {article.authorRole && (
                <span className="text-slate-500">· {article.authorRole}</span>
              )}
              <time dateTime={article.publishedAt}>
                {formatDate(article.publishedAt)}
              </time>
              <span>{article.readingTimeMinutes} min de leitura</span>
            </div>
          </div>
        </header>

        {/* Conteúdo + Sidebar */}
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_280px]">
            {/* Área de conteúdo */}
            <article className="min-w-0" itemScope itemType="https://schema.org/Article">
              <div
                className="article-content max-w-3xl"
                dangerouslySetInnerHTML={{ __html: article.content.trim() }}
              />
              {article.faq && article.faq.length > 0 && (
                <ArticleFaqSection faq={article.faq} />
              )}
            </article>

            {/* Sidebar */}
            <RelatedArticlesSidebar articles={related} />
          </div>
        </div>

        {/* Rodapé minimalista */}
        <footer className="border-t border-slate-800 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm text-slate-500">
              Conteúdo para maiores de 18 anos. Consulte um profissional de saúde.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
