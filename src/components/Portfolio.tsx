import React from "react";
import { Link } from "react-router-dom";
import { ExternalLink, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const Portfolio: React.FC = () => {
	const projects = [
		{
			id: "ecommerce-platform",
			title: "E-commerce Platform",
			description: "Modern online store with seamless user experience",
			image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
			tags: ["UI/UX", "Web Dev", "E-commerce"],
		},
		{
			id: "saas-dashboard",
			title: "SaaS Dashboard",
			description: "Clean and intuitive analytics dashboard",
			image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
			tags: ["UI/UX", "Web Dev", "SaaS"],
		},
		{
			id: "mobile-banking-app",
			title: "Mobile Banking App",
			description: "Secure and user-friendly banking experience",
			image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
			tags: ["UI/UX", "Mobile", "Fintech"],
		},
		{
			id: "restaurant-website",
			title: "Restaurant Website",
			description: "Appetizing design with online ordering system",
			image: "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
			tags: ["Web Dev", "Marketing", "Restaurant"],
		},
		{
			id: "healthcare-platform",
			title: "Healthcare Platform",
			description: "Telemedicine platform with appointment booking",
			image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
			tags: ["UI/UX", "Web Dev", "Healthcare"],
		},
		{
			id: "real-estate-portal",
			title: "Real Estate Portal",
			description: "Property listing platform with advanced search",
			image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
			tags: ["Web Dev", "Marketing", "Real Estate"],
		},
	];

	return (
		<section className="py-20 bg-white">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8 }}
					viewport={{ once: true }}
					className="text-center mb-16">
					<h2 className="text-4xl font-bold text-gray-900 mb-4">
						Our Portfolio
					</h2>
					<p className="text-xl text-gray-600 max-w-3xl mx-auto">
						Explore our recent projects and see how we've helped businesses
						achieve their digital goals
					</p>
				</motion.div>

				<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
					{projects.map((project, index) => (
						<motion.div
							key={index}
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, delay: index * 0.1 }}
							viewport={{ once: true }}
							className="group cursor-pointer">
							<Link to={`/portfolio/${project.id}`}>
								<div className="relative overflow-hidden rounded-2xl shadow-lg">
									<img
										src={project.image}
										alt={project.title}
										className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
										loading="lazy"
									/>
									<div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
									<div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
										<div className="bg-white text-gray-900 px-4 py-2 rounded-full flex items-center space-x-2 hover:bg-gray-100 transition-colors w-fit">
											<span className="font-semibold">
												View Project
											</span>
											<ExternalLink size={16} />
										</div>
									</div>
								</div>

								<div className="mt-6">
									<h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
										{project.title}
									</h3>
									<p className="text-gray-600 mb-4">
										{project.description}
									</p>

									<div className="flex flex-wrap gap-2">
										{project.tags.map((tag, tagIndex) => (
											<span
												key={tagIndex}
												className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
												{tag}
											</span>
										))}
									</div>
								</div>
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
						to="/portfolio"
						className="inline-flex bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-8 py-4 rounded-full hover:shadow-xl transition-all duration-300 items-center space-x-2">
						<span>View All Projects</span>
						<ArrowRight size={20} />
					</Link>
				</motion.div>
			</div>
		</section>
	);
};

export default Portfolio;
