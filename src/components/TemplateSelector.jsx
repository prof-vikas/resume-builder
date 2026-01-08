import { templates } from '../templates'

export default function TemplateSelector({ selected, onChange }) {
  return (
    <select value={selected} onChange={(e) => onChange(e.target.value)}>
      {Object.entries(templates).map(([key, t]) => (
        <option key={key} value={key}>
          {t.label}
        </option>
      ))}
    </select>
  )
}
