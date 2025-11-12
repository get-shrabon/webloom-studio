import React from "react";
import { Link } from "react-router-dom";
import { Palette, Code, TrendingUp, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const Services: React.FC = () => {
	const services = [
		{
			id: "ui-ux-design",
			icon: <Palette className="w-8 h-8" />,
			title: "UI/UX Design",
			description:
				"Beautiful & conversion-focused interfaces that provide exceptional user experiences and drive results.",
			features: ["User Research", "Wireframing", "Prototyping", "Visual Design"],
		},
		{
			id: "web-development",
			icon: <Code className="w-8 h-8" />,
			title: "Web Development",
			description:
				"Fast, responsive, and SEO-ready websites built with modern technologies and best practices.",
			features: [
				"React/Next.js",
				"Mobile-First",
				"Performance Optimized",
				"SEO Ready",
			],
		},
		{
			id: "digital-marketing",
			icon: <TrendingUp className="w-8 h-8" />,
			title: "Digital Marketing",
			description:
				"Data-driven strategies for real growth including SEO, social media, and conversion optimization.",
			features: [
				"SEO Strategy",
				"Social Media",
				"Analytics",
				"Conversion Optimization",
			],
		},
		{
			id: "branding",
			icon: <Sparkles className="w-8 h-8" />,
			title: "Branding",
			description:
				"From logo to full brand identity, we create memorable brands that resonate with your audience.",
			features: [
				"Logo Design",
				"Brand Guidelines",
				"Visual Identity",
				"Brand Strategy",
			],
		},
	];

	return (
		<section className="py-20 bg-gray-50">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8 }}
					viewport={{ once: true }}
					className="text-center mb-16">
					<h2 className="text-4xl font-bold text-gray-900 mb-4">
						Our Services
					</h2>
					<p className="text-xl text-gray-600 max-w-3xl mx-auto">
						We offer comprehensive digital solutions to help your business
						succeed online
					</p>
				</motion.div>

				<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
					{services.map((service, index) => (
						<motion.div
							key={index}
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, delay: index * 0.1 }}
							viewport={{ once: true }}
							className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group">
							<div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300">
								{service.icon}
							</div>

							<h3 className="text-xl font-bold text-gray-900 mb-4">
								{service.title}
							</h3>
							<p className="text-gray-600 mb-6">{service.description}</p>

							<ul className="space-y-2">
								{service.features.map((feature, featureIndex) => (
									<li
										key={featureIndex}
										className="flex items-center text-sm text-gray-500">
										<div className="w-1.5 h-1.5 bg-teal-500 rounded-full mr-3"></div>
										{feature}
									</li>
								))}
							</ul>

							<Link
								to={`/services/${service.id}`}
								className="mt-6 text-indigo-600 font-semibold hover:text-pink-500 transition-colors duration-300 inline-block">
								Learn More →
							</Link>
						</motion.div>
					))}
				</div>

				<motion.div
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 0.4 }}
					viewport={{ once: true }}
					className="text-center mt-16">
					<Link
						to="/contact"
						className="inline-block bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-8 py-4 rounded-full hover:shadow-xl transition-all duration-300">
						Let's Discuss Your Project
					</Link>
				</motion.div>
			</div>
		</section>
	);
};

export default Services;
