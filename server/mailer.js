// Shared email logic for the contact and order forms.
// Used by the Vercel functions in /api and by the Vite dev middleware.
import nodemailer from 'nodemailer'

const BRAND = 'Assignment Solution'
const MAX_FIELD = 5000

function env(name, fallback = '') {
  return (process.env[name] || fallback).trim()
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function clean(value) {
  return String(value ?? '').slice(0, MAX_FIELD).trim()
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

let transporter
function getTransporter() {
  const user = env('SMTP_USER')
  const pass = env('SMTP_PASS').replace(/\s+/g, '') // Gmail app passwords are shown with spaces
  if (!user || !pass) {
    throw Object.assign(new Error('Email is not configured on the server (SMTP_USER / SMTP_PASS missing).'), {
      status: 500,
    })
  }
  if (!transporter) {
    const host = env('SMTP_HOST', 'smtp.gmail.com')
    const port = Number(env('SMTP_PORT', '465'))
    transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    })
  }
  return transporter
}

function table(rows) {
  const body = rows
    .filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== '')
    .map(
      ([k, v]) => `
        <tr>
          <td class="stack" style="padding:12px 0;border-bottom:1px solid #e4ebf0;color:#4d7089;font-size:12px;letter-spacing:.04em;text-transform:uppercase;width:132px;vertical-align:top">${escapeHtml(k)}</td>
          <td class="stack" style="padding:12px 0;border-bottom:1px solid #e4ebf0;color:#0c1620;font-size:15px;line-height:1.5;font-weight:600;white-space:pre-wrap">${escapeHtml(v)}</td>
        </tr>`,
    )
    .join('')
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse">${body}</table>`
}

function layout(title, intro, inner, cta = '') {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light">
  <title>${escapeHtml(title)}</title>
  <style>
    @media only screen and (max-width:620px) {
      .wrap { padding:12px 8px !important; }
      .pad { padding:22px 16px !important; }
      .stack { display:block !important; width:100% !important; padding-bottom:4px !important; }
      .btn a { display:block !important; text-align:center !important; }
      h1 { font-size:22px !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background:#efe8dc;font-family:Segoe UI,Helvetica,Arial,sans-serif">
  <div style="display:none;max-height:0;overflow:hidden">${escapeHtml(title)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" class="wrap" style="background:#efe8dc;padding:28px 12px">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#fffdf9;border-radius:18px;overflow:hidden;border:1px solid #e4ebf0">
        <tr><td style="background:#0c1620;padding:26px 28px">
          <div style="color:#ccae7f;font-size:11px;letter-spacing:.16em;text-transform:uppercase">${BRAND}</div>
          <h1 style="color:#ffffff;font-size:24px;font-weight:800;margin:8px 0 0;line-height:1.25">${escapeHtml(title)}</h1>
          <div style="height:3px;width:56px;background:#ccae7f;margin-top:14px;border-radius:99px"></div>
        </td></tr>
        <tr><td class="pad" style="padding:28px">
          <p style="color:#324859;font-size:15px;line-height:1.65;margin:0 0 18px">${intro}</p>
          ${inner}
          ${cta}
        </td></tr>
        <tr><td style="padding:16px 28px;background:#f7f1e6;color:#4d7089;font-size:12px;border-top:1px solid #e4ebf0">
          www.assignmentsolution.online · +92 312 2264055 · WhatsApp
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`
}

function replyButton(email, label) {
  if (!email) return ''
  return `<div class="btn" style="margin-top:22px"><a href="mailto:${escapeHtml(email)}" style="display:inline-block;background:#0c1620;color:#ccae7f;text-decoration:none;padding:14px 22px;border-radius:999px;font-size:15px;font-weight:700">${escapeHtml(label)}</a></div>`
}

function textVersion(rows) {
  return rows
    .filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== '')
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n')
}

function validateCommon(data) {
  if (clean(data.website)) {
    // Honeypot filled in: silently accept so bots learn nothing.
    return { spam: true }
  }
  const name = clean(data.name)
  const email = clean(data.email)
  if (!name) return { error: 'Please enter your name.' }
  if (!EMAIL_RE.test(email)) return { error: 'Please enter a valid email address.' }
  return { name, email }
}

async function deliver({ subject, title, rows, replyTo, customer }) {
  const t = getTransporter()
  const from = `"${env('MAIL_FROM_NAME', BRAND)}" <${env('SMTP_USER')}>`
  const to = env('MAIL_TO', env('SMTP_USER'))
  const visitorEmail = customer?.email || ''

  await t.sendMail({
    from,
    to,
    replyTo,
    subject,
    text: textVersion(rows),
    html: layout(
      title,
      'A new submission arrived from the website. Reply to this email to answer the student directly.',
      table(rows),
      replyButton(visitorEmail, 'Reply to the student'),
    ),
  })

  if (customer && env('AUTO_REPLY', 'true') !== 'false') {
    try {
      await t.sendMail({
        from,
        to: customer.email,
        replyTo: to,
        subject: customer.subject,
        text: customer.text,
        html: layout(customer.title, escapeHtml(customer.text), table(customer.rows || [])),
      })
    } catch (err) {
      // The team copy already went out; a failed confirmation must not fail the request.
      console.error('[mailer] auto-reply failed:', err.message)
    }
  }
}

export async function handleContact(data = {}) {
  const v = validateCommon(data)
  if (v.spam) return { status: 200, body: { success: true, message: 'Thanks! We will be in touch shortly.' } }
  if (v.error) return { status: 400, body: { success: false, message: v.error } }

  const detail = clean(data.detail || data.message)
  if (detail.length < 10) {
    return { status: 400, body: { success: false, message: 'Please add a little more detail to your message.' } }
  }
  const subjectLine = clean(data.subject) || 'General enquiry'
  const rows = [
    ['Name', v.name],
    ['Email', v.email],
    ['Phone', clean(data.phone)],
    ['Subject', subjectLine],
    ['Message', detail],
    ['Page', clean(data.page)],
    ['Heard via', clean(data.source)],
  ]

  await deliver({
    subject: `New enquiry: ${subjectLine} — ${v.name}`,
    title: 'New contact enquiry',
    rows,
    replyTo: `"${v.name.replace(/"/g, '')}" <${v.email}>`,
    customer: {
      email: v.email,
      subject: `We received your message — ${BRAND}`,
      title: 'Thanks for reaching out',
      text: `Hi ${v.name}, thanks for contacting ${BRAND}. Our desk has your message and will reply shortly. Here is a copy of what you sent:`,
      rows: [
        ['Subject', subjectLine],
        ['Message', detail],
      ],
    },
  })

  return {
    status: 200,
    body: { success: true, message: 'Message sent! Our team will reply shortly — check your inbox for a confirmation.' },
  }
}

