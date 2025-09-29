import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const roles = [
  {
    key: 'student',
    title: "I'm a Student",
    description: 'Join polls, submit answers, and see live results as they happen.'
  },
  {
    key: 'teacher',
    title: "I'm a Teacher",
    description: 'Create and manage polls, track student responses, and view real-time analytics.'
  }
]

export default function App() {
  const [selectedRole, setSelectedRole] = useState('student')
  const navigate = useNavigate()

  function handleCardClick(roleKey) {
    setSelectedRole(roleKey)
  }

  function handleCardKeyDown(e, roleKey) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      setSelectedRole(roleKey)
    }
  }

  function handleContinue() {
    if (!selectedRole) return
    navigate(`/${selectedRole}`)
  }

  return (
    <div className="landing-page">
      <div className="landing-shell">
        <div className="landing-badge">✨ Intervue Poll</div>
        <div className="landing-card">
          <h1 className="landing-title">
            Welcome to the <span>Live Polling System</span>
          </h1>
          <p className="landing-subtitle">
            Please select the role that best describes you to begin using the live polling system
          </p>

          <div className="role-grid">
            {roles.map(role => (
              <button
                type="button"
                key={role.key}
                className={`role-card ${selectedRole === role.key ? 'active' : ''}`}
                onClick={() => handleCardClick(role.key)}
                onKeyDown={(e) => handleCardKeyDown(e, role.key)}
                aria-pressed={selectedRole === role.key}
                tabIndex={0}
              >
                <h2>{role.title}</h2>
                <p>{role.description}</p>
              </button>
            ))}
          </div>

          <button className="btn landing-continue" onClick={handleContinue} disabled={!selectedRole}>
            Continue
          </button>
        </div>
      </div>
    </div>
  )
}