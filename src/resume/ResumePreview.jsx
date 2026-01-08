export default function ResumePreview({ resume }) {
  const { personal } = resume

  return (
    <div style={{ background: '#fff', padding: 20 }}>
      <h2>{personal.fullName || 'Your Name'}</h2>
      <p>{personal.email}</p>
      <p>{personal.phone}</p>

      <hr />

      <h4>Summary</h4>
      <p>{personal.summary}</p>
    </div>
  )
}
