export interface ContactFormData {
  name: string
  phone: string
  email: string
  description: string
}

export interface ContactFormErrors {
  name?: string
  phone?: string
  email?: string
  description?: string
}

export interface ContactFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit?: (data: ContactFormData) => void
  onClear?: () => void
  initialData?: Partial<ContactFormData>
  className?: string
}
