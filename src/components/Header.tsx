import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const Header: React.FC = () => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

	return (
		<header className="bg-white/95 backdrop-blur-sm fixed w-full top-0 z-50 border-b border-gray-100">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex justify-between items-center h-16">
					<Link to="/" className="flex items-center space-x-2">
						<div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-lg flex items-center justify-center">
							<span className="text-white font-bold text-sm">W</span>
						</div>
						<span className="text-xl font-bold text-gray-900">
							Webloom Studio
						</span>
					</Link>

					<nav className="hidden md:flex items-center space-x-8">
						<Link
							to="/"
							className="text-gray-700 hover:text-indigo-600 transition-colors">
							Home
						</Link>
						<Link
							to="/about"
							className="text-gray-700 hover:text-indigo-600 transition-colors">
							About
						</Link>
						<Link
							to="/services"
							className="text-gray-700 hover:text-indigo-600 transition-colors">
							Services
						</Link>
						<Link
							to="/portfolio"
							className="text-gray-700 hover:text-indigo-600 transition-colors">
							Portfolio
						</Link>
						<Link
							to="/contact"
							className="text-gray-700 hover:text-indigo-600 transition-colors">
							Contact
						</Link>
						<Link
							to="/contact"
							className="bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all duration-300">
							Start Your Project
						</Link>
					</nav>

					<button
						onClick={toggleMenu}
						className="md:hidden p-2 rounded-md text-gray-700 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
						aria-label="Toggle menu">
						{isMenuOpen ? <X size={24} /> : <Menu size={24} />}
					</button>
				</div>

				{isMenuOpen && (
					<div className="md:hidden py-4 border-t border-gray-100">
						<nav className="flex flex-col space-y-4">
							<Link
								to="/"
								className="text-gray-700 hover:text-indigo-600 transition-colors"
								onClick={toggleMenu}>
								Home
							</Link>
							<Link
								to="/about"
								className="text-gray-700 hover:text-indigo-600 transition-colors"
								onClick={toggleMenu}>
								About
							</Link>
							<Link
								to="/services"
								className="text-gray-700 hover:text-indigo-600 transition-colors"
								onClick={toggleMenu}>
								Services
							</Link>
							<Link
								to="/portfolio"
								className="text-gray-700 hover:text-indigo-600 transition-colors"
								onClick={toggleMenu}>
								Portfolio
							</Link>
							<Link
								to="/contact"
								className="text-gray-700 hover:text-indigo-600 transition-colors"
								onClick={toggleMenu}>
								Contact
							</Link>
							<Link
								to="/contact"
								className="bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all duration-300 w-fit"
								onClick={toggleMenu}>
								Start Your Project
							</Link>
						</nav>
					</div>
				)}
			</div>
		</header>
	);
};

export default Header;
