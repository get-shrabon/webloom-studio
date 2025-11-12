import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Play, Sparkles, Zap, Target } from "lucide-react";
import { motion } from "framer-motion";

const Hero: React.FC = () => {
	const floatingIcons = [
		{ icon: <Sparkles className="w-6 h-6" />, delay: 0 },
		{ icon: <Zap className="w-6 h-6" />, delay: 0.5 },
		{ icon: <Target className="w-6 h-6" />, delay: 1 },
	];

	return (
		<section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-pink-50 overflow-hidden">
			{/* Animated Background Elements */}
			<div className="absolute inset-0">
				<div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-indigo-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse"></div>
				<div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-pink-400/20 to-teal-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
				<div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-indigo-500/5 to-pink-500/5 rounded-full blur-3xl"></div>
			</div>

			{/* Floating Icons */}
			{floatingIcons.map((item, index) => (
				<motion.div
					key={index}
					initial={{ y: 0, opacity: 0 }}
					animate={{ y: [-20, 20, -20], opacity: [0, 1, 0] }}
					transition={{
						duration: 4,
						repeat: Infinity,
						delay: item.delay,
						ease: "easeInOut",
					}}
					className="absolute text-indigo-500/30"
					style={{
						top: `${20 + index * 30}%`,
						left: `${10 + index * 20}%`,
					}}>
					{item.icon}
				</motion.div>
			))}

			<div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
				<div className="grid lg:grid-cols-2 gap-12 items-center">
					<motion.div
						initial={{ opacity: 0, x: -50 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.8 }}
						className="text-center lg:text-left">
						{/* Badge */}
						<motion.div
							initial={{ opacity: 0, scale: 0.8 }}
							animate={{ opacity: 1, scale: 1 }}
							transition={{ duration: 0.6, delay: 0.2 }}
							className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-indigo-500/10 to-pink-500/10 rounded-full text-indigo-600 font-medium text-sm mb-6">
							<Sparkles className="w-4 h-4 mr-2" />
							Award-Winning Digital Agency
						</motion.div>

						<motion.h1
							initial={{ opacity: 0, y: 30 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8, delay: 0.3 }}
							className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
							We Build{" "}
							<span className="relative">
								<span className="bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent">
									Digital Experiences
								</span>
								<motion.div
									initial={{ width: 0 }}
									animate={{ width: "100%" }}
									transition={{ duration: 1, delay: 0.8 }}
									className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full"></motion.div>
							</span>{" "}
							That Grow Brands
						</motion.h1>

						<motion.p
							initial={{ opacity: 0, y: 30 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8, delay: 0.5 }}
							className="text-xl text-gray-600 mb-8 max-w-2xl">
							UI/UX Designers, Developers & Marketers helping your business
							stand out online with modern, conversion-focused solutions
							that drive real results.
						</motion.p>

						{/* Stats */}
						<motion.div
							initial={{ opacity: 0, y: 30 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8, delay: 0.6 }}
							className="flex justify-center lg:justify-start space-x-8 mb-8">
							<div className="text-center">
								<div className="text-3xl font-bold text-indigo-600">
									150+
								</div>
								<div className="text-sm text-gray-600">Projects Done</div>
							</div>
							<div className="text-center">
								<div className="text-3xl font-bold text-pink-500">
									98%
								</div>
								<div className="text-sm text-gray-600">
									Client Satisfaction
								</div>
							</div>
							<div className="text-center">
								<div className="text-3xl font-bold text-teal-500">
									24/7
								</div>
								<div className="text-sm text-gray-600">Support</div>
							</div>
						</motion.div>

						<motion.div
							initial={{ opacity: 0, y: 30 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8, delay: 0.7 }}
							className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
							<Link
								to="/contact"
								className="group bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-8 py-4 rounded-full hover:shadow-2xl transition-all duration-300 flex items-center justify-center space-x-2 transform hover:scale-105">
								<span className="font-semibold">Start Your Project</span>
								<ArrowRight
									size={20}
									className="group-hover:translate-x-1 transition-transform"
								/>
							</Link>

							<Link
								to="/about"
								className="group border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full hover:border-indigo-500 hover:text-indigo-500 transition-all duration-300 flex items-center justify-center space-x-2 hover:shadow-lg">
								<Play
									size={20}
									className="group-hover:scale-110 transition-transform"
								/>
								<span className="font-semibold">Watch Our Story</span>
							</Link>
						</motion.div>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, scale: 0.8 }}
						animate={{ opacity: 1, scale: 1 }}
						transition={{ duration: 0.8, delay: 0.4 }}
						className="relative">
						{/* Main Image */}
						<div className="relative z-0">
							<motion.img
								whileHover={{ scale: 1.05 }}
								transition={{ duration: 0.3 }}
								src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
								alt="Creative agency team working"
								className="rounded-3xl shadow-2xl w-full h-auto"
								loading="lazy"
							/>
						</div>

						{/* Floating Cards */}
						<motion.div
							initial={{ opacity: 0, x: 50 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.8, delay: 0.6 }}
							className="absolute -top-6 -left-6 bg-white rounded-2xl p-4 shadow-xl">
							<div className="flex items-center space-x-3">
								<div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
									<span className="text-white font-bold">✓</span>
								</div>
								<div>
									<div className="font-semibold text-gray-900">
										Project Complete
									</div>
									<div className="text-sm text-gray-600">
										On time delivery
									</div>
								</div>
							</div>
						</motion.div>

						<motion.div
							initial={{ opacity: 0, x: -50 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.8, delay: 0.8 }}
							className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-4 shadow-xl">
							<div className="flex items-center space-x-3">
								<div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center">
									<span className="text-white font-bold text-sm">
										4.9
									</span>
								</div>
								<div>
									<div className="font-semibold text-gray-900">
										Client Rating
									</div>
									<div className="text-sm text-gray-600">
										Based on 50+ reviews
									</div>
								</div>
							</div>
						</motion.div>

						{/* Background Blurs */}
						<div className="absolute -top-4 -right-4 w-72 h-72 bg-gradient-to-r from-indigo-400 to-pink-400 rounded-full opacity-20 blur-3xl animate-pulse"></div>
						<div className="absolute -bottom-4 -left-4 w-72 h-72 bg-gradient-to-r from-pink-400 to-teal-400 rounded-full opacity-20 blur-3xl animate-pulse delay-500"></div>
					</motion.div>
				</div>

				{/* Scroll Indicator */}
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 1, delay: 1.2 }}
					className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
					<div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
						<motion.div
							animate={{ y: [0, 12, 0] }}
							transition={{ duration: 2, repeat: Infinity }}
							className="w-1 h-3 bg-gray-400 rounded-full mt-2"></motion.div>
					</div>
				</motion.div>
			</div>
		</section>
	);
};

export default Hero;
