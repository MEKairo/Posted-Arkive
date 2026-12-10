import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import type { LetterDraft } from '../types/letter'

const maxImageSize = 5 * 1024 * 1024

const themes = [
  { id: 'parchment', label: 'Parchment' },
  { id: 'lilac', label: 'Lilac' },
  { id: 'rose', label: 'Rose' },
] as const

const envelopes = [
  { id: 'berry', label: 'Berry' },
  { id: 'blue', label: 'Blue' },
  { id: 'moss', label: 'Moss' },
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
      setErrors((current) => ({ ...current, image: 'Choose an image file.' }))
      event.currentTarget.value = ''
      return
    }

    if (file.size > maxImageSize) {
      setErrors((current) => ({
        ...current,
        image: 'Image must be 5 MB or smaller.',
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

    if (!draft.senderName.trim()) nextErrors.senderName = 'Enter a sender name.'
    if (!draft.recipientName.trim()) {
      nextErrors.recipientName = 'Enter a recipient name.'
    }
    if (!draft.message.trim()) nextErrors.message = 'Enter a message.'

    setErrors(nextErrors)
    setIsReady(Object.keys(nextErrors).length === 0)
  }

  return (
    <section className="editor-page" aria-labelledby="editor-heading">
      <h1 id="editor-heading">Write a letter</h1>

      <div className="editor-layout">
        <form className="editor-form pixel-frame" onSubmit={validateDraft} noValidate>
          <div className="field-pair">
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
                <span className="field-error" id="sender-error">
                  {errors.senderName}
                </span>
              )}
            </label>

            <label className="field">
              <span>To</span>
              <input
                aria-invalid={Boolean(errors.recipientName)}
                aria-describedby={
                  errors.recipientName ? 'recipient-error' : undefined
                }
                onChange={(event) =>
                  updateDraft('recipientName', event.target.value)
                }
                placeholder="Their name"
                value={draft.recipientName}
              />
              {errors.recipientName && (
                <span className="field-error" id="recipient-error">
                  {errors.recipientName}
                </span>
              )}
            </label>
          </div>

          <label className="field">
            <span>Title</span>
            <input
              onChange={(event) => updateDraft('title', event.target.value)}
              placeholder="Title"
              value={draft.title}
            />
          </label>

          <label className="field">
            <span>Message</span>
            <textarea
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'message-error' : undefined}
              onChange={(event) => updateDraft('message', event.target.value)}
              placeholder="Write your letter"
              rows={7}
              value={draft.message}
            />
            {errors.message && (
              <span className="field-error" id="message-error">
                {errors.message}
              </span>
            )}
          </label>

          <fieldset className="style-options">
            <legend>Paper</legend>
            <div className="option-row">
              {themes.map((theme) => (
                <button
                  aria-label={theme.label}
                  aria-pressed={draft.themeId === theme.id}
                  className={`paper-option paper-option--${theme.id}`}
                  key={theme.id}
                  onClick={() => updateDraft('themeId', theme.id)}
                  title={theme.label}
                  type="button"
                >
                  <span className="sr-only">{theme.label}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="style-options">
            <legend>Envelope</legend>
            <div className="option-row">
              {envelopes.map((envelope) => (
                <button
                  aria-label={envelope.label}
                  aria-pressed={envelopeId === envelope.id}
                  className={`envelope-option envelope-option--${envelope.id}`}
                  key={envelope.id}
                  onClick={() => {
                    setEnvelopeId(envelope.id)
                    setIsReady(false)
                  }}
                  title={envelope.label}
                  type="button"
                >
                  <span className="sr-only">{envelope.label}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <div className="image-picker">
            <label className="pixel-button pixel-button--quiet" htmlFor="letter-image">
              {draft.image ? 'Change image' : 'Add image'}
            </label>
            <input
              accept="image/*"
              className="sr-only"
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
                    setErrors((current) => ({ ...current, image: undefined }))
                    setIsReady(false)
                  }}
                  type="button"
                >
                  Remove
                </button>
              </div>
            )}
            {errors.image && <span className="field-error">{errors.image}</span>}
          </div>

          <div className="form-actions">
            <button className="pixel-button pixel-button--primary" type="submit">
              Review letter
            </button>
            {isReady && (
              <span aria-live="polite" className="form-status">
                Ready for the next step.
              </span>
            )}
          </div>
        </form>

        <aside className="preview-panel" aria-label="Letter preview">
          <h2>Preview</h2>
          <div className={`preview-stage envelope-${envelopeId}`}>
            <svg
              aria-hidden="true"
              className="pixel-scene"
              preserveAspectRatio="xMidYMid slice"
              shapeRendering="crispEdges"
              viewBox="0 0 320 280"
            >
              <rect width="320" height="280" fill="#19172e" />
              <rect x="28" y="34" width="4" height="4" fill="#f3d37c" />
              <rect x="72" y="68" width="4" height="4" fill="#d6b9ff" />
              <rect x="194" y="48" width="4" height="4" fill="#f3d37c" />
              <rect x="282" y="88" width="4" height="4" fill="#d6b9ff" />
              <path
                d="M270 28h24v8h8v24h-8v8h-24v-8h-8V36h8z"
                fill="#f3c96d"
              />
              <path d="M0 190h40v-8h32v8h24v-8h32v8h40v-8h32v8h24v-8h32v8h32v90H0z" fill="#28244a" />
              <path d="M0 220h32v-8h24v8h40v-8h24v8h32v-8h32v8h24v-8h32v8h48v60H0z" fill="#211e3d" />
              <path
                className="envelope-outline"
                d="M36 145h8v-8h232v8h8v8h8v91h-8v8H44v-8h-8v-8h-8v-83h8z"
              />
              <path className="envelope-base" d="M40 153h240v78H40z" />
              <path className="envelope-fold" d="M40 153h240L160 224z" />
              <path className="envelope-flap" d="M40 153h240l-8 8h-8l-8 8h-8l-8 8h-8l-8 8h-8l-8 8h-8l-8 8h-8l-8 8h-8l-8-8h-8l-8-8h-8l-8-8h-8l-8-8h-8l-8-8h-8l-8-8h-8z" />
              <path className="envelope-ribbon" d="M148 210h24v8h8v16h-8v8h-24v-8h-8v-16h8z" />
            </svg>

            <article className={`preview-paper paper-${draft.themeId}`}>
              {draft.recipientName.trim() && (
                <p className="preview-recipient">
                  To {draft.recipientName.trim()}
                </p>
              )}
              {imagePreview && (
                <img
                  alt="Selected for the letter"
                  className="preview-image"
                  src={imagePreview}
                />
              )}
              {draft.title?.trim() && <h3>{draft.title.trim()}</h3>}
              {draft.message.trim() && (
                <p className="preview-message">{draft.message.trim()}</p>
              )}
              {draft.senderName.trim() && (
                <p className="preview-sender">{draft.senderName.trim()}</p>
              )}
            </article>

            <span className="peanut-pixel" role="img" aria-label="Peanut easter egg">
              <svg
                aria-hidden="true"
                shapeRendering="crispEdges"
                viewBox="0 0 16 16"
              >
                <path
                  d="M5 1h5v1h2v2h2v4h-1v2h1v3h-2v2H6v-1H4v-2H2V9h1V6H2V3h2V2h1z"
                  fill="#382014"
                />
                <path
                  d="M6 2h3v1h2v2h2v3h-1v2h1v3h-2v1H7v-1H5v-2H3v-2h1V6H3V4h2V3h1z"
                  fill="#d79c45"
                />
                <path d="M6 4h2v2H6zM9 10h2v2H9z" fill="#f0c66d" />
              </svg>
            </span>
          </div>
        </aside>
      </div>
    </section>
  )
}