export async function handleOrder(data = {}) {
  const v = validateCommon(data)
  if (v.spam) return { status: 200, body: { success: true, message: 'Order received.' } }
  if (v.error) return { status: 400, body: { success: false, message: v.error } }

  const topic = clean(data.paperTopic)
  if (!topic) return { status: 400, body: { success: false, message: 'Please add a topic or title.' } }

  const orderId = `AS-${Date.now().toString().slice(-8)}`
  const rows = [
    ['Order ID', orderId],
    ['Name', v.name],
    ['Email', v.email],
    ['Phone', clean(data.phone)],
    ['Country', clean(data.country)],
    ['Paper type', clean(data.paperType)],
    ['Academic level', clean(data.academicLevelLabel || data.academicLevel)],
    ['Subject', clean(data.subject)],
    ['Referencing', clean(data.referenceStyle)],
    ['Deadline', clean(data.deadlineLabel || data.deadline)],
    ['Length', data.words ? `${clean(data.words)} words (${clean(data.pages)} pages)` : ''],
    ['Topic', topic],
    ['Instructions', clean(data.instructions)],
    ['Quoted total', data.amountUSD ? `$${clean(data.amountUSD)} USD${data.currency && data.currency !== 'USD' ? ` (viewed in ${clean(data.currency)})` : ''}` : ''],
  ]

  await deliver({
    subject: `New order ${orderId}: ${clean(data.paperType) || 'Paper'} — ${v.name}`,
    title: `New order ${orderId}`,
    rows,
    replyTo: `"${v.name.replace(/"/g, '')}" <${v.email}>`,
    customer: {
      email: v.email,
      subject: `Order ${orderId} received — ${BRAND}`,
      title: `Order ${orderId} received`,
      text: `Hi ${v.name}, thanks for your order with ${BRAND}. A coordinator will review your brief and confirm pricing and next steps shortly. Your order summary:`,
      rows: rows.filter(([k]) => !['Email', 'Phone', 'Name'].includes(k)),
    },
  })

  return {
    status: 200,
    body: {
      success: true,
      orderId,
      message: `Order ${orderId} received. A coordinator will confirm shortly — check your inbox.`,
    },
  }
}

export async function runHandler(kind, data) {
  try {
    return kind === 'order' ? await handleOrder(data) : await handleContact(data)
  } catch (err) {
    console.error(`[mailer] ${kind} failed:`, err.message)
    return {
      status: err.status || 502,
      body: {
        success: false,
        message: 'We could not send your message right now. Please try WhatsApp or email us directly.',
      },
    }
  }
}
