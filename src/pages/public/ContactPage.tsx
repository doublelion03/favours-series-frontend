import { useState } from 'react'
import { submitContact } from '../../services/api'

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })

  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setSuccess(false)
    setLoading(true)

    try {
      await submitContact(form)
      setSuccess(true)
      setForm({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      })
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
        'Your message could not be sent. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="content-page contact-page">
      <section className="content-page-heading">
        <span className="section-eyebrow">WE ARE HERE TO HELP</span>
        <h1>Contact us</h1>
        <p>
          Send us a message about a product, an order or any other enquiry.
        </p>
      </section>

      <div className="contact-layout">
        <aside className="contact-information">
          <h2>How can we help?</h2>
          <p>
            Use the form to send your enquiry. Please provide accurate
            contact information so our team can respond.
          </p>

          <div className="contact-information-item">
            <span className="contact-information-label">Products</span>
            <p>Questions about product details, sizes, colours or availability.</p>
          </div>

          <div className="contact-information-item">
            <span className="contact-information-label">Orders</span>
            <p>Enquiries about an order you have already placed.</p>
          </div>

          <div className="contact-information-item">
            <span className="contact-information-label">Other enquiries</span>
            <p>General questions, feedback or complaints.</p>
          </div>
        </aside>

        <section className="contact-form-panel">
          <h2>Send a message</h2>

          {success && (
            <div className="form-feedback form-success" role="status">
              Your message has been received. We will get back to you.
            </div>
          )}

          {error && (
            <div className="form-feedback form-error" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-field">
              <label htmlFor="contact-name">Full name *</label>
              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                required
                value={form.name}
                onChange={(event) => updateField('name', event.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">Email address *</label>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                required
                value={form.email}
                onChange={(event) => updateField('email', event.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-phone">Phone number</label>
              <input
                id="contact-phone"
                type="tel"
                autoComplete="tel"
                value={form.phone}
                onChange={(event) => updateField('phone', event.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject">Subject *</label>
              <input
                id="contact-subject"
                type="text"
                required
                value={form.subject}
                onChange={(event) => updateField('subject', event.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Your message *</label>
              <textarea
                id="contact-message"
                rows={6}
                required
                value={form.message}
                onChange={(event) => updateField('message', event.target.value)}
              />
            </div>

            <button type="submit" className="button-primary contact-submit" disabled={loading}>
              {loading ? 'Sending message...' : 'Send message'}
            </button>
          </form>
        </section>
      </div>
    </div>
  )
}
