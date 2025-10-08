import { useContext } from "react"
import { context } from "../context/AppContext"
import Switch from "../helpers/SwitchButton"
import Button from "../helpers/LogoutButton"

function SettingsPage() {
    const { theme, setTheme } = useContext(context)
    const isDark = theme == 'dark'
    return (
        <div className={`flex-1 min-h-100 ${theme == 'dark' ? 'bg-black' : 'bg-amber-50'}`}>
            <h1 className={`text-2xl py-5 ${isDark ? 'text-amber-500' : 'text-cyan-900'} `}>Settings Page</h1>
            <div className="flex flex-row gap-10 justify-center items-center">
                <Switch setToggle={() => setTheme(theme == 'dark' ? 'ligth' : 'dark')} toggle={theme} />
                <div>
                    <h3>Mode </h3>
                    <strong className={`${isDark ? 'text-amber-400' : 'text-cyan-950'}`}>{theme == 'dark' ? 'DARK' : 'LIGHT'}</strong>
                </div>
            </div>
            <div className="flex justify-center my-5">
                <Button contextText={'Logout'} />
            </div>
        </div>
    )
}

export default SettingsPage
