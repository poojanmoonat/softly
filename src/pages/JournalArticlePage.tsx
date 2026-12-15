import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/journal';

export function JournalArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = JOURNAL_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="mx-auto max-w-[780px] px-4 py-20 text-center sm:px-6">
        <h1 className="text-3xl font-bold text-[#3D0E16]">Article not found</h1>
        <Link
          to="/journal"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#A3202F] px-6 py-3 text-sm font-medium text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to journal</span>
        </Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-[820px] px-4 pt-6 pb-16 sm:px-6">
      <Link
        to="/journal"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#703C44] hover:text-[#A3202F]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>All stories</span>
      </Link>

      <header className="mt-6">
        <div className="flex items-center gap-2 text-xs font-medium text-[#A3202F]">
          <span>{article.category}</span>
          <span aria-hidden="true">·</span>
          <span>{article.date}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readTime}</span>
        </div>
        <h1 className="mt-3 text-[32px] leading-tight font-bold tracking-[-0.025em] text-[#3D0E16] sm:text-[42px] text-balance">
          {article.title}
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-[#703C44]">
          {article.excerpt}
        </p>
      </header>

      <div className="mt-8 h-[240px] overflow-hidden rounded-[28px] bg-[#FCE3E6] sm:h-[300px]">
        <img
          src={article.image}
          alt={article.title}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
      </div>

      <div className="mt-8 space-y-5 text-[16px] leading-[1.75] text-[#3D0E16]">
        {article.body.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-[24px] bg-[#FCE3E6] p-7">
        <div>
          <h2 className="text-lg font-semibold text-[#3D0E16]">
            Build your calm daily routine
          </h2>
          <p className="mt-1 text-sm text-[#703C44]">
            Explore our gentle cleansers, serums, and barrier creams.
          </p>
        </div>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 rounded-full bg-[#A3202F] px-6 py-3 text-sm font-medium text-white hover:bg-[#8A1926]"
        >
          <span>Shop essentials</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
