
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'

const navigationLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
]

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const linkClasses = ({ isActive }) =>
        `text-sm font-medium transition-colors hover:text-blue-600 ${isActive ? 'text-blue-600' : 'text-slate-700'
        }`

    return (
        <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white">
            <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between px-5 py-4 sm:px-6 lg:px-8">

                {/* Logo */}
                <Link to="/" className="text-2xl font-extrabold tracking-tight text-slate-900">
                    Air<span className="text-blue-600">Vault</span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden items-center gap-8 md:flex">
                    {navigationLinks.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            className={linkClasses}
                        >
                            {link.name}
                        </NavLink>
                    ))}
                </nav>

                {/* Desktop Contact */}
                <div className="hidden w-32 shrink-0 justify-end md:flex">
                    <a
                        href="tel:+61200000000"
                        aria-label="Call Us"
                        className="group flex h-11 w-11 items-center justify-center gap-0 overflow-hidden rounded-full bg-blue-600 text-white shadow-sm transition-[width,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:w-32 hover:gap-2 hover:bg-blue-700 hover:shadow-md"
                    >
                        <Phone size={19} className="shrink-0" />

                        <span className="max-w-0 translate-x-2 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-[max-width,opacity,transform] duration-400 ease-out group-hover:max-w-20 group-hover:translate-x-0 group-hover:opacity-100">
                            Call Us
                        </span>
                    </a>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    type="button"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="rounded-lg p-2 text-slate-800 hover:bg-slate-100 md:hidden"
                    aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={isMenuOpen}
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Navigation */}
            {isMenuOpen && (
                <nav className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
                    <div className="flex flex-col gap-4">
                        {navigationLinks.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                onClick={() => setIsMenuOpen(false)}
                                className={linkClasses}
                            >
                                {link.name}
                            </NavLink>
                        ))}

                        <a
                            href="tel:+61200000000"
                            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white"
                        >
                            <Phone size={16} />
                            Call Us
                        </a>
                    </div>
                </nav>
            )}
        </header>
    )
}

export default Header
