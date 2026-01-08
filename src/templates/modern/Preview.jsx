export default function ModernPreview({ resume }) {
  const { personal } = resume

  return (
    <div style={{ background: '#fff', padding: 20 }}>
      <h2 style={{ color: '#2563eb' }}>
        {personal.fullName || 'Your Name'}
      </h2>

      <p>{personal.email}</p>
      <p>{personal.phone}</p>

      <hr />

      <h4>Profile</h4>
      <p>{personal.summary}</p>
    </div>
  )
}
