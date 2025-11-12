import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import {
	Mail,
	Phone,
	MapPin,
	Send,
	Clock,
	MessageCircle,
	CheckCircle,
} from "lucide-react";
import { toast } from "react-toastify";
import emailjs from "@emailjs/browser";
import { EMAILJS_CONFIG, EMAIL_CONFIG } from "../config/emailjs";

const Contact: React.FC = () => {
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		company: "",
		phone: "",
		service: "",
		budget: "",
		message: "",
	});
	const [isSubmitting, setIsSubmitting] = useState(false);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsSubmitting(true);

		try {
			const templateParams = {
				to_email: EMAIL_CONFIG.TO_EMAIL,
				from_name: formData.name,
				from_email: formData.email,
				company: formData.company || "Not provided",
				phone: formData.phone || "Not provided",
				service: formData.service || "Not specified",
				budget: formData.budget || "Not specified",
				message: formData.message,
				reply_to: formData.email,
			};

			await emailjs.send(
				EMAILJS_CONFIG.SERVICE_ID,
				EMAILJS_CONFIG.TEMPLATE_ID,
				templateParams,
				EMAILJS_CONFIG.PUBLIC_KEY
			);

			toast.success(
				"Thank you! Your message has been sent successfully. We'll get back to you within 24 hours."
			);
			setFormData({
				name: "",
				email: "",
				company: "",
				phone: "",
				service: "",
				budget: "",
				message: "",
			});
		} catch (error) {
			console.error("Email sending error:", error);
			toast.error(
				`Sorry, there was an error sending your message. Please try again or contact us directly at ${EMAIL_CONFIG.TO_EMAIL}`
			);
		} finally {
			setIsSubmitting(false);
		}
	};

	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
	) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	};

	const contactInfo = [
		{
			icon: <Mail className="w-6 h-6" />,
			title: "Email",
			value: "hello@webloom.studio",
			link: "mailto:hello@webloom.studio",
			description: "Send us an email anytime",
		},
		{
			icon: <Phone className="w-6 h-6" />,
			title: "Phone",
			value: "+1 (555) 123-4567",
			link: "tel:+15551234567",
			description: "Mon-Fri 9AM-6PM PST",
		},
		{
			icon: <MapPin className="w-6 h-6" />,
			title: "Location",
			value: "San Francisco, CA",
			link: "#",
			description: "Serving clients worldwide",
		},
		{
			icon: <Clock className="w-6 h-6" />,
			title: "Response Time",
			value: "< 24 hours",
			link: "#",
			description: "We respond quickly",
		},
	];

	const services = [
		"UI/UX Design",
		"Web Development",
		"Digital Marketing",
		"Branding",
		"Consultation",
		"Other",
	];

	const budgets = [
		"Under $5,000",
		"$5,000 - $10,000",
		"$10,000 - $25,000",
		"$25,000 - $50,000",
		"$50,000+",
		"Let's discuss",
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
								Let's Work Together
							</h1>
							<p className="text-xl text-gray-600 max-w-3xl mx-auto">
								Ready to start your project? Get in touch and let's
								discuss how we can help bring your vision to life with our
								expert team.
							</p>
						</motion.div>
					</div>
				</section>

				{/* Contact Form & Info */}
				<section className="py-20 bg-white">
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
						<div className="grid lg:grid-cols-2 gap-16">
							<motion.div
								initial={{ opacity: 0, x: -30 }}
								whileInView={{ opacity: 1, x: 0 }}
								transition={{ duration: 0.8 }}
								viewport={{ once: true }}>
								<div className="bg-gray-50 rounded-3xl p-8 shadow-xl">
									<h3 className="text-3xl font-bold text-gray-900 mb-6">
										Send us a message
									</h3>

									<form onSubmit={handleSubmit} className="space-y-6">
										<div className="grid md:grid-cols-2 gap-6">
											<div>
												<label
													htmlFor="name"
													className="block text-sm font-medium text-gray-700 mb-2">
													Name *
												</label>
												<input
													type="text"
													id="name"
													name="name"
													required
													value={formData.name}
													onChange={handleChange}
													disabled={isSubmitting}
													className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
													placeholder="Your name"
												/>
											</div>

											<div>
												<label
													htmlFor="email"
													className="block text-sm font-medium text-gray-700 mb-2">
													Email *
												</label>
												<input
													type="email"
													id="email"
													name="email"
													required
													value={formData.email}
													onChange={handleChange}
													disabled={isSubmitting}
													className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
													placeholder="your@email.com"
												/>
											</div>
										</div>

										<div className="grid md:grid-cols-2 gap-6">
											<div>
												<label
													htmlFor="company"
													className="block text-sm font-medium text-gray-700 mb-2">
													Company
												</label>
												<input
													type="text"
													id="company"
													name="company"
													value={formData.company}
													onChange={handleChange}
													disabled={isSubmitting}
													className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
													placeholder="Your company"
												/>
											</div>

											<div>
												<label
													htmlFor="phone"
													className="block text-sm font-medium text-gray-700 mb-2">
													Phone
												</label>
												<input
													type="tel"
													id="phone"
													name="phone"
													value={formData.phone}
													onChange={handleChange}
													disabled={isSubmitting}
													className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
													placeholder="+1 (555) 123-4567"
												/>
											</div>
										</div>

										<div className="grid md:grid-cols-2 gap-6">
											<div>
												<label
													htmlFor="service"
													className="block text-sm font-medium text-gray-700 mb-2">
													Service Interested In
												</label>
												<select
													id="service"
													name="service"
													value={formData.service}
													onChange={handleChange}
													disabled={isSubmitting}
													className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors">
													<option value="">
														Select a service
													</option>
													{services.map((service) => (
														<option
															key={service}
															value={service}>
															{service}
														</option>
													))}
												</select>
											</div>

											<div>
												<label
													htmlFor="budget"
													className="block text-sm font-medium text-gray-700 mb-2">
													Project Budget
												</label>
												<select
													id="budget"
													name="budget"
													value={formData.budget}
													onChange={handleChange}
													disabled={isSubmitting}
													className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors">
													<option value="">
														Select budget range
													</option>
													{budgets.map((budget) => (
														<option
															key={budget}
															value={budget}>
															{budget}
														</option>
													))}
												</select>
											</div>
										</div>

										<div>
											<label
												htmlFor="message"
												className="block text-sm font-medium text-gray-700 mb-2">
												Message *
											</label>
											<textarea
												id="message"
												name="message"
												required
												rows={6}
												value={formData.message}
												onChange={handleChange}
												disabled={isSubmitting}
												className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors resize-none"
												placeholder="Tell us about your project, goals, and timeline..."
											/>
										</div>

										<button
											type="submit"
											disabled={isSubmitting}
											className="w-full bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-8 py-4 rounded-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed">
											<span>
												{isSubmitting
													? "Sending..."
													: "Send Message"}
											</span>
											<Send
												size={20}
												className={
													isSubmitting ? "animate-pulse" : ""
												}
											/>
										</button>
									</form>
								</div>
							</motion.div>

							<motion.div
								initial={{ opacity: 0, x: 30 }}
								whileInView={{ opacity: 1, x: 0 }}
								transition={{ duration: 0.8 }}
								viewport={{ once: true }}
								className="space-y-8">
								<div>
									<h3 className="text-3xl font-bold text-gray-900 mb-6">
										Get in touch
									</h3>
									<p className="text-gray-600 mb-8">
										We'd love to hear from you. Choose the most
										convenient way to contact us and we'll get back to
										you as soon as possible.
									</p>
								</div>

								<div className="space-y-6">
									{contactInfo.map((info, index) => (
										<motion.a
											key={index}
											href={info.link}
											initial={{ opacity: 0, y: 20 }}
											whileInView={{ opacity: 1, y: 0 }}
											transition={{
												duration: 0.6,
												delay: index * 0.1,
											}}
											viewport={{ once: true }}
											className="flex items-start space-x-4 p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 group">
											<div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-lg flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
												{info.icon}
											</div>
											<div>
												<h4 className="font-semibold text-gray-900">
													{info.title}
												</h4>
												<p className="text-indigo-600 font-medium">
													{info.value}
												</p>
												<p className="text-gray-600 text-sm">
													{info.description}
												</p>
											</div>
										</motion.a>
									))}
								</div>

								<div className="bg-gradient-to-r from-indigo-500 to-pink-500 rounded-2xl p-8 text-white">
									<div className="flex items-center mb-4">
										<MessageCircle className="w-8 h-8 mr-3" />
										<h4 className="text-xl font-bold">
											Free Consultation
										</h4>
									</div>
									<p className="mb-6">
										Book a free 30-minute consultation to discuss your
										project and get expert advice on the best approach
										for your business.
									</p>
									<button className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
										Book Consultation
									</button>
								</div>

								<div className="bg-gray-50 rounded-2xl p-8">
									<h4 className="text-xl font-bold text-gray-900 mb-4">
										Why Choose Us?
									</h4>
									<ul className="space-y-3">
										{[
											"Fast response time (< 24 hours)",
											"Free initial consultation",
											"Transparent pricing",
											"Proven track record",
											"Ongoing support included",
										].map((benefit, index) => (
											<li
												key={index}
												className="flex items-center text-gray-700">
												<CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
												{benefit}
											</li>
										))}
									</ul>
								</div>
							</motion.div>
						</div>
					</div>
				</section>

				{/* FAQ Section */}
				<section className="py-20 bg-gray-50">
					<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
						<motion.div
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8 }}
							viewport={{ once: true }}
							className="text-center mb-16">
							<h2 className="text-4xl font-bold text-gray-900 mb-4">
								Frequently Asked Questions
							</h2>
							<p className="text-xl text-gray-600">
								Quick answers to common questions about working with us.
							</p>
						</motion.div>

						<div className="space-y-6">
							{[
								{
									question: "How long does a typical project take?",
									answer: "Project timelines vary depending on scope and complexity. A simple website might take 2-4 weeks, while a complex platform could take 3-6 months. We'll provide a detailed timeline during our initial consultation.",
								},
								{
									question: "Do you work with international clients?",
									answer: "Absolutely! We work with clients worldwide and have experience with different time zones, cultures, and business requirements. Communication is key to our success.",
								},
								{
									question: "What's your payment structure?",
									answer: "We typically work with a 50% upfront payment and 50% upon completion. For larger projects, we can arrange milestone-based payments. We accept all major credit cards and bank transfers.",
								},
								{
									question: "Do you provide ongoing support?",
									answer: "Yes! We offer various support packages including maintenance, updates, and optimization services. We believe in long-term partnerships with our clients.",
								},
							].map((faq, index) => (
								<motion.div
									key={index}
									initial={{ opacity: 0, y: 20 }}
									whileInView={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.6, delay: index * 0.1 }}
									viewport={{ once: true }}
									className="bg-white rounded-2xl p-8 shadow-lg">
									<h3 className="text-xl font-bold text-gray-900 mb-4">
										{faq.question}
									</h3>
									<p className="text-gray-600">{faq.answer}</p>
								</motion.div>
							))}
						</div>
					</div>
				</section>
			</main>
			<Footer />
		</div>
	);
};

export default Contact;
