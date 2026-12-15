import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { JOURNAL_ARTICLES } from '../data/journal';

export function JournalPage() {
  const [featured, ...rest] = JOURNAL_ARTICLES;

  return (
    <div className="mx-auto max-w-[1160px] space-y-10 px-4 pt-6 pb-14 sm:px-6 lg:px-8">
      <div>
        <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#A3202F]">
          Beauty journal
        </p>
        <h1 className="mt-2 text-[34px] font-bold tracking-[-0.025em] text-[#3D0E16] sm:text-[42px]">
          Skincare for{' '}
          <em className="font-serif font-medium italic text-[#A3202F]">
            real life
          </em>
        </h1>
        <p className="mt-2 max-w-lg text-[15px] text-[#703C44]">
          Calm ingredient notes, honest routines, and dermatologist-reviewed
          reads without the jargon.
        </p>
      </div>

      {/* Featured Article */}
      {featured && (
        <motion.article
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="overflow-hidden rounded-[28px] bg-[#FCE3E6] sm:rounded-[32px]"
        >
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            <div className="h-[210px] sm:h-[240px] lg:col-span-5 lg:h-[290px]">
              <img
                src={featured.image}
                alt={featured.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-medium text-[#A3202F]">
                <span>{featured.category}</span>
                <span aria-hidden="true">·</span>
                <span>{featured.readTime}</span>
              </div>
              <h2 className="mt-3 text-[26px] leading-snug font-bold tracking-[-0.02em] text-[#3D0E16] sm:text-[30px]">
                {featured.title}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#703C44]">
                {featured.excerpt}
              </p>
              <div className="mt-6">
                <Link
                  to={`/journal/${featured.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#A3202F] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#8A1926]"
                >
                  <span>Read story</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </motion.article>
      )}

      {/* Article Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {rest.map((article) => (
          <article
            key={article.slug}
            className="group flex flex-col overflow-hidden rounded-[24px] bg-[#FCE3E6]"
          >
            <Link
              to={`/journal/${article.slug}`}
              className="aspect-[16/9] w-full overflow-hidden bg-[#FADADD]"
            >
              <img
                src={article.image}
                alt={article.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </Link>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#A3202F]">
                  <span>{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="mt-2.5 text-lg leading-snug font-semibold text-[#3D0E16]">
                  <Link
                    to={`/journal/${article.slug}`}
                    className="hover:text-[#A3202F]"
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#703C44]">
                  {article.excerpt}
                </p>
              </div>
              <Link
                to={`/journal/${article.slug}`}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#A3202F] hover:text-[#8A1926]"
              >
                <span>Read article</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
