import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import ResumeForm from '../resume/ResumeForm'
import { defaultResume } from '../resume/resumeScheme'
import { saveResume } from '../services/resumeService'
import { useAuth } from '../context/AuthContext'
import { templates } from '../templates'
import TemplateSelector from '../components/TemplateSelector'
import { PDFDownloadLink } from '@react-pdf/renderer'

export default function Builder() {
  const [resume, setResume] = useState(defaultResume)
  const { user } = useAuth()
  const location = useLocation()

  const [templateKey, setTemplateKey] = useState('professional')
  const SelectedPreview = templates[templateKey].Preview
  const SelectedPdf = templates[templateKey].Pdf

 useEffect(() => {
  if (location.state?.templateKey) {
    setTemplateKey(location.state.templateKey)
  }
}, [location.state])

  const handleSave = async () => {
    if (!user) {
      alert('Please login first')
      return
    }
    await saveResume(user.uid, resume)
    alert('Resume saved successfully')
  }

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 20
      }}
    >
      {/* LEFT SIDE – FORM */}
      <div>
        <TemplateSelector
          selected={templateKey}
          onChange={setTemplateKey}
        />

        <ResumeForm resume={resume} setResume={setResume} />

        <button onClick={handleSave} style={{ marginTop: 10 }}>
          Save Resume
        </button>

        <PDFDownloadLink
          document={<SelectedPdf resume={resume} />}
          fileName="resume.pdf"
        >
          {({ loading }) =>
            loading ? 'Preparing PDF...' : 'Download PDF'
          }
        </PDFDownloadLink>
      </div>

      {/* RIGHT SIDE – PREVIEW */}
      <SelectedPreview resume={resume} />
    </div>
  )
}
