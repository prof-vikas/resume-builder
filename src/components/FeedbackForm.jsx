import { useState } from 'react'
import { submitFeedback } from '../services/feedbackService'
import { useAuth } from '../context/AuthContext'
import Toast from './Toast'
import { useNavigate } from 'react-router-dom'


export default function FeedbackForm() {
    const { user } = useAuth()
    const navigate = useNavigate()

    const [message, setMessage] = useState('')
    const [type, setType] = useState('feedback')
    const [loading, setLoading] = useState(false)
    const [toast, setToast] = useState(null)

    const handleSubmit = async () => {
        if (!message.trim()) {
            setToast({ type: 'error', message: 'Please enter a message' })
            return
        }

        try {
            setLoading(true)
            await submitFeedback(user, { message, type })
            setMessage('')
            setToast({ type: 'success', message: 'Feedback submitted successfully' })
            setTimeout(() => {
                navigate('/history', {
                    state: { openTab: 'feedback' }
                })
            }, 1200)
        } catch {
            setToast({ type: 'error', message: 'Submission failed. Try again.' })
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <div style={styles.form}>
                {/* Type */}
                <div style={styles.field}>
                    <label style={styles.label}>Category</label>
                    <select
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        style={styles.select}
                    >
                        <option value="feedback">General Feedback</option>
                        <option value="bug">Bug / Issue</option>
                        <option value="collaboration">Collaboration</option>
                    </select>
                </div>

                {/* Message */}
                <div style={styles.field}>
                    <label style={styles.label}>Message</label>
                    <textarea
                        rows={4}
                        placeholder="Describe your feedback or issue..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        style={styles.textarea}
                    />
                </div>

                {/* Action */}
                <button
                    onClick={handleSubmit}
                    disabled={loading}
                    style={{
                        ...styles.button,
                        opacity: loading ? 0.7 : 1
                    }}
                >
                    {loading ? 'Submitting…' : 'Submit Feedback'}
                </button>
            </div>

            {toast && (
                <Toast
                    type={toast.type}
                    message={toast.message}
                    onClose={() => setToast(null)}
                />
            )}
        </>
    )
}
const styles = {
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
        marginTop: 16
    },
    field: {
        display: 'flex',
        flexDirection: 'column',
        gap: 6
    },
    label: {
        fontSize: 13,
        fontWeight: 600,
        color: '#374151'
    },
    select: {
        padding: '10px 12px',
        borderRadius: 8,
        border: '1px solid #d1d5db',
        fontSize: 14,
        outline: 'none'
    },
    textarea: {
        padding: '12px',
        borderRadius: 8,
        border: '1px solid #d1d5db',
        fontSize: 14,
        resize: 'vertical',
        outline: 'none'
    },
    button: {
        marginTop: 8,
        padding: '12px',
        background: '#2563eb',
        color: '#fff',
        fontWeight: 600,
        borderRadius: 10,
        border: 'none',
        cursor: 'pointer'
    }
}
