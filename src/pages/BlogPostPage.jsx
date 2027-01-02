import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import ArticleBody from '../components/ArticleBody'
import { getPostBySlug, blogPosts } from '../data/blogs'
import { formatDate } from '../utils/helpers'
import { SITE, ORG_ID, breadcrumbs, faqPage } from '../utils/schema'
import { img, imageSize } from '../data/images'

const relatedPhotos = [
  img.woodDesk,
  img.bookLaptop,
  img.organized,
  img.studentReading,
]

function getRelatedPosts(post) {
  const sameCategory = blogPosts.filter(
    (item) => item.slug !== post.slug && item.category === post.category
  )

  const otherPosts = blogPosts.filter(
    (item) => item.slug !== post.slug && item.category !== post.category
  )

  return [...sameCategory, ...otherPosts].slice(0, 2)
}

export default function BlogPostPage() {
  const { slug } = useParams()
  const post = getPostBySlug(slug)

  if (!post) {
    return (
      <>
        <Seo
          title="Article Not Found"
          description="This article could not be found. Explore our educational support blog for study skills, academic writing guidance and referencing advice."
          path={`/blogs/${slug || ''}`}
          noIndex={true}
        />

        <section className="mx-auto max-w-6xl px-5 py-32 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-wider text-brass-600">
            Not found
          </p>

          <h1 className="mt-2 font-heading text-3xl font-extrabold text-ink-950">
            Article not found
          </h1>

          <Link
            to="/blogs"
            className="mt-7 inline-block rounded-full bg-ink-950 px-6 py-3 text-sm font-medium text-white hover:bg-ink-800"
          >
            Back to blog
          </Link>
        </section>
      </>
    )
  }

  const more = getRelatedPosts(post)

  const path = `/blogs/${post.slug}`
  const description = post.seoDescription || post.excerpt
  const updated = post.updated || post.date

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description,
    image: `${SITE}/images/og-image.jpg`,
    datePublished: post.date,
    dateModified: updated,
    wordCount: post.wordCount,
    author: {
      '@type': 'Organization',
      name: post.author,
      url: `${SITE}/about-us`,
    },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE}${path}` },
  }

  return (
    <>
      <Seo
        title={post.seoTitle || post.title}
        description={description}
        path={path}
        schema={[
          articleSchema,
          breadcrumbs([
            { name: 'Blog', path: '/blogs' },
            { name: post.title, path },
          ]),
          faqPage(post.faqs),
        ]}
      />

      <PageHeader
        eyebrow={post.category}
        title={post.title}
        crumbs={[
          { label: 'Blog', path: '/blogs' },
          { label: post.title },
        ]}
        image={img.studentReading2}
      />

      <article className="mx-auto max-w-3xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-wrap items-center gap-3 text-[13px] text-ink-500">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brass-600">
            {post.category}
          </span>

          <span className="text-mist-300">·</span>

          <span className="font-medium text-ink-800">
            {post.author}
          </span>

          <span>·</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>

          {updated !== post.date && (
            <>
              <span>·</span>
              <span>
                Updated <time dateTime={updated}>{formatDate(updated)}</time>
              </span>
            </>
          )}

          <span>·</span>
          <span>{post.readTime}</span>
        </div>

        <ArticleBody sections={post.sections} faqs={post.faqs} />

        <div className="mt-12 rounded-2xl border border-mist-200 bg-mist-50 p-6 sm:p-8">
          <h2 className="font-heading text-xl font-semibold text-ink-950">
            Need guidance with your studies?
          </h2>

          <p className="mt-3 text-sm leading-7 text-ink-600">
            Explore our online tutoring, academic proofreading, editing and
            study skills support. Our services are designed to help you
            develop your own understanding and improve your work.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full bg-ink-950 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-ink-800"
            >
              Explore services
              <ArrowUpRight size={15} />
            </Link>

            <Link
              to="/contact-us"
              className="inline-flex items-center gap-2 rounded-full border border-mist-300 px-5 py-3 text-sm font-medium text-ink-700 transition-colors hover:border-ink-950 hover:text-ink-950"
            >
              Contact us
            </Link>
          </div>
        </div>

        <div className="mt-12 border-t border-mist-200 pt-8">
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-600 transition-colors hover:text-ink-950"
          >
            <ArrowLeft size={15} />
            Back to all articles
          </Link>
        </div>
      </article>

      {more.length > 0 && (
        <section className="border-t border-mist-200 bg-mist-50 py-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <h2 className="mb-6 font-heading text-xl font-semibold tracking-tight text-ink-950">
              Related articles
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">
              {more.map((item, i) => (
                <Link
                  key={item.slug}
                  to={`/blogs/${item.slug}`}
                  className="group overflow-hidden rounded-2xl border border-mist-200 bg-white transition-all hover:border-mist-300"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-ink-900">
                    <img
                      src={relatedPhotos[i % relatedPhotos.length]}
                      alt=""
                      loading="lazy"
                      className="img-cover transition-transform duration-700 group-hover:scale-105"
                      {...imageSize(relatedPhotos[i % relatedPhotos.length])}
                    />
                  </div>

                  <div className="flex items-start justify-between gap-3 p-6">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brass-600">
                        {item.category}
                      </span>

                      <h3 className="mt-2 font-heading text-base font-semibold leading-tight text-ink-950">
                        {item.title}
                      </h3>
                    </div>

                    <ArrowUpRight
                      size={16}
                      className="mt-1 shrink-0 text-ink-300 transition-colors group-hover:text-brass-600"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
