import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import {
	Palette,
	Code,
	TrendingUp,
	Sparkles,
	ArrowRight,
	CheckCircle,
} from "lucide-react";

const Services: React.FC = () => {
	const services = [
		{
			id: "ui-ux-design",
			icon: <Palette className="w-10 h-10" />,
			title: "UI/UX Design",
			description:
				"Beautiful & conversion-focused interfaces that provide exceptional user experiences and drive results.",
			features: [
				"User Research & Analysis",
				"Wireframing & Prototyping",
				"Visual Design & Branding",
				"Usability Testing",
				"Design Systems",
			],
			process: ["Discovery", "Research", "Design", "Testing", "Launch"],
			pricing: "Starting at $2,500",
		},
		{
			id: "web-development",
			icon: <Code className="w-10 h-10" />,
			title: "Web Development",
			description:
				"Fast, responsive, and SEO-ready websites built with modern technologies and best practices.",
			features: [
				"React/Next.js Development",
				"Mobile-First Responsive",
				"Performance Optimization",
				"SEO Implementation",
				"E-commerce Integration",
			],
			process: ["Planning", "Development", "Testing", "Deployment", "Maintenance"],
			pricing: "Starting at $3,500",
		},
		{
			id: "digital-marketing",
			icon: <TrendingUp className="w-10 h-10" />,
			title: "Digital Marketing",
			description:
				"Data-driven strategies for real growth including SEO, social media, and conversion optimization.",
			features: [
				"SEO Strategy & Implementation",
				"Social Media Marketing",
				"Content Marketing",
				"PPC Advertising",
				"Analytics & Reporting",
			],
			process: ["Audit", "Strategy", "Implementation", "Optimization", "Reporting"],
			pricing: "Starting at $1,500/month",
		},
		{
			id: "branding",
			icon: <Sparkles className="w-10 h-10" />,
			title: "Branding",
			description:
				"From logo to full brand identity, we create memorable brands that resonate with your audience.",
			features: [
				"Logo Design",
				"Brand Guidelines",
				"Visual Identity",
				"Brand Strategy",
				"Brand Implementation",
			],
			process: ["Discovery", "Strategy", "Design", "Guidelines", "Rollout"],
			pricing: "Starting at $2,000",
		},
	];

	return (
		<div className="min-h-screen">
			<Header />
			<main className="pt-16">
				{/* Hero Section */}
				<section className="py-20 bg-gradient-to-br from-indigo-50 to-pink-50">
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
						<motion.div
							initial={{ opacity: 0, y: 30 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8 }}
							className="text-center">
							<h1 className="text-5xl font-bold text-gray-900 mb-6">
								Our Services
							</h1>
							<p className="text-xl text-gray-600 max-w-3xl mx-auto">
								Comprehensive digital solutions tailored to help your
								business succeed online. From design to development to
								marketing, we've got you covered.
							</p>
						</motion.div>
					</div>
				</section>

				{/* Services Grid */}
				<section className="py-20 bg-white">
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
						<div className="grid lg:grid-cols-2 gap-16">
							{services.map((service, index) => (
								<motion.div
									key={index}
									initial={{ opacity: 0, y: 30 }}
									whileInView={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.6, delay: index * 0.1 }}
									viewport={{ once: true }}
									className="bg-gray-50 rounded-3xl p-8 hover:shadow-2xl transition-all duration-300 group">
									<div className="w-20 h-20 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300">
										{service.icon}
									</div>

									<h3 className="text-3xl font-bold text-gray-900 mb-4">
										{service.title}
									</h3>
									<p className="text-lg text-gray-600 mb-8">
										{service.description}
									</p>

									<div className="mb-8">
										<h4 className="text-lg font-semibold text-gray-900 mb-4">
											What's Included:
										</h4>
										<ul className="space-y-3">
											{service.features.map(
												(feature, featureIndex) => (
													<li
														key={featureIndex}
														className="flex items-center text-gray-700">
														<CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
														{feature}
													</li>
												)
											)}
										</ul>
									</div>

									<div className="mb-8">
										<h4 className="text-lg font-semibold text-gray-900 mb-4">
											Our Process:
										</h4>
										<div className="flex flex-wrap gap-2">
											{service.process.map((step, stepIndex) => (
												<span
													key={stepIndex}
													className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium">
													{step}
												</span>
											))}
										</div>
									</div>

									<div className="flex items-center justify-between">
										<div className="text-2xl font-bold text-indigo-600">
											{service.pricing}
										</div>
										<Link
											to={`/services/${service.id}`}
											className="bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-6 py-3 rounded-full hover:shadow-lg transition-all duration-300 flex items-center space-x-2 group">
											<span>Learn More</span>
											<ArrowRight
												size={16}
												className="group-hover:translate-x-1 transition-transform"
											/>
										</Link>
									</div>
								</motion.div>
							))}
						</div>
					</div>
				</section>

				{/* Process Section */}
				<section className="py-20 bg-gray-50">
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
						<motion.div
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8 }}
							viewport={{ once: true }}
							className="text-center mb-16">
							<h2 className="text-4xl font-bold text-gray-900 mb-4">
								How We Work
							</h2>
							<p className="text-xl text-gray-600 max-w-3xl mx-auto">
								Our proven process ensures every project is delivered on
								time, on budget, and exceeds expectations.
							</p>
						</motion.div>

						<div className="grid md:grid-cols-5 gap-8">
							{[
								{
									step: "01",
									title: "Discovery",
									desc: "We learn about your business, goals, and target audience.",
								},
								{
									step: "02",
									title: "Strategy",
									desc: "We develop a comprehensive plan tailored to your needs.",
								},
								{
									step: "03",
									title: "Design & Development",
									desc: "We create beautiful, functional solutions.",
								},
								{
									step: "04",
									title: "Testing & Launch",
									desc: "We ensure everything works perfectly before going live.",
								},
								{
									step: "05",
									title: "Support & Growth",
									desc: "We provide ongoing support and optimization.",
								},
							].map((phase, index) => (
								<motion.div
									key={index}
									initial={{ opacity: 0, y: 30 }}
									whileInView={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.6, delay: index * 0.1 }}
									viewport={{ once: true }}
									className="text-center group">
									<div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
										{phase.step}
									</div>
									<h3 className="text-xl font-bold text-gray-900 mb-2">
										{phase.title}
									</h3>
									<p className="text-gray-600">{phase.desc}</p>
								</motion.div>
							))}
						</div>
					</div>
				</section>

				{/* CTA Section */}
				<section className="py-20 bg-gradient-to-r from-indigo-500 to-pink-500">
					<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
						<motion.div
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8 }}
							viewport={{ once: true }}>
							<h2 className="text-4xl font-bold text-white mb-6">
								Ready to Get Started?
							</h2>
							<p className="text-xl text-white/90 mb-8">
								Let's discuss your project and find the perfect solution
								for your business needs.
							</p>
							<Link
								to="/contact"
								className="inline-block bg-white text-indigo-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300">
								Start Your Project
							</Link>
						</motion.div>
					</div>
				</section>
			</main>
			<Footer />
		</div>
	);
};

export default Services;
