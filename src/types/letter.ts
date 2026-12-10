export interface LetterDraft {
  senderName: string
  recipientName: string
  title?: string
  message: string
  image?: File
  themeId: string
}

export interface PublishedLetter {
  id: string
  ownerId: string
  senderName: string
  recipientName: string
  title?: string
  message: string
  imagePath: string | null
  themeId: string
  createdAt: Date
}

export interface SavedLetter extends Omit<PublishedLetter, 'ownerId'> {
  originalLetterId: string
  savedAt: Date
}
