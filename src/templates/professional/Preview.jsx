export default function ProfessionalPreview({ resume }) {
  const { personal, experience, education, skills } = resume

  return (
    <div
      style={{
        background: '#ffffff',
        padding: 24,
        minHeight: '100%',
        fontFamily: 'Arial, sans-serif'
      }}
    >
      {/* HEADER */}
      <div style={{ marginBottom: 16 }}>
        <h2 style={{ margin: 0 }}>
          {personal.fullName || 'Your Name'}
        </h2>
        <p style={{ margin: '4px 0' }}>
          {personal.email} {personal.phone && `| ${personal.phone}`}
        </p>
        <p style={{ margin: 0, color: '#555' }}>
          {personal.location}
        </p>
      </div>

      <hr />

      {/* SUMMARY */}
      {personal.summary && (
        <section style={{ marginTop: 16 }}>
          <h4>Professional Summary</h4>
          <p>{personal.summary}</p>
        </section>
      )}

      {/* EXPERIENCE */}
      {experience?.length > 0 && (
        <section style={{ marginTop: 16 }}>
          <h4>Experience</h4>
          {experience.map((exp, index) => (
            <div key={index} style={{ marginBottom: 8 }}>
              <strong>{exp.role}</strong>
              <div>{exp.company}</div>
              <small>{exp.duration}</small>
              <p>{exp.description}</p>
            </div>
          ))}
        </section>
      )}

      {/* EDUCATION */}
      {education?.length > 0 && (
        <section style={{ marginTop: 16 }}>
          <h4>Education</h4>
          {education.map((edu, index) => (
            <div key={index}>
              <strong>{edu.degree}</strong>
              <div>{edu.institute}</div>
              <small>{edu.year}</small>
            </div>
          ))}
        </section>
      )}

      {/* SKILLS */}
      {skills && (
        <section style={{ marginTop: 16 }}>
          <h4>Skills</h4>
          <p>{skills}</p>
        </section>
      )}
    </div>
  )
}
