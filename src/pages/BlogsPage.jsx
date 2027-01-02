import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import { blogPosts as allPosts } from '../data/blogs'

const blogPosts = [...allPosts].sort((a, b) => b.date.localeCompare(a.date))
import { formatDate } from '../utils/helpers'
import { img, imageSize } from '../data/images'

const blogPhotos = [
  img.woodDesk,
  img.studentReading2,
  img.bookLaptop,
  img.organized,
  img.workspace,
  img.studentPlanning,
]

const featuredSlug = 'how-to-structure-a-research-argument'

export default function BlogsPage() {
  const featured =
    blogPosts.find((post) => post.slug === featuredSlug) || blogPosts[0]

  const rest = blogPosts.filter((post) => post.slug !== featured?.slug)

  return (
    <>
      <Seo
        title="Study Skills, Academic Writing & Referencing Guides"
        description="Explore practical university study advice, academic writing guidance, referencing tutorials and productivity strategies. Learn independently with Assignment Solution."
        path="/blogs"
        keywords="university study tips, academic writing guidance, academic referencing, study skills, research methodology, academic productivity, university learning"
      />

      <PageHeader
        eyebrow="Study Resources"
        title="The Assignment Solution learning blog"
        subtitle="Practical guidance to strengthen your academic writing, develop study skills and approach university work with confidence."
        crumbs={[{ label: 'Blog' }]}
        image={img.studentReading}
      />

      <div className="bg-mist-50">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">

          {featured && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Link
                to={`/blogs/${featured.slug}`}
                className="group grid overflow-hidden border border-mist-200 bg-ink-950 lg:grid-cols-2"
              >
                <div className="relative min-h-[240px] overflow-hidden">
                  <img
                    src={blogPhotos[0]}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    {...imageSize(blogPhotos[0])}
                  />
                  <div className="absolute inset-0 bg-ink-950/55" />
                  <div className="absolute inset-x-0 bottom-0 p-8">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass-300">
                      {featured.category}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col justify-center p-8 sm:p-10">
                  <div className="flex items-center gap-2 text-[12px] text-white/45">
                    <time dateTime={featured.date}>
                      {formatDate(featured.date)}
                    </time>
                    <span>·</span>
                    <span>{featured.readTime}</span>
                  </div>

                  <h2 className="mt-3 font-heading text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl">
                    {featured.title}
                  </h2>

                  <p className="mt-3 text-[14.5px] leading-relaxed text-white/55">
                    {featured.excerpt}
                  </p>

                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brass-300">
                    Read article
                    <ArrowUpRight
                      size={15}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
              </Link>
            </motion.div>
          )}

          {rest.length > 0 && (
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {rest.map((post, i) => {
                const photo = blogPhotos[(i + 1) % blogPhotos.length]

                return (
                  <motion.div
                    key={post.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: i * 0.06 }}
                  >
                    <Link
                      to={`/blogs/${post.slug}`}
                      className="group block overflow-hidden rounded-2xl border border-mist-200 bg-white"
                    >
                      <div className="relative aspect-[16/9] overflow-hidden bg-ink-900">
                        <img
                          src={photo}
                          alt=""
                          loading="lazy"
                          className="img-cover transition-transform duration-700 group-hover:scale-105"
                          {...imageSize(photo)}
                        />
                      </div>

                      <div className="p-6">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brass-600">
                          {post.category}
                        </span>

                        <h2 className="mt-2 font-heading text-xl font-semibold leading-tight tracking-tight text-ink-950">
                          {post.title}
                        </h2>

                        <p className="mt-2.5 line-clamp-2 text-[14px] leading-relaxed text-ink-600">
                          {post.excerpt}
                        </p>

                        <div className="mt-5 flex items-center gap-2 border-t border-mist-200 pt-4 text-[12px] text-ink-500">
                          <time dateTime={post.date}>
                            {formatDate(post.date)}
                          </time>
                          <span>·</span>
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                )
              })}
            </div>
          )}

          {blogPosts.length === 0 && (
            <p className="py-12 text-center text-ink-600">
              New learning resources will be published here soon.
            </p>
          )}
        </div>
      </div>
    </>
  )
}
