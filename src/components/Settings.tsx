import './Settings.css'

interface SettingsProps {
  autoSave: boolean
  onAutoSaveChange: (value: boolean) => void
  onClose: () => void
}

function Settings({ autoSave, onAutoSaveChange, onClose }: SettingsProps) {
  return (
    <div className="settings">
      <div className="settings-header">
        <h2>Settings</h2>
        <button className="close-btn" onClick={onClose}>×</button>
      </div>
      <div className="settings-content">
        <div className="setting-item">
          <label>
            <input
              type="checkbox"
              checked={autoSave}
              onChange={(e) => onAutoSaveChange(e.target.checked)}
            />
            <span>Auto-save tasks</span>
          </label>
        </div>
      </div>
    </div>
  )
}

export default Settings
