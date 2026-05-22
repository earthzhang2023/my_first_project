import { useState, FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'

const Profile: React.FC = () => {
  const { user, logout, updateProfile, changePassword } = useAuth()
  const navigate = useNavigate()

  const [newUsername, setNewUsername] = useState('')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [usernameSuccess, setUsernameSuccess] = useState('')
  const [passwordSuccess, setPasswordSuccess] = useState('')
  const [usernameError, setUsernameError] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [isUpdatingUsername, setIsUpdatingUsername] = useState(false)
  const [isChangingPassword, setIsChangingPassword] = useState(false)

  const handleUsernameUpdate = async (e: FormEvent) => {
    e.preventDefault()
    setUsernameError('')
    setUsernameSuccess('')

    if (!newUsername.trim()) {
      setUsernameError('Username is required')
      return
    }

    if (newUsername.length < 3) {
      setUsernameError('Username must be at least 3 characters')
      return
    }

    setIsUpdatingUsername(true)
    try {
      await updateProfile(newUsername.trim())
      setUsernameSuccess('Username updated successfully')
      setNewUsername('')
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to update username'
      setUsernameError(message)
    } finally {
      setIsUpdatingUsername(false)
    }
  }

  const handlePasswordChange = async (e: FormEvent) => {
    e.preventDefault()
    setPasswordError('')
    setPasswordSuccess('')

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError('Please fill in all fields')
      return
    }

    if (newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters')
      return
    }

    if (newPassword !== confirmPassword) {
      setPasswordError('Passwords do not match')
      return
    }

    setIsChangingPassword(true)
    try {
      await changePassword(currentPassword, newPassword)
      setPasswordSuccess('Password changed successfully')
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to change password'
      setPasswordError(message)
    } finally {
      setIsChangingPassword(false)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-todo-bg">
      <header className="bg-white border-b border-todo-border shadow-sm">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-xl font-bold text-primary-600">Todo App</h1>
            <button
              onClick={() => navigate('/dashboard')}
              className="text-sm text-todo-muted hover:text-todo-text transition-colors"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold text-todo-text mb-4">Profile Information</h2>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-todo-muted mb-1">Username</label>
                <p className="text-lg text-todo-text">{user?.username}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-todo-muted mb-1">Member since</label>
                <p className="text-todo-text">
                  {user?.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'}
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <h2 className="text-xl font-semibold text-todo-text mb-4">Change Username</h2>
            {usernameSuccess && (
              <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-lg text-sm">
                {usernameSuccess}
              </div>
            )}
            {usernameError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                {usernameError}
              </div>
            )}
            <form onSubmit={handleUsernameUpdate} className="space-y-4">
              <div>
                <label htmlFor="newUsername" className="block text-sm font-medium text-todo-muted mb-1">
                  New Username
                </label>
                <input
                  id="newUsername"
                  type="text"
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  className="input-field"
                  placeholder="Enter new username"
                />
              </div>
              <button
                type="submit"
                className="btn-primary"
                disabled={isUpdatingUsername}
              >
                {isUpdatingUsername ? 'Updating...' : 'Update Username'}
              </button>
            </form>
          </div>

          <div className="card">
            <h2 className="text-xl font-semibold text-todo-text mb-4">Change Password</h2>
            {passwordSuccess && (
              <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-lg text-sm">
                {passwordSuccess}
              </div>
            )}
            {passwordError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                {passwordError}
              </div>
            )}
            <form onSubmit={handlePasswordChange} className="space-y-4">
              <div>
                <label htmlFor="currentPassword" className="block text-sm font-medium text-todo-muted mb-1">
                  Current Password
                </label>
                <input
                  id="currentPassword"
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="input-field"
                  placeholder="Enter current password"
                />
              </div>
              <div>
                <label htmlFor="newPassword" className="block text-sm font-medium text-todo-muted mb-1">
                  New Password
                </label>
                <input
                  id="newPassword"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="input-field"
                  placeholder="Enter new password"
                />
              </div>
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-todo-muted mb-1">
                  Confirm New Password
                </label>
                <input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="input-field"
                  placeholder="Confirm new password"
                />
              </div>
              <button
                type="submit"
                className="btn-primary"
                disabled={isChangingPassword}
              >
                {isChangingPassword ? 'Changing...' : 'Change Password'}
              </button>
            </form>
          </div>

          <div className="card border-red-200">
            <h2 className="text-xl font-semibold text-red-600 mb-4">Danger Zone</h2>
            <button onClick={handleLogout} className="btn-danger">
              Logout
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Profile
