import ProfessionalPreview from './professional/Preview'
import ProfessionalPdf from './professional/Pdf'

import ModernPreview from './modern/Preview'
import ModernPdf from './modern/Pdf'

export const templates = {
  professional: {
    label: 'Professional Resume',
    Preview: ProfessionalPreview,
    Pdf: ProfessionalPdf
  },
  modern: {
    label: 'Modern Resume',
    Preview: ModernPreview,
    Pdf: ModernPdf
  }
}
