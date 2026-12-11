import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { Search, ChevronDown, Menu, X, Leaf, Home } from 'lucide-react';

interface HeaderProps {
    onOpenQuoteModal: () => void;
    onOpenSearchModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenQuoteModal, onOpenSearchModal }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeNav, setActiveNav] = useState('Home');
    const [isProductsDropdownOpen, setIsProductsDropdownOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { name: 'Home', href: '#' },
        { name: 'About Us', href: '#about' },
        { name: 'Products', href: '#products', hasDropdown: true },
        { name: 'Quality', href: '#quality' },
        { name: 'Global Markets', href: '#global-markets' },
        { name: 'Our Process', href: '#process' },
        { name: 'Contact', href: '#contact' },
    ];

    const productCategories = [
        'Dry Red Chilli',
        'Turmeric Powder & Finger',
        'Black Pepper',
        'Cumin Seeds',
        'Coriander Seeds',
        'Moringa Powder',
        'Curry Leaf Powder',
        'Millets & Grains',
        'Fresh Coconuts',
        'Banana Leaf'
    ];

    return (
        <header className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md transition-all duration-300 ${isScrolled ? 'shadow-md py-2.5 border-b border-emerald-100' : 'py-3.5 border-b border-emerald-100/80'
            }`}>
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between gap-4">

                    {/* Left: Logo */}
                    <Logo />

                    {/* Navigation Links (Desktop) */}
                    <nav className="hidden xl:flex items-center gap-1.5 text-[14px] font-semibold text-slate-700 bg-slate-50/90 px-2 py-1.5 rounded-full border border-slate-200/70">
                        {navItems.map((item) => (
                            <div key={item.name} className="relative group">
                                {item.hasDropdown ? (
                                    <button
                                        type="button"
                                        onClick={() => setIsProductsDropdownOpen(!isProductsDropdownOpen)}
                                        onMouseEnter={() => setIsProductsDropdownOpen(true)}
                                        className={`flex items-center gap-1 rounded-full px-3.5 py-1.5 transition-all duration-200 ${activeNav === item.name
                                                ? 'bg-spizena-green-600 text-white font-bold shadow-sm'
                                                : 'hover:bg-spizena-green-50 hover:text-spizena-green-700'
                                            }`}
                                    >
                                        {item.name}
                                        <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180 opacity-75" />
                                    </button>
                                ) : (
                                    <a
                                        href={item.href}
                                        onClick={() => setActiveNav(item.name)}
                                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-all duration-200 ${activeNav === item.name
                                                ? 'bg-spizena-green-600 text-white font-bold shadow-sm'
                                                : 'hover:bg-spizena-green-50 hover:text-spizena-green-700'
                                            }`}
                                    >
                                        {item.name === 'Home' && <Home className="w-3.5 h-3.5" aria-hidden="true" />}
                                        {item.name}
                                    </a>
                                )}

                                {/* Dropdown Menu for Products */}
                                {item.hasDropdown && (
                                    <div
                                        onMouseLeave={() => setIsProductsDropdownOpen(false)}
                                        className={`absolute top-full left-0 mt-1 w-64 bg-white rounded-2xl shadow-xl border border-emerald-100 py-3 transition-all duration-200 ${isProductsDropdownOpen
                                                ? 'opacity-100 visible translate-y-1'
                                                : 'opacity-0 invisible translate-y-3'
                                            }`}
                                    >
                                        <div className="px-4 py-2 border-b border-emerald-50 text-xs font-bold text-spizena-green-600 uppercase tracking-wider">
                                            Product Portfolio
                                        </div>
                                        {productCategories.map((prod) => (
                                            <a
                                                key={prod}
                                                href="#products"
                                                onClick={() => setIsProductsDropdownOpen(false)}
                                                className="block px-4 py-2 text-sm text-slate-700 hover:bg-spizena-green-50 hover:text-spizena-green-700 font-medium transition-colors"
                                            >
                                                {prod}
                                            </a>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </nav>

                    {/* Right Actions: Search + Get a Quote + Handwritten Badge */}
                    <div className="hidden lg:flex items-center gap-3">
                        {/* Search Icon */}
                        <button
                            type="button"
                            onClick={onOpenSearchModal}
                            className="w-10 h-10 rounded-full border border-emerald-200 bg-white flex items-center justify-center text-spizena-green-700 hover:text-spizena-green-800 hover:border-spizena-yellow-400 hover:bg-spizena-green-50 transition-all shadow-sm"
                            title="Search Spices & Products"
                            aria-label="Search Spices & Products"
                        >
                            <Search className="w-4 h-4" />
                        </button>

                        {/* Get a Quote Button */}
                        <button
                            type="button"
                            onClick={onOpenQuoteModal}
                            className="bg-gradient-to-r from-spizena-green-600 to-spizena-green-700 text-white px-5 py-2.5 rounded-full font-bold text-sm hover:from-spizena-green-500 hover:to-spizena-green-600 hover:shadow-green-glow hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2 border border-spizena-yellow-400/40 motion-reduce:transform-none"
                        >
                            <span>Get a Quote</span>
                            <span className="text-base leading-none text-spizena-yellow-400">→</span>
                        </button>

                        {/* Handwritten Script Badge (Far Right) */}
                        <div className="hidden 2xl:flex flex-col items-end leading-tight text-spizena-blue-900 ml-2 font-script text-lg select-none">
                            <span className="text-slate-800 font-semibold tracking-wide">Indian Goodness</span>
                            <span className="text-slate-700">for a Healthier</span>
                            <div className="relative flex items-center gap-1 font-bold text-spizena-green-600">
                                <span>World</span>
                                <Leaf className="w-4 h-4 text-spizena-green-500 rotate-45 inline-block" />
                                {/* Green curved underline accent */}
                                <svg className="absolute -bottom-1 left-0 w-full h-2 text-spizena-green-500" viewBox="0 0 100 20" fill="none">
                                    <path d="M 0 10 Q 50 18 100 8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Mobile Menu Toggle Button */}
                    <div className="flex xl:hidden items-center gap-2">
                        <button
                            type="button"
                            onClick={onOpenSearchModal}
                            aria-label="Search Products"
                            className="w-9 h-9 rounded-full border border-emerald-200 flex items-center justify-center text-spizena-green-700"
                        >
                            <Search className="w-4 h-4" />
                        </button>
                        <button
                            type="button"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label="Toggle Menu"
                            className="p-2 text-slate-700 hover:text-spizena-green-600 focus:outline-none"
                        >
                            {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Drawer Navigation */}
            {isMobileMenuOpen && (
                <div className="xl:hidden bg-white border-t border-emerald-100 shadow-xl px-4 pt-3 pb-6 space-y-2 animate-fadeIn">
                    {navItems.map((item) => (
                        <a
                            key={item.name}
                            href={item.href}
                            onClick={() => {
                                setActiveNav(item.name);
                                setIsMobileMenuOpen(false);
                            }}
                            className={`block py-2.5 px-3 rounded-xl text-base font-semibold transition-colors ${activeNav === item.name
                                    ? 'bg-spizena-green-600 text-white'
                                    : 'text-slate-700 hover:bg-spizena-green-50 hover:text-spizena-green-700'
                                }`}
                        >
                            {item.name}
                        </a>
                    ))}
                    <div className="pt-2 flex flex-col gap-3">
                        <button
                            type="button"
                            onClick={() => {
                                setIsMobileMenuOpen(false);
                                onOpenQuoteModal();
                            }}
                            className="w-full bg-gradient-to-r from-spizena-green-600 to-spizena-green-700 text-white py-3 rounded-full font-bold text-center shadow-md flex items-center justify-center gap-2"
                        >
                            <span>Get a Quote</span>
                            <span className="text-spizena-yellow-400">→</span>
                        </button>
                    </div>
                </div>
            )}
        </header>
    );
};
