import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import type { LetterDraft } from '../types/letter'

const maxImageSize = 5 * 1024 * 1024

const themes = [
  { id: 'library', label: 'Old library', detail: 'Warm parchment' },
  { id: 'moonlit', label: 'Moonlit ink', detail: 'Cool ivory' },
  { id: 'pressed-flower', label: 'Pressed flower', detail: 'Dusty rose' },
] as const

const envelopes = [
  { id: 'oxblood', label: 'Oxblood' },
  { id: 'moss', label: 'Moss' },
  { id: 'ink', label: 'Midnight' },
] as const

type FieldErrors = Partial<
  Record<'senderName' | 'recipientName' | 'message' | 'image', string>
>

export function CreateLetterPage() {
  const [draft, setDraft] = useState<LetterDraft>({
    senderName: '',
    recipientName: '',
    title: '',
    message: '',
    themeId: themes[0].id,
  })
  const [envelopeId, setEnvelopeId] = useState<string>(envelopes[0].id)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [imagePreview, setImagePreview] = useState<string>()
  const [isReady, setIsReady] = useState(false)
  const [peanutFound, setPeanutFound] = useState(false)

  useEffect(() => {
    if (imagePreview) return () => URL.revokeObjectURL(imagePreview)
  }, [imagePreview])

  function updateDraft<Key extends keyof LetterDraft>(
    key: Key,
    value: LetterDraft[Key],
  ) {
    setDraft((current) => ({ ...current, [key]: value }))
    setIsReady(false)
    if (key in errors) {
      setErrors((current) => ({ ...current, [key]: undefined }))
    }
  }

  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setErrors((current) => ({
        ...current,
        image: 'Choose an image file to add to your letter.',
      }))
      event.currentTarget.value = ''
      return
    }

    if (file.size > maxImageSize) {
      setErrors((current) => ({
        ...current,
        image: 'That image is a little large. Choose one under 5 MB.',
      }))
      event.currentTarget.value = ''
      return
    }

    setDraft((current) => ({ ...current, image: file }))
    setImagePreview(URL.createObjectURL(file))
    setErrors((current) => ({ ...current, image: undefined }))
    setIsReady(false)
    event.currentTarget.value = ''
  }

  function validateDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors: FieldErrors = {}

    if (!draft.senderName.trim()) {
      nextErrors.senderName = 'Add your name so they know who wrote this.'
    }
    if (!draft.recipientName.trim()) {
      nextErrors.recipientName = 'Add the name of the person receiving this.'
    }
    if (!draft.message.trim()) {
      nextErrors.message = 'Every letter needs a few words from you.'
    }

    setErrors(nextErrors)
    setIsReady(Object.keys(nextErrors).length === 0)
  }

  const selectedTheme =
    themes.find((theme) => theme.id === draft.themeId) ?? themes[0]

  return (
    <section className="editor-page" aria-labelledby="editor-heading">
      <div className="editor-heading">
        <div>
          <p className="eyebrow"><span aria-hidden="true">✦</span> The writing desk</p>
          <h1 id="editor-heading">A letter, by hand.</h1>
          <p className="editor-intro">
            Settle in, find the right words, and send a little piece of yourself.
          </p>
        </div>
        <div className="desk-stamp" aria-label="Made to be kept">
          <span>MADE</span>
          <span>TO BE</span>
          <span>KEPT</span>
        </div>
      </div>

      <div className="editor-layout">
        <form className="editor-form" onSubmit={validateDraft} noValidate>
          <div className="form-section">
            <div className="section-title">
              <span className="section-number">01</span>
              <h2>Address the letter</h2>
            </div>
            <div className="field-grid">
              <label className="field">
                <span>From</span>
                <input
                  autoComplete="name"
                  aria-invalid={Boolean(errors.senderName)}
                  aria-describedby={errors.senderName ? 'sender-error' : undefined}
                  onChange={(event) => updateDraft('senderName', event.target.value)}
                  placeholder="Your name"
                  value={draft.senderName}
                />
                {errors.senderName && (
                  <small className="field-error" id="sender-error">{errors.senderName}</small>
                )}
              </label>
              <label className="field">
                <span>To</span>
                <input
                  aria-invalid={Boolean(errors.recipientName)}
                  aria-describedby={errors.recipientName ? 'recipient-error' : undefined}
                  onChange={(event) => updateDraft('recipientName', event.target.value)}
                  placeholder="Their name"
                  value={draft.recipientName}
                />
                {errors.recipientName && (
                  <small className="field-error" id="recipient-error">{errors.recipientName}</small>
                )}
              </label>
            </div>
          </div>

          <div className="form-section">
            <div className="section-title">
              <span className="section-number">02</span>
              <h2>Find your words</h2>
            </div>
            <label className="field">
              <span>Title <em>optional</em></span>
              <input
                onChange={(event) => updateDraft('title', event.target.value)}
                placeholder="A small heading for your note"
                value={draft.title}
              />
            </label>
            <label className="field">
              <span>Your message</span>
              <textarea
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
                onChange={(event) => updateDraft('message', event.target.value)}
                placeholder="Dear you..."
                rows={5}
                value={draft.message}
              />
              {errors.message && (
                <small className="field-error" id="message-error">{errors.message}</small>
              )}
            </label>
          </div>

          <div className="form-section">
            <div className="section-title">
              <span className="section-number">03</span>
              <h2>Dress it for the post</h2>
            </div>
            <fieldset className="choice-group">
              <legend>Paper &amp; ink</legend>
              <div className="choice-row">
                {themes.map((theme) => (
                  <button
                    aria-pressed={draft.themeId === theme.id}
                    className={`theme-choice theme-choice--${theme.id}`}
                    key={theme.id}
                    onClick={() => updateDraft('themeId', theme.id)}
                    type="button"
                  >
                    <span className="theme-swatch" aria-hidden="true" />
                    <span>
                      <strong>{theme.label}</strong>
                      <small>{theme.detail}</small>
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset className="choice-group envelope-choices">
              <legend>Envelope</legend>
              <div className="choice-row">
                {envelopes.map((envelope) => (
                  <button
                    aria-pressed={envelopeId === envelope.id}
                    className={`envelope-choice envelope-choice--${envelope.id}`}
                    key={envelope.id}
                    onClick={() => {
                      setEnvelopeId(envelope.id)
                      setIsReady(false)
                    }}
                    type="button"
                  >
                    <span className="envelope-choice__icon" aria-hidden="true" />
                    {envelope.label}
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="image-picker">
              <div>
                <span className="image-picker__label">Add a photograph <em>optional</em></span>
                <small>One image, up to 5 MB</small>
              </div>
              <label className="pixel-button pixel-button--quiet" htmlFor="letter-image">
                {draft.image ? 'Change image' : 'Choose image'}
              </label>
              <input
                accept="image/*"
                className="visually-hidden"
                id="letter-image"
                onChange={handleImageChange}
                type="file"
              />
              {draft.image && (
                <div className="selected-image">
                  <span>{draft.image.name}</span>
                  <button
                    aria-label="Remove image"
                    onClick={() => {
                      setDraft((current) => ({ ...current, image: undefined }))
                      setImagePreview(undefined)
                      setIsReady(false)
                    }}
                    type="button"
                  >
                    Remove
                  </button>
                </div>
              )}
              {errors.image && <small className="field-error">{errors.image}</small>}
            </div>
          </div>

          <div className="form-actions">
            <button className="pixel-button pixel-button--primary" type="submit">
              Check the letter <span aria-hidden="true">↗</span>
            </button>
            <p aria-live="polite" className={isReady ? 'form-status form-status--ready' : 'form-status'}>
              {isReady
                ? 'Your draft is ready for its next step. It has not been shared.'
                : 'A quiet moment is all you need.'}
            </p>
          </div>
        </form>

        <aside className="preview-panel" aria-label="Live letter preview">
          <div className="preview-heading">
            <div>
              <p className="eyebrow">On your desk</p>
              <h2>The finished post</h2>
            </div>
            <span className="live-indicator"><i /> LIVE</span>
          </div>

          <div className={`envelope-scene envelope-scene--${envelopeId}`}>
            <div className="envelope-back" aria-hidden="true" />
            <article className={`letter-preview letter-preview--${selectedTheme.id}`}>
              <div className="letter-preview__ornament" aria-hidden="true">✦ &nbsp; ✦ &nbsp; ✦</div>
              <p className="letter-preview__recipient">
                For <span>{draft.recipientName.trim() || 'someone dear'}</span>
              </p>
              {imagePreview && (
                <img
                  alt="Selected photograph for the letter"
                  className="letter-preview__image"
                  src={imagePreview}
                />
              )}
              <h3>{draft.title?.trim() || 'A note from the heart'}</h3>
              <p className="letter-preview__message">
                {draft.message.trim() || 'Your words will find their place here...'}
              </p>
              <div className="letter-preview__signature">
                <span>With affection,</span>
                <strong>{draft.senderName.trim() || 'your name'}</strong>
              </div>
              <span className="letter-preview__theme">{selectedTheme.label}</span>
            </article>
            <div className="envelope-seal" aria-hidden="true">✦</div>
            <button
              aria-label={peanutFound ? 'Peanut easter egg found' : 'Find the tiny peanut easter egg'}
              className="peanut-secret"
              onClick={() => setPeanutFound((found) => !found)}
              title="A tiny desk-side secret"
              type="button"
            >
              🥜
            </button>
          </div>
          <p aria-live="polite" className={`peanut-note${peanutFound ? ' peanut-note--found' : ''}`}>
            {peanutFound ? 'A pocket-sized snack for the long journey.' : 'Psst... some post travels with a snack.'}
          </p>
          <p className="preview-footnote">
            A little texture, a little ink, and something worth keeping.
          </p>
        </aside>
      </div>
    </section>
  )
}
