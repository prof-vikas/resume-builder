export default function ResumeForm({ resume, setResume }) {
  const handleChange = (e) => {
    setResume({
      ...resume,
      personal: {
        ...resume.personal,
        [e.target.name]: e.target.value
      }
    })
  }

  return (
    <div>
      <h3>Personal Information</h3>

      <input
        name="fullName"
        placeholder="Full Name"
        value={resume.personal.fullName}
        onChange={handleChange}
      />

      <input
        name="email"
        placeholder="Email"
        value={resume.personal.email}
        onChange={handleChange}
      />

      <input
        name="phone"
        placeholder="Phone"
        value={resume.personal.phone}
        onChange={handleChange}
      />

      <textarea
        name="summary"
        placeholder="Professional Summary"
        value={resume.personal.summary}
        onChange={handleChange}
      />
    </div>
  )
}
