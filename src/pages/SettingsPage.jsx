// src/pages/SettingsPage.jsx
import { useContext } from "react";
import { context } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
    Settings,
    Moon,
    Sun,
    LogOut,
    User,
    Bell,
    Shield,
    Palette,
    Globe,
    ChevronRight,
} from "lucide-react";
import UserCountry from "../helpers/UserCountry";

function SettingsPage() {
    const { theme, setTheme, user, setUser, language, changeLanguage } = useContext(context);
    const navigate = useNavigate();
    const { t } = useTranslation();
    const isDark = theme === "dark";

    const handleLogout = () => {
        localStorage.removeItem("token");
        setUser(null);
        navigate("/login");
    };

    const settingSections = [
        {
            title: t("appearance"),
            icon: Palette,
            settings: [
                {
                    id: "theme",
                    label: t("themeMode"),
                    description: t("themeDesc"),
                    type: "toggle",
                },
            ],
        },
        {
            title: t("account"),
            icon: User,
            settings: [
                {
                    id: "profile",
                    label: t("profileSettings"),
                    description: t("personalInfo"),
                    type: "link",
                },
            ],
        },
        {
            title: t("privacySecurity"),
            icon: Shield,
            settings: [
                {
                    id: "privacy",
                    label: t("privacy"),
                    description: t("privacyDesc"),
                    type: "link",
                },
                {
                    id: "security",
                    label: t("security"),
                    description: t("securityDesc"),
                    type: "link",
                },
            ],
        },
        {
            title: t("preferences"),
            icon: Globe,
            settings: [
                {
                    id: "language",
                    label: t("language"),
                    description: language === "en" ? "English (US)" : "Azərbaycan dili",
                    type: "select",
                },
                {
                    id: "region",
                    label: t("region"),
                    description: t("regionDesc"),
                    type: "link",
                },
            ],
        },
    ];

    return (
        <div
            className={`min-h-screen transition-colors duration-300 ${isDark ? "bg-slate-900" : "bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100"
                }`}
        >
            <div
                className={`border-b transition-colors duration-300 ${isDark ? "bg-slate-800 border-slate-700" : "bg-gradient-to-r from-blue-600 to-blue-700 border-blue-800"
                    }`}
            >
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                    <div className="flex items-center gap-4">
                        <div
                            className={`p-3 rounded-2xl shadow-lg ${isDark ? "bg-blue-600" : "bg-white/20 backdrop-blur-sm"
                                }`}
                        >
                            <Settings className="w-9 h-9 text-white" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-bold text-white mb-1">{t("settings")}</h1>
                            <p className={`text-sm ${isDark ? "text-slate-300" : "text-blue-100"}`}>
                                {t("customizeExperience")}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="space-y-6">
                    {settingSections.map((section, i) => (
                        <div
                            key={i}
                            className={`rounded-2xl shadow-lg overflow-hidden transition-colors duration-300 ${isDark ? "bg-slate-800 border border-slate-700" : "bg-white border border-slate-200"
                                }`}
                        >
                            <div
                                className={`px-6 py-4 border-b transition-colors duration-300 ${isDark ? "bg-slate-750 border-slate-700" : "bg-slate-50 border-slate-200"
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <section.icon
                                        className={`w-5 h-5 ${isDark ? "text-blue-400" : "text-blue-600"}`}
                                    />
                                    <h2
                                        className={`text-lg font-bold ${isDark ? "text-slate-100" : "text-slate-800"
                                            }`}
                                    >
                                        {section.title}
                                    </h2>
                                </div>
                            </div>

                            <div className="divide-y divide-slate-200 dark:divide-slate-700">
                                {section.settings.map((setting, j) => (
                                    <div
                                        key={j}
                                        className={`px-6 py-5 transition-colors duration-200 ${isDark ? "hover:bg-slate-750" : "hover:bg-slate-50"
                                            }`}
                                    >
                                        {setting.type === "toggle" && setting.id === "theme" ? (
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-4">
                                                    <div
                                                        className={`p-3 rounded-xl ${isDark ? "bg-slate-700" : "bg-blue-50"
                                                            }`}
                                                    >
                                                        {isDark ? (
                                                            <Moon className="w-6 h-6 text-blue-400" />
                                                        ) : (
                                                            <Sun className="w-6 h-6 text-amber-500" />
                                                        )}
                                                    </div>
                                                    <div>
                                                        <h3
                                                            className={`font-semibold mb-0.5 ${isDark ? "text-slate-100" : "text-slate-800"
                                                                }`}
                                                        >
                                                            {setting.label}
                                                        </h3>
                                                        <p
                                                            className={`text-sm ${isDark ? "text-slate-400" : "text-slate-500"
                                                                }`}
                                                        >
                                                            {setting.description}
                                                        </p>
                                                    </div>
                                                </div>

                                                <button
                                                    onClick={() => setTheme(isDark ? "light" : "dark")}
                                                    className="relative inline-flex items-center cursor-pointer group"
                                                >
                                                    <input
                                                        type="checkbox"
                                                        checked={isDark}
                                                        onChange={() => setTheme(isDark ? "light" : "dark")}
                                                        className="sr-only peer"
                                                    />
                                                    <div
                                                        className={`w-16 h-8 rounded-full transition-colors duration-300 ${isDark ? "bg-blue-600" : "bg-slate-300"
                                                            } relative`}
                                                    >
                                                        <div
                                                            className={`absolute top-1 left-1 bg-white rounded-full h-6 w-6 transition-transform duration-300 ${isDark ? "translate-x-8" : "translate-x-0"
                                                                }`}
                                                        ></div>
                                                    </div>
                                                </button>
                                            </div>
                                        ) : setting.type === "select" && setting.id === "language" ? (
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <h3
                                                        className={`font-semibold mb-0.5 ${isDark ? "text-slate-100" : "text-slate-800"
                                                            }`}
                                                    >
                                                        {setting.label}
                                                    </h3>
                                                    <p
                                                        className={`text-sm ${isDark ? "text-slate-400" : "text-slate-500"
                                                            }`}
                                                    >
                                                        {setting.description}
                                                    </p>
                                                </div>
                                                <select
                                                    value={language}
                                                    onChange={(e) => changeLanguage(e.target.value)}
                                                    className={`rounded-lg px-3 py-2 border ${isDark
                                                        ? "bg-slate-700 text-slate-200 border-slate-600"
                                                        : "bg-white text-slate-800 border-slate-300"
                                                        }`}
                                                >
                                                    <option value="en">English</option>
                                                    <option value="az">Azərbaycan dili</option>
                                                </select>
                                            </div>
                                        ) : (
                                            <button
                                                className="w-full flex items-center justify-between group cursor-pointer"
                                                onClick={() => {
                                                    if (setting.id === "profile") navigate("/profile");
                                                }}
                                            >                        <div className="flex items-center gap-4">
                                                    {setting.icon && (
                                                        <div
                                                            className={`p-3 rounded-xl ${isDark ? "bg-slate-700" : "bg-slate-100"
                                                                }`}
                                                        >
                                                            <setting.icon
                                                                className={`w-6 h-6 ${isDark ? "text-slate-400" : "text-slate-600"
                                                                    }`}
                                                            />
                                                        </div>
                                                    )}
                                                    <div className="text-left">
                                                        <h3
                                                            className={`font-semibold mb-0.5 ${isDark
                                                                ? "text-slate-100 group-hover:text-blue-400"
                                                                : "text-slate-800 group-hover:text-blue-600"
                                                                }`}
                                                        >
                                                            {setting.label}
                                                        </h3>
                                                        <p
                                                            className={`text-sm ${isDark ? "text-slate-400" : "text-slate-500"
                                                                }`}
                                                        >
                                                            {setting.description}
                                                        </p>
                                                    </div>
                                                </div>
                                                {setting.id !== 'region' &&
                                                    <ChevronRight
                                                        className={`w-5 h-5 ${isDark
                                                            ? "text-slate-500 group-hover:text-blue-400"
                                                            : "text-slate-400 group-hover:text-blue-600"
                                                            }`}
                                                    />}
                                                {setting.id === 'region' &&
                                                    <UserCountry />
                                                }
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}

                    <div
                        className={`rounded-2xl shadow-lg overflow-hidden ${isDark ? "bg-slate-800 border border-slate-700" : "bg-white border border-slate-200"
                            }`}
                    >
                        <div
                            className={`px-6 py-4 border-b ${isDark ? "bg-slate-750 border-slate-700" : "bg-slate-50 border-slate-200"
                                }`}
                        >
                            <div className="flex items-center gap-3">
                                <LogOut className={`w-5 h-5 ${isDark ? "text-red-400" : "text-red-600"}`} />
                                <h2
                                    className={`text-lg font-bold ${isDark ? "text-slate-100" : "text-slate-800"
                                        }`}
                                >
                                    {t("session")}
                                </h2>
                            </div>
                        </div>

                        <div className="p-6">
                            <button
                                onClick={handleLogout}
                                className={`w-full rounded-xl font-semibold px-6 py-4 flex items-center justify-center gap-3 shadow-lg ${isDark
                                    ? "bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white"
                                    : "bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white"
                                    }`}
                            >
                                <LogOut className="w-5 h-5" />
                                {t("logout")}
                            </button>
                            <p
                                className={`text-center text-sm mt-4 ${isDark ? "text-slate-400" : "text-slate-500"
                                    }`}
                            >
                                {t("logoutDesc")}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SettingsPage;
