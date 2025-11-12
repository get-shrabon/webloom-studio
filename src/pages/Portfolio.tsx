import React, { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";

const Portfolio: React.FC = () => {
	const [activeFilter, setActiveFilter] = useState("All");

	const filters = ["All", "UI/UX", "Web Dev", "Marketing", "Branding"];

	const projects = [
		{
			id: "ecommerce-platform",
			title: "E-commerce Platform",
			description:
				"Modern online store with seamless user experience and integrated payment systems.",
			image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
			tags: ["UI/UX", "Web Dev", "E-commerce"],
			category: "Web Dev",
			client: "Fashion Retail Co.",
			duration: "3 months",
			technologies: ["React", "Node.js", "Stripe", "MongoDB"],
		},
		{
			id: "saas-dashboard",
			title: "SaaS Dashboard",
			description:
				"Clean and intuitive analytics dashboard for data-driven decision making.",
			image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
			tags: ["UI/UX", "Web Dev", "SaaS"],
			category: "UI/UX",
			client: "Tech Analytics Inc.",
			duration: "2 months",
			technologies: ["React", "D3.js", "Firebase", "Tailwind"],
		},
		{
			id: "mobile-banking-app",
			title: "Mobile Banking App",
			description:
				"Secure and user-friendly banking experience with biometric authentication.",
			image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
			tags: ["UI/UX", "Mobile", "Fintech"],
			category: "UI/UX",
			client: "SecureBank",
			duration: "4 months",
			technologies: ["React Native", "Node.js", "PostgreSQL"],
		},
		{
			id: "restaurant-website",
			title: "Restaurant Website",
			description:
				"Appetizing design with online ordering system and reservation booking.",
			image: "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
			tags: ["Web Dev", "Marketing", "Restaurant"],
			category: "Web Dev",
			client: "Bella Vista Restaurant",
			duration: "1.5 months",
			technologies: ["Next.js", "Stripe", "Sanity CMS"],
		},
		{
			id: "healthcare-platform",
			title: "Healthcare Platform",
			description:
				"Telemedicine platform with appointment booking and patient management.",
			image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
			tags: ["UI/UX", "Web Dev", "Healthcare"],
			category: "Web Dev",
			client: "MedCare Solutions",
			duration: "5 months",
			technologies: ["React", "Express", "MongoDB", "Socket.io"],
		},
		{
			id: "real-estate-portal",
			title: "Real Estate Portal",
			description:
				"Property listing platform with advanced search and virtual tours.",
			image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
			tags: ["Web Dev", "Marketing", "Real Estate"],
			category: "Marketing",
			client: "PropertyFinder",
			duration: "3 months",
			technologies: ["Vue.js", "Laravel", "MySQL", "AWS"],
		},
		{
			title: "Brand Identity Design",
			description:
				"Complete brand overhaul including logo, packaging, and marketing materials.",
			image: "https://images.unsplash.com/photo-1634942537034-2531766767d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
			tags: ["Branding", "Design"],
			category: "Branding",
			client: "Organic Foods Co.",
			duration: "2 months",
			technologies: ["Adobe Creative Suite", "Figma", "Illustrator"],
		},
		{
			title: "Marketing Campaign",
			description:
				"Multi-channel marketing campaign that increased brand awareness by 300%.",
			image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
			tags: ["Marketing", "Social Media"],
			category: "Marketing",
			client: "Tech Startup",
			duration: "6 months",
			technologies: [
				"Google Ads",
				"Facebook Ads",
				"Analytics",
				"Content Marketing",
			],
		},
	];

	const filteredProjects =
		activeFilter === "All"
			? projects
			: projects.filter((project) => project.category === activeFilter);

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
								Our Portfolio
							</h1>
							<p className="text-xl text-gray-600 max-w-3xl mx-auto">
								Explore our recent projects and see how we've helped
								businesses transform their digital presence and achieve
								remarkable results.
							</p>
						</motion.div>
					</div>
				</section>

				{/* Filter Section */}
				<section className="py-12 bg-white border-b border-gray-100">
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
						<div className="flex flex-wrap justify-center gap-4">
							{filters.map((filter) => (
								<button
									key={filter}
									onClick={() => setActiveFilter(filter)}
									className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
										activeFilter === filter
											? "bg-gradient-to-r from-indigo-500 to-pink-500 text-white shadow-lg"
											: "bg-gray-100 text-gray-700 hover:bg-gray-200"
									}`}>
									{filter}
								</button>
							))}
						</div>
					</div>
				</section>

				{/* Portfolio Grid */}
				<section className="py-20 bg-white">
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
						<motion.div
							layout
							className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
							{filteredProjects.map((project, index) => (
								<motion.div
									key={project.title}
									layout
									initial={{ opacity: 0, scale: 0.9 }}
									animate={{ opacity: 1, scale: 1 }}
									transition={{ duration: 0.5, delay: index * 0.1 }}
									className="group cursor-pointer">
									<Link to={`/portfolio/${project.id}`}>
										<div className="relative overflow-hidden rounded-2xl shadow-lg bg-gray-100">
											<img
												src={project.image}
												alt={project.title}
												className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
												loading="lazy"
											/>
											<div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

											<div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
												<div className="bg-white text-gray-900 px-4 py-2 rounded-full flex items-center space-x-2 hover:bg-gray-100 transition-colors w-full justify-center">
													<span className="font-semibold">
														View Project
													</span>
													<ExternalLink size={16} />
												</div>
											</div>
										</div>

										<div className="mt-6 p-6 bg-gray-50 rounded-2xl">
											<h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
												{project.title}
											</h3>
											<p className="text-gray-600 mb-4">
												{project.description}
											</p>

											<div className="flex flex-wrap gap-2 mb-4">
												{project.tags.map((tag, tagIndex) => (
													<span
														key={tagIndex}
														className="px-3 py-1 bg-indigo-100 text-indigo-700 text-sm rounded-full">
														{tag}
													</span>
												))}
											</div>

											<div className="space-y-2 text-sm text-gray-500">
												<div>
													<strong>Client:</strong>{" "}
													{project.client}
												</div>
												<div>
													<strong>Duration:</strong>{" "}
													{project.duration}
												</div>
												<div>
													<strong>Technologies:</strong>{" "}
													{project.technologies.join(", ")}
												</div>
											</div>
										</div>
									</Link>
								</motion.div>
							))}
						</motion.div>
					</div>
				</section>

				{/* Stats Section */}
				<section className="py-20 bg-gray-50">
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
						<motion.div
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8 }}
							viewport={{ once: true }}
							className="text-center mb-16">
							<h2 className="text-4xl font-bold text-gray-900 mb-4">
								Our Impact
							</h2>
							<p className="text-xl text-gray-600 max-w-3xl mx-auto">
								Numbers that speak to our commitment to delivering
								exceptional results.
							</p>
						</motion.div>

						<div className="grid md:grid-cols-4 gap-8">
							{[
								{ number: "150+", label: "Projects Completed" },
								{ number: "98%", label: "Client Satisfaction" },
								{ number: "50+", label: "Happy Clients" },
								{ number: "24/7", label: "Support Available" },
							].map((stat, index) => (
								<motion.div
									key={index}
									initial={{ opacity: 0, y: 30 }}
									whileInView={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.6, delay: index * 0.1 }}
									viewport={{ once: true }}
									className="text-center">
									<div className="text-4xl font-bold text-indigo-600 mb-2">
										{stat.number}
									</div>
									<div className="text-gray-600">{stat.label}</div>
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
								Ready to Create Something Amazing?
							</h2>
							<p className="text-xl text-white/90 mb-8">
								Let's discuss your project and see how we can help bring
								your vision to life.
							</p>
							<Link
								to="/contact"
								className="inline-flex bg-white text-indigo-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300 items-center space-x-2">
								<span>Start Your Project</span>
								<ArrowRight size={20} />
							</Link>
						</motion.div>
					</div>
				</section>
			</main>
			<Footer />
		</div>
	);
};

export default Portfolio;
