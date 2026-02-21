'use client'

import { useState } from 'react'
import { Save, Shield, Bell, Palette, Users, Lock, Eye, EyeOff } from 'lucide-react'

interface SettingsSectionProps {
  icon: React.ReactNode
  title: string
  description: string
  children: React.ReactNode
}

function SettingsSection({ icon, title, description, children }: SettingsSectionProps) {
  return (
    <div className="card">
      <div className="flex items-start space-x-4 mb-6">
        <div className="p-3 bg-slate-100 dark:bg-slate-700 rounded-lg text-primary">
          {icon}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">{description}</p>
        </div>
      </div>
      {children}
    </div>
  )
}

export default function SettingsPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [settings, setSettings] = useState({
    companyName: 'Your Brand',
    email: 'john@example.com',
    apiKey: '••••••••••••••••',
    darkMode: true,
    emailNotifications: true,
    weeklyDigest: true,
    mentionAlerts: true,
  })

  const handleChange = (key: string, value: any) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Settings</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">Manage your account and platform settings</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Settings Navigation */}
        <div className="card h-fit">
          <nav className="space-y-2">
            {[
              { label: 'Account', icon: Users },
              { label: 'Security', icon: Shield },
              { label: 'Notifications', icon: Bell },
              { label: 'Appearance', icon: Palette },
            ].map((item) => (
              <a
                key={item.label}
                href="#"
                className="flex items-center space-x-3 px-4 py-3 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                <item.icon size={18} />
                <span className="font-medium">{item.label}</span>
              </a>
            ))}
          </nav>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Account Settings */}
          <SettingsSection
            icon={<Users size={24} />}
            title="Account Settings"
            description="Manage your account information"
          >
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                  Company Name
                </label>
                <input
                  type="text"
                  value={settings.companyName}
                  onChange={(e) => handleChange('companyName', e.target.value)}
                  className="input-base w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={settings.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="input-base w-full"
                />
              </div>
              <button className="btn-primary">Save Changes</button>
            </div>
          </SettingsSection>

          {/* Security Settings */}
          <SettingsSection
            icon={<Shield size={24} />}
            title="Security"
            description="Manage your security and API access"
          >
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                  API Key
                </label>
                <div className="flex items-center space-x-2">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={settings.apiKey}
                    disabled
                    className="input-base flex-1"
                  />
                  <button
                    onClick={() => setShowPassword(!showPassword)}
                    className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>
              <button className="text-primary text-sm font-semibold hover:text-secondary">
                Regenerate API Key
              </button>
            </div>
          </SettingsSection>

          {/* Notification Settings */}
          <SettingsSection
            icon={<Bell size={24} />}
            title="Notifications"
            description="Control how you receive notifications"
          >
            <div className="space-y-4">
              {[
                { key: 'emailNotifications', label: 'Email Notifications' },
                { key: 'weeklyDigest', label: 'Weekly Digest' },
                { key: 'mentionAlerts', label: 'Mention Alerts' },
              ].map((item) => (
                <label key={item.key} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings[item.key as keyof typeof settings] as boolean}
                    onChange={(e) => handleChange(item.key, e.target.checked)}
                    className="w-4 h-4 rounded"
                  />
                  <span className="text-slate-900 dark:text-white font-medium">{item.label}</span>
                </label>
              ))}
            </div>
          </SettingsSection>

          {/* Appearance Settings */}
          <SettingsSection
            icon={<Palette size={24} />}
            title="Appearance"
            description="Customize your dashboard appearance"
          >
            <div className="space-y-4">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.darkMode}
                  onChange={(e) => handleChange('darkMode', e.target.checked)}
                  className="w-4 h-4 rounded"
                />
                <span className="text-slate-900 dark:text-white font-medium">Dark Mode</span>
              </label>
              <div>
                <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                  Primary Color
                </label>
                <div className="flex items-center space-x-3">
                  <input type="color" defaultValue="#2563eb" className="w-12 h-12 rounded cursor-pointer" />
                  <span className="text-slate-600 dark:text-slate-400">#2563eb</span>
                </div>
              </div>
            </div>
          </SettingsSection>
        </div>
      </div>
    </div>
  )
}
