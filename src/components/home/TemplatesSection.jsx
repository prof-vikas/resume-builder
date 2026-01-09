import { Link } from 'react-router-dom'
import professionalImg from '../../assets/templates/professional.png'
import modernImg from '../../assets/templates/modern.png'
import biodataImg from '../../assets/templates/biodata.png'

const templates = [
  {
    key: 'professional',
    title: 'Professional Resume',
    desc: 'Best for IT, corporate and experienced professionals',
    image: professionalImg
  },
  {
    key: 'modern',
    title: 'Modern Resume',
    desc: 'Clean, stylish layout for modern roles',
    image: modernImg
  },
  {
    key: 'biodata',
    title: 'Marriage Biodata',
    desc: 'Traditional Indian biodata format',
    image: biodataImg,
    comingSoon: true
  }
]

export default function TemplatesSection() {
  return (
    <section id="templates" style={styles.section}>
      <h2 style={styles.heading}>Resume Templates</h2>
      <p style={styles.subheading}>
        Choose a template and start building instantly
      </p>

      <div style={styles.grid}>
        {templates.map((tpl) => (
          <div key={tpl.key} style={styles.card}>
            <img
              src={tpl.image}
              alt={tpl.title}
              style={styles.image}
            />

            <div style={styles.body}>
              <h3>{tpl.title}</h3>
              <p>{tpl.desc}</p>

              {!tpl.comingSoon ? (
                <Link
                  to={`/builder`}
                  state={{ templateKey: tpl.key }}
                  style={styles.button}
                >
                  Use Template
                </Link>
              ) : (
                <span style={styles.comingSoon}>
                  Coming Soon
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

const styles = {
  section: {
    padding: '80px 20px',
    background: '#ffffff'
  },
  heading: {
    textAlign: 'center',
    fontSize: 32
  },
  subheading: {
    textAlign: 'center',
    color: '#555',
    marginTop: 8
  },
  grid: {
    marginTop: 40,
    display: 'grid',
    gridTemplateColumns:
      window.innerWidth < 768
        ? '1fr'
        : 'repeat(3, 1fr)',
    gap: 30
  },
  card: {
    border: '1px solid #eee',
    borderRadius: 12,
    overflow: 'hidden',
    background: '#fff',
    boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
    transition: 'transform 0.3s ease'
  },
  image: {
    width: '100%',
    height: 260,
    objectFit: 'cover',
    borderBottom: '1px solid #eee'
  },
  body: {
    padding: 20,
    display: 'flex',
    flexDirection: 'column',
    gap: 10
  },
  button: {
    marginTop: 10,
    padding: '10px 16px',
    background: '#2563eb',
    color: '#fff',
    borderRadius: 8,
    textDecoration: 'none',
    textAlign: 'center',
    fontWeight: 600
  },
  comingSoon: {
    marginTop: 12,
    color: '#999',
    fontStyle: 'italic'
  }
}
