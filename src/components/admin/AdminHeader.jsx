import { Menu, X, User, LogOut, Settings, LayoutDashboard, ChevronDown } from 'lucide-react';
import { useContext, useState } from 'react';
import { context } from '../../context/AppContext'
import { Link, useNavigate } from 'react-router-dom';
import { token } from '../../helpers/GetToken'
import Button from '../shared/StyledButton';
import LoginButton from '../shared/LoginButton';
const AdminHeader = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const [activeLink, setActiveLink] = useState('/');
    const navigate = useNavigate();
    const data = useContext(context)
    const navLinks = [
        { path: '/', label: 'Home' },
        { path: '/about', label: 'About' },
        { path: '/products', label: 'Products' },
        { path: '/cart', label: 'Cart' },
        { path: '/contact', label: 'Contact' },
    ];
    // const defaultUser = {a
    //     name: 'Admin User',
    //     email: 'admin@example.com',
    //     photoUrl: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=200',
    // };
    // services/Logout.js
    const handleLogout = (navigate, setUser) => {
        localStorage.clear();
        setUser(null);
        navigate('/login');
    };

    const currentUser = data.user || null;

    return (
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center space-x-8">
                        <Link to="/" className="flex items-center space-x-3 group">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center transform group-hover:scale-105 transition-transform duration-200">
                                <span className="text-white font-bold text-xl">E</span>
                            </div>
                            <span className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
                                ERP System
                            </span>
                        </Link>

                        <div className="hidden md:flex items-center space-x-1">
                            {navLinks.map((link) => (
                                <li style={{ listStyleType: 'none' }} key={link.path} onClick={(e) => {
                                    e.preventDefault();
                                    setActiveLink(link.path);
                                }} >
                                    <Link
                                        to={link.path}

                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${activeLink === link.path
                                            ? 'bg-blue-50 text-blue-700'
                                            : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                                            }`}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center space-x-4">
                        <div className="relative hidden md:block">
                            {currentUser ? (
                                <button
                                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                                    className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors duration-200 group"
                                >
                                    {console.log('fk', currentUser)}
                                    <img
                                        src={currentUser.profile_image_url && `http://localhost:8000/${currentUser.profile_image_url}`}
                                        alt={currentUser && currentUser.name}
                                        className="w-9 h-9 rounded-full object-cover ring-2 ring-gray-200 group-hover:ring-blue-500 transition-all duration-200"
                                    />
                                    <div className="text-left">
                                        <div className="text-sm font-medium text-gray-900">{currentUser.full_name}</div>
                                        <div className="text-xs text-gray-500">{currentUser.email}</div>
                                    </div>
                                    <ChevronDown
                                        className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isUserMenuOpen ? 'rotate-180' : ''
                                            }`}
                                    />
                                </button>) : (
                                <div><Link to='/login'>
                                    {/* <button type="button" class="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2 cursor-pointer">Sign In</button> */}
                                    {/* <Button text={'Login'}/> */}
                                    <LoginButton />
                                </Link></div>
                            )}

                            {isUserMenuOpen && (
                                <>
                                    <div
                                        className="fixed inset-0 z-10"
                                        onClick={() => setIsUserMenuOpen(false)}
                                    />
                                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-20 animate-in fade-in slide-in-from-top-2 duration-200">
                                        <div className="px-4 py-3 border-b border-gray-100">
                                            <p className="text-sm font-medium text-gray-900">{currentUser && currentUser.name}</p>
                                            <p className="text-xs text-gray-500 truncate">{currentUser && currentUser.email}</p>
                                        </div>
                                        <div className="py-2">
                                            <a
                                                href="#"
                                                className="flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-150"
                                            >
                                                <LayoutDashboard className="w-4 h-4 text-gray-400" />
                                                <span>Dashboard</span>
                                            </a>
                                            <Link
                                                to="/profile"
                                                className="flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-150"
                                            >
                                                <User className="w-4 h-4 text-gray-400" />
                                                <span>Profile</span>
                                            </Link>
                                            <Link
                                                to='settings'
                                                className="flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-150"
                                            >
                                                <Settings className="w-4 h-4 text-gray-400" />
                                                <span>Settings</span>
                                            </Link>
                                        </div>
                                        <div className="border-t border-gray-100 pt-2" >
                                            <a
                                                href="#"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    handleLogout(navigate, data.setUser);
                                                }}
                                                className="flex items-center space-x-3 px-4 py-2 rounded-lg text-sm text-red-600 hover:bg-red-50 transition-colors duration-150"
                                            >
                                                <LogOut className="w-4 h-4" />
                                                <span>Sign out</span>
                                            </a>

                                        </div>
                                    </div>
                                </>
                            )}
                        </div>

                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors duration-200"
                        >
                            {isMobileMenuOpen ? (
                                <X className="w-6 h-6" />
                            ) : (
                                <Menu className="w-6 h-6" />
                            )}
                        </button>
                    </div>
                </div>

                {isMobileMenuOpen && (
                    <div className="md:hidden py-4 border-t border-gray-200 animate-in slide-in-from-top duration-200">
                        <div className="flex flex-col space-y-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setActiveLink(link.path);
                                        setIsMobileMenuOpen(false);
                                    }}
                                    className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-200 ${activeLink === link.path
                                        ? 'bg-blue-50 text-blue-700'
                                        : 'text-gray-600 hover:bg-gray-50'
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>

                        <div className="mt-4 pt-4 border-t border-gray-200">
                            <div className="flex items-center space-x-3 px-4 py-2">
                                <img
                                    src={currentUser.photoUrl && currentUser.photoUrl}
                                    alt={currentUser.name && currentUser.name}
                                    className="w-10 h-10 rounded-full object-cover ring-2 ring-gray-200"
                                />
                                <div>
                                    <div className="text-sm font-medium text-gray-900">{currentUser && currentUser.name}</div>
                                    <div className="text-xs text-gray-500">{currentUser && currentUser.email}</div>
                                </div>
                            </div>
                            <div className="mt-3 flex flex-col space-y-1 px-2">
                                <a
                                    href="#"
                                    className="flex items-center space-x-3 px-4 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-150"
                                >
                                    <LayoutDashboard className="w-4 h-4 text-gray-400" />
                                    <span>Dashboard</span>
                                </a>
                                <a
                                    href="#"
                                    className="flex items-center space-x-3 px-4 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-150"
                                >
                                    <User className="w-4 h-4 text-gray-400" />
                                    <span>Profile</span>
                                </a>
                                <a
                                    href="#"
                                    className="flex items-center space-x-3 px-4 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-150"
                                >
                                    <Settings className="w-4 h-4 text-gray-400" />
                                    <span>Settings</span>
                                </a>
                                <a
                                    href="#"


                                    className="flex items-center space-x-3 px-4 py-2 rounded-lg text-sm text-red-600 hover:bg-red-50 transition-colors duration-150"
                                >
                                    <LogOut className="w-4 h-4" />
                                    <span>Sign out</span>
                                </a>
                            </div>
                        </div>
                    </div>
                )}
            </nav>
        </header >
    );
};

export default AdminHeader;
