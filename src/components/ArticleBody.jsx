import { Link } from 'react-router-dom'

const linkClass =
  'font-medium text-ink-950 underline decoration-brass-400 underline-offset-4 hover:text-brass-700'

const INLINE = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g

function Inline({ text }) {
  return text.split(INLINE).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link) {
      const [, label, href] = link
      return href.startsWith('/') ? (
        <Link key={i} to={href} className={linkClass}>
          {label}
        </Link>
      ) : (
        <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {label}
        </a>
      )
    }
    if (/^\*\*[^*]+\*\*$/.test(part)) {
      return (
        <strong key={i} className="font-semibold text-ink-950">
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (/^\*[^*]+\*$/.test(part)) return <em key={i}>{part.slice(1, -1)}</em>
    return part
  })
}

const listClass = 'space-y-2.5 pl-6 text-[16px] leading-[1.75] text-ink-700 marker:text-brass-600'

function Block({ block, label }) {
  if (block.p) {
    return (
      <p className="text-[16px] leading-[1.8] text-ink-700">
        <Inline text={block.p} />
      </p>
    )
  }

  if (block.list || block.steps) {
    const Tag = block.steps ? 'ol' : 'ul'
    return (
      <Tag className={`${block.steps ? 'list-decimal' : 'list-disc'} ${listClass}`}>
        {(block.steps || block.list).map((item) => (
          <li key={item}>
            <Inline text={item} />
          </li>
        ))}
      </Tag>
    )
  }

  if (block.table) {
    return (
      <div
        className="overflow-x-auto rounded-2xl border border-mist-200"
        role="region"
        aria-label={`Table: ${label}`}
        tabIndex={0}
      >
        <table className="w-full min-w-[560px] text-sm leading-relaxed">
          <thead>
            <tr className="border-b border-mist-200 bg-mist-50">
              {block.table.head.map((cell, i) =>
                cell ? (
                  <th key={i} scope="col" className="px-4 py-3 text-left font-semibold text-ink-950">
                    {cell}
                  </th>
                ) : (
                  <td key={i} />
                )
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-mist-100">
            {block.table.rows.map((row) => (
              <tr key={row[0]} className="align-top">
                <th scope="row" className="px-4 py-3 text-left font-semibold text-ink-900">
                  {row[0]}
                </th>
                {row.slice(1).map((cell, i) => (
                  <td key={i} className="px-4 py-3 text-ink-700 [overflow-wrap:anywhere]">
                    <Inline text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  if (block.example) {
    return (
      <div className="rounded-2xl border border-mist-200 bg-brass-50 p-5 sm:p-6">
        <h3 className="font-heading text-base font-semibold text-ink-950">
          {block.example.title}
        </h3>
        <div className="mt-3 space-y-3 text-[15px] leading-[1.75] text-ink-700 [overflow-wrap:anywhere]">
          {block.example.lines.map((line) => (
            <p key={line}>
              <Inline text={line} />
            </p>
          ))}
        </div>
      </div>
    )
  }

  return null
}

const headingClass =
  'scroll-mt-28 font-heading text-2xl font-semibold leading-snug tracking-tight text-ink-950'

export function ArticleSections({ sections }) {
  return (
    <>
      {sections.map((section) => (
        <section key={section.id} className="mt-12">
          <h2 id={section.id} className={headingClass}>
            {section.heading}
          </h2>
          <div className="mt-4 space-y-5">
            {section.blocks.map((block, i) => (
              <Block key={i} block={block} label={section.heading} />
            ))}
          </div>
        </section>
      ))}
    </>
  )
}

export default function ArticleBody({ sections, faqs }) {
  const toc = [
    ...sections.map((s) => ({ id: s.id, label: s.heading })),
    { id: 'faqs', label: 'Frequently asked questions' },
  ]

  return (
    <>
      <nav
        aria-label="Table of contents"
        className="mt-8 rounded-2xl border border-mist-200 bg-mist-50 p-6"
      >
        <h2 className="font-heading text-base font-semibold text-ink-950">In this guide</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-[15px] leading-relaxed text-ink-700">
          {toc.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="underline-offset-4 hover:text-ink-950 hover:underline">
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <ArticleSections sections={sections} />

      <section className="mt-12">
        <h2 id="faqs" className={headingClass}>
          Frequently asked questions
        </h2>
        <div className="mt-6 space-y-6">
          {faqs.map((faq) => (
            <div key={faq.q}>
              <h3 className="text-[16px] font-semibold text-ink-950">{faq.q}</h3>
              <p className="mt-2 text-[16px] leading-[1.8] text-ink-700">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
