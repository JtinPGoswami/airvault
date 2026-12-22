import { NavLink, Link } from 'react-router-dom'
import { MapPin, Phone, Mail } from 'lucide-react'

const Footer = () => {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="bg-slate-950 text-slate-300">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">

                {/* Brand */}
                <div>
                    <Link to="/" className="text-2xl font-extrabold text-white">
                        Air<span className="text-blue-500">Vault</span>
                    </Link>

                    <p className="mt-4 text-sm leading-7 text-slate-400">
                        Your trusted source for residential, commercial and industrial
                        HVAC spare parts and refrigeration supplies.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="mb-5 text-lg font-semibold text-white">
                        Quick Links
                    </h3>

                    <ul className="space-y-3 text-sm">
                        {[
                            { name: 'Home', path: '/' },
                            { name: 'Products', path: '/products' },
                            { name: 'About Us', path: '/about' },
                            { name: 'Contact', path: '/contact' },
                        ].map((link) => (
                            <li key={link.path}>
                                <NavLink
                                    to={link.path}
                                    className={({ isActive }) =>
                                        `transition-colors hover:text-blue-400 ${isActive ? 'text-slate-500' : 'text-slate-300'
                                        }`
                                    }
                                >
                                    {link.name}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact Information */}
                <div>
                    <h3 className="mb-5 text-lg font-semibold text-white">
                        Contact Us
                    </h3>

                    <ul className="space-y-4 text-sm">
                        <li className="flex items-start gap-3">
                            <MapPin size={18} className="mt-1 shrink-0 text-blue-500" />
                            <span>
                                Guildford, NSW 2161,
                                <br />
                                Australia
                            </span>
                        </li>

                        <li className="flex items-center gap-3">
                            <Phone size={18} className="shrink-0 text-blue-500" />
                            <span>Phone details to be confirmed</span>
                        </li>

                        <li className="flex items-center gap-3">
                            <Mail size={18} className="shrink-0 text-blue-500" />
                            <span>Email details to be confirmed</span>
                        </li>
                    </ul>
                </div>

                {/* Business Details */}
                <div>
                    <h3 className="mb-5 text-lg font-semibold text-white">
                        Business Details
                    </h3>

                    <p className="text-sm leading-7 text-slate-400">
                        Advanced Air Parts Pty Ltd
                        <br />
                        Guildford, NSW 2161
                        <br />
                        Australia
                    </p>

                    <p className="mt-3 text-sm text-slate-400">
                        ABN: To be confirmed
                    </p>
                </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-slate-800">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-center text-xs text-slate-500 sm:px-6 md:flex-row lg:px-8">
                    <p>
                        © {currentYear} Advanced Air Parts Pty Ltd. All rights reserved.
                    </p>

                    <p>Powered by AirVault</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
