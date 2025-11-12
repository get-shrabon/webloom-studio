import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import { Heart, Lightbulb, Target, Zap } from "lucide-react";

const About: React.FC = () => {
	const team = [
		{
			name: "Alex Johnson",
			role: "Creative Director",
			image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
			bio: "10+ years in digital design, passionate about user-centered solutions.",
		},
		{
			name: "Sarah Chen",
			role: "Lead Developer",
			image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
			bio: "Full-stack developer specializing in modern web technologies.",
		},
		{
			name: "Mike Rodriguez",
			role: "Marketing Strategist",
			image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
			bio: "Data-driven marketer helping brands achieve measurable growth.",
		},
	];

	const values = [
		{
			icon: <Lightbulb className="w-8 h-8" />,
			title: "Innovation",
			description: "We embrace cutting-edge technologies and creative solutions.",
		},
		{
			icon: <Target className="w-8 h-8" />,
			title: "Results-Driven",
			description:
				"Every project is focused on delivering measurable business impact.",
		},
		{
			icon: <Heart className="w-8 h-8" />,
			title: "Client-Centric",
			description: "Your success is our success. We build lasting partnerships.",
		},
		{
			icon: <Zap className="w-8 h-8" />,
			title: "Excellence",
			description: "We maintain the highest standards in everything we do.",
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
								About Webloom Studio
							</h1>
							<p className="text-xl text-gray-600 max-w-3xl mx-auto">
								We're a passionate team of digital creators dedicated to
								helping businesses thrive in the modern world through
								innovative design, development, and marketing solutions.
							</p>
						</motion.div>
					</div>
				</section>

				{/* Story Section */}
				<section className="py-20 bg-white">
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
						<div className="grid lg:grid-cols-2 gap-16 items-center">
							<motion.div
								initial={{ opacity: 0, x: -30 }}
								whileInView={{ opacity: 1, x: 0 }}
								transition={{ duration: 0.8 }}
								viewport={{ once: true }}>
								<img
									src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
									alt="Team collaboration"
									className="rounded-2xl shadow-xl w-full h-auto"
									loading="lazy"
								/>
							</motion.div>

							<motion.div
								initial={{ opacity: 0, x: 30 }}
								whileInView={{ opacity: 1, x: 0 }}
								transition={{ duration: 0.8 }}
								viewport={{ once: true }}>
								<h2 className="text-4xl font-bold text-gray-900 mb-6">
									Our Story
								</h2>
								<p className="text-lg text-gray-600 mb-6">
									Founded in 2020, Webloom Studio began with a simple
									mission: to bridge the gap between creative vision and
									technical execution. What started as a small team of
									three has grown into a full-service digital agency
									serving clients worldwide.
								</p>
								<p className="text-lg text-gray-600 mb-6">
									We believe that great digital experiences are built on
									the foundation of creativity, technology, and
									strategic thinking. Every project we undertake is an
									opportunity to push boundaries and deliver exceptional
									results.
								</p>
								<div className="grid grid-cols-3 gap-6 mt-8">
									<div className="text-center">
										<div className="text-3xl font-bold text-indigo-600">
											150+
										</div>
										<div className="text-sm text-gray-600">
											Projects Completed
										</div>
									</div>
									<div className="text-center">
										<div className="text-3xl font-bold text-pink-500">
											50+
										</div>
										<div className="text-sm text-gray-600">
											Happy Clients
										</div>
									</div>
									<div className="text-center">
										<div className="text-3xl font-bold text-teal-500">
											4.9
										</div>
										<div className="text-sm text-gray-600">
											Average Rating
										</div>
									</div>
								</div>
							</motion.div>
						</div>
					</div>
				</section>

				{/* Values Section */}
				<section className="py-20 bg-gray-50">
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
						<motion.div
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8 }}
							viewport={{ once: true }}
							className="text-center mb-16">
							<h2 className="text-4xl font-bold text-gray-900 mb-4">
								Our Values
							</h2>
							<p className="text-xl text-gray-600 max-w-3xl mx-auto">
								The principles that guide everything we do and shape our
								approach to every project.
							</p>
						</motion.div>

						<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
							{values.map((value, index) => (
								<motion.div
									key={index}
									initial={{ opacity: 0, y: 30 }}
									whileInView={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.6, delay: index * 0.1 }}
									viewport={{ once: true }}
									className="text-center group">
									<div className="w-20 h-20 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
										<div className="text-white">{value.icon}</div>
									</div>

									<h3 className="text-xl font-bold text-gray-900 mb-4">
										{value.title}
									</h3>
									<p className="text-gray-600">{value.description}</p>
								</motion.div>
							))}
						</div>
					</div>
				</section>

				{/* Team Section */}
				<section className="py-20 bg-white">
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
						<motion.div
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8 }}
							viewport={{ once: true }}
							className="text-center mb-16">
							<h2 className="text-4xl font-bold text-gray-900 mb-4">
								Meet Our Team
							</h2>
							<p className="text-xl text-gray-600 max-w-3xl mx-auto">
								The talented individuals behind Webloom Studio who make
								magic happen every day.
							</p>
						</motion.div>

						<div className="grid md:grid-cols-3 gap-8">
							{team.map((member, index) => (
								<motion.div
									key={index}
									initial={{ opacity: 0, y: 30 }}
									whileInView={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.6, delay: index * 0.1 }}
									viewport={{ once: true }}
									className="bg-gray-50 rounded-2xl p-8 text-center group hover:shadow-xl transition-shadow duration-300">
									<img
										src={member.image}
										alt={member.name}
										className="w-24 h-24 rounded-full object-cover mx-auto mb-6 group-hover:scale-110 transition-transform duration-300"
										loading="lazy"
									/>
									<h3 className="text-xl font-bold text-gray-900 mb-2">
										{member.name}
									</h3>
									<p className="text-indigo-600 font-medium mb-4">
										{member.role}
									</p>
									<p className="text-gray-600">{member.bio}</p>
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
								Ready to Work With Us?
							</h2>
							<p className="text-xl text-white/90 mb-8">
								Let's create something amazing together. Get in touch and
								let's discuss your next project.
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

export default About;
