import { useContext } from "react"
import { context } from "../context/AppContext"
import { Settings, Moon, Sun, LogOut, User, Bell, Shield, Palette, Globe, ChevronRight } from 'lucide-react';
import { useNavigate } from "react-router-dom";

function SettingsPage() {
    const { theme, setTheme,user,setUser } = useContext(context)
    const navigate = useNavigate()
    const isDark = theme === 'dark';

        const handleLogout = () => {
        localStorage.removeItem('token');
        setUser(null);

        navigate('/login');
    };

    const settingSections = [
        {
            title: 'Appearance',
            icon: Palette,
            settings: [
                {
                    id: 'theme',
                    label: 'Theme Mode',
                    description: 'Choose between light and dark mode',
                    type: 'toggle'
                }
            ]
        },
        {
            title: 'Account',
            icon: User,
            settings: [
                {
                    id: 'profile',
                    label: 'Profile Settings',
                    description: 'Manage your personal information',
                    type: 'link'
                },
                {
                    id: 'notifications',
                    label: 'Notifications',
                    description: 'Configure notification preferences',
                    type: 'link',
                    icon: Bell
                }
            ]
        },
        {
            title: 'Privacy & Security',
            icon: Shield,
            settings: [
                {
                    id: 'privacy',
                    label: 'Privacy Settings',
                    description: 'Control your data and privacy',
                    type: 'link'
                },
                {
                    id: 'security',
                    label: 'Security',
                    description: 'Password and authentication settings',
                    type: 'link'
                }
            ]
        },
        {
            title: 'Preferences',
            icon: Globe,
            settings: [
                {
                    id: 'language',
                    label: 'Language',
                    description: 'English (US)',
                    type: 'link'
                },
                {
                    id: 'region',
                    label: 'Region',
                    description: 'United States',
                    type: 'link'
                }
            ]
        }
    ];

    return (
        <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-slate-900' : 'bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100'}`}>
            <div className={`border-b transition-colors duration-300 ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-gradient-to-r from-blue-600 to-blue-700 border-blue-800'}`}>
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                    <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-2xl shadow-lg ${isDark ? 'bg-blue-600' : 'bg-white/20 backdrop-blur-sm'}`}>
                            <Settings className={`w-9 h-9 ${isDark ? 'text-white' : 'text-white'}`} />
                        </div>
                        <div>
                            <h1 className="text-4xl font-bold text-white mb-1">Settings</h1>
                            <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-blue-100'}`}>
                                Customize your experience and preferences
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="space-y-6">
                    {settingSections.map((section, sectionIndex) => (
                        <div key={sectionIndex} className={`rounded-2xl shadow-lg overflow-hidden transition-colors duration-300 ${isDark ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-slate-200'}`}>
                            <div className={`px-6 py-4 border-b transition-colors duration-300 ${isDark ? 'bg-slate-750 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                                <div className="flex items-center gap-3">
                                    <section.icon className={`w-5 h-5 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                                    <h2 className={`text-lg font-bold ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
                                        {section.title}
                                    </h2>
                                </div>
                            </div>

                            <div className="divide-y divide-slate-200 dark:divide-slate-700">
                                {section.settings.map((setting, settingIndex) => (
                                    <div key={settingIndex} className={`px-6 py-5 transition-colors duration-200 ${isDark ? 'hover:bg-slate-750' : 'hover:bg-slate-50'}`}>
                                        {setting.type === 'toggle' && setting.id === 'theme' ? (
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-4">
                                                    <div className={`p-3 rounded-xl transition-colors duration-300 ${isDark ? 'bg-slate-700' : 'bg-blue-50'}`}>
                                                        {isDark ? (
                                                            <Moon className="w-6 h-6 text-blue-400" />
                                                        ) : (
                                                            <Sun className="w-6 h-6 text-amber-500" />
                                                        )}
                                                    </div>
                                                    <div>
                                                        <h3 className={`font-semibold mb-0.5 ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
                                                            {setting.label}
                                                        </h3>
                                                        <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                                                            {setting.description}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-4">
                                                    <div className={`px-4 py-2 rounded-lg font-semibold text-sm transition-colors duration-300 ${isDark ? 'bg-slate-700 text-blue-400' : 'bg-blue-50 text-blue-700'}`}>
                                                        {isDark ? 'DARK' : 'LIGHT'}
                                                    </div>
                                                    <button
                                                        onClick={() => setTheme(isDark ? 'light' : 'dark')}
                                                        className="relative inline-flex items-center cursor-pointer group"
                                                    >
                                                        <input
                                                            type="checkbox"
                                                            checked={isDark}
                                                            onChange={() => setTheme(isDark ? 'light' : 'dark')}
                                                            className="sr-only peer"
                                                        />
                                                        <div className={`w-16 h-8 rounded-full transition-colors duration-300 ${isDark ? 'bg-blue-600' : 'bg-slate-300'} peer-focus:ring-4 ${isDark ? 'peer-focus:ring-blue-600/20' : 'peer-focus:ring-blue-500/20'} relative`}>
                                                            <div className={`absolute top-1 left-1 bg-white rounded-full h-6 w-6 transition-transform duration-300 shadow-lg ${isDark ? 'translate-x-8' : 'translate-x-0'}`}></div>
                                                        </div>
                                                    </button>
                                                </div>
                                            </div>
                                        ) : (
                                            <button className="w-full flex items-center justify-between group">
                                                <div className="flex items-center gap-4">
                                                    {setting.icon && (
                                                        <div className={`p-3 rounded-xl transition-colors duration-300 ${isDark ? 'bg-slate-700' : 'bg-slate-100'}`}>
                                                            <setting.icon className={`w-6 h-6 ${isDark ? 'text-slate-400' : 'text-slate-600'}`} />
                                                        </div>
                                                    )}
                                                    <div className="text-left">
                                                        <h3 className={`font-semibold mb-0.5 transition-colors duration-300 ${isDark ? 'text-slate-100 group-hover:text-blue-400' : 'text-slate-800 group-hover:text-blue-600'}`}>
                                                            {setting.label}
                                                        </h3>
                                                        <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                                                            {setting.description}
                                                        </p>
                                                    </div>
                                                </div>
                                                <ChevronRight className={`w-5 h-5 transition-all duration-300 group-hover:translate-x-1 ${isDark ? 'text-slate-500 group-hover:text-blue-400' : 'text-slate-400 group-hover:text-blue-600'}`} />
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}

                    <div className={`rounded-2xl shadow-lg overflow-hidden transition-colors duration-300 ${isDark ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-slate-200'}`}>
                        <div className={`px-6 py-4 border-b transition-colors duration-300 ${isDark ? 'bg-slate-750 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                            <div className="flex items-center gap-3">
                                <LogOut className={`w-5 h-5 ${isDark ? 'text-red-400' : 'text-red-600'}`} />
                                <h2 className={`text-lg font-bold ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
                                    Session
                                </h2>
                            </div>
                        </div>

                        <div className="p-6">
                            <button
                                onClick={handleLogout}
                                className={`w-full rounded-xl font-semibold px-6 py-4 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 shadow-lg ${isDark ? 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white shadow-red-600/30' : 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white shadow-red-600/30'}`}
                            >
                                <LogOut className="w-5 h-5" />
                                Logout
                            </button>
                            <p className={`text-center text-sm mt-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                                You will be logged out of your account
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>)
}

export default SettingsPage
