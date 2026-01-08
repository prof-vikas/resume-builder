import { PDFDownloadLink } from '@react-pdf/renderer'
import ProfessionalResumePDF from './ProfessionalResumePDF'

export default function PdfDownloadButton({ resume }) {
  return (
    <PDFDownloadLink
      document={<ProfessionalResumePDF resume={resume} />}
      fileName="resume.pdf"
    >
      {({ loading }) =>
        loading ? 'Preparing document...' : 'Download PDF'
      }
    </PDFDownloadLink>
  )
}
