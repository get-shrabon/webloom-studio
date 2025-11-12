import React, { useState } from "react";
import {
	Mail,
	Phone,
	MapPin,
	Send,
	ChevronDown,
	Clock,
	MessageCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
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
	const [openFaq, setOpenFaq] = useState<number | null>(0);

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
				"Thank you! Your message has been sent successfully. We'll get back to you soon."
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
			subtitle: "Send us an email anytime",
			link: "mailto:hello@webloom.studio",
		},
		{
			icon: <Phone className="w-6 h-6" />,
			title: "Phone",
			value: "+1 (555) 123-4567",
			subtitle: "Mon-Fri from 9am to 6pm",
			link: "tel:+15551234567",
		},
		{
			icon: <MapPin className="w-6 h-6" />,
			title: "Location",
			value: "San Francisco, CA",
			subtitle: "Visit us in person",
			link: "#",
		},
	];

	const faqs = [
		{
			question: "How long does a typical project take?",
			answer: "Project timelines vary depending on scope and complexity. A simple website might take 2-4 weeks, while a complex platform could take 2-6 months. We'll provide a detailed timeline during our initial consultation.",
		},
		{
			question: "What's your payment structure?",
			answer: "We typically work with a 50% upfront payment and 50% upon completion. For larger projects, we can arrange milestone-based payments. We accept major credit cards, wire transfers, and business checks.",
		},
		{
			question: "Do you provide ongoing support?",
			answer: "Yes! We offer various support packages including maintenance, updates, and optimization services. We believe in long-term partnerships with our clients and provide 30-day free support after project completion.",
		},
		{
			question: "Can you work with our existing brand guidelines?",
			answer: "Absolutely! We're experienced in working within established brand guidelines and can seamlessly integrate your brand identity into all deliverables while maintaining consistency.",
		},
		{
			question: "Do you work with international clients?",
			answer: "Yes, we work with clients worldwide and have experience with different time zones, cultures, and business requirements. Communication is key to our success.",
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
						Let's Work Together
					</h2>
					<p className="text-xl text-gray-600 max-w-3xl mx-auto">
						Ready to start your project? Get in touch and let's discuss how we
						can help bring your vision to life.
					</p>
				</motion.div>

				<div className="grid lg:grid-cols-2 gap-16">
					<motion.div
						initial={{ opacity: 0, x: -30 }}
						whileInView={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.8 }}
						viewport={{ once: true }}>
						<div className="bg-white rounded-2xl p-8 shadow-xl">
							<h3 className="text-2xl font-bold text-gray-900 mb-6">
								Send us a message
							</h3>

							<form onSubmit={handleSubmit} className="space-y-6">
								<div className="grid md:grid-cols-2 gap-6">
									<div>
										<label
											htmlFor="name"
											className="block text-sm font-medium text-gray-700 mb-2">
											Full Name *
										</label>
										<input
											type="text"
											id="name"
											name="name"
											required
											value={formData.name}
											onChange={handleChange}
											className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
											placeholder="John Doe"
											disabled={isSubmitting}
										/>
									</div>

									<div>
										<label
											htmlFor="email"
											className="block text-sm font-medium text-gray-700 mb-2">
											Email Address *
										</label>
										<input
											type="email"
											id="email"
											name="email"
											required
											value={formData.email}
											onChange={handleChange}
											className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
											placeholder="john@company.com"
											disabled={isSubmitting}
										/>
									</div>
								</div>

								<div className="grid md:grid-cols-2 gap-6">
									<div>
										<label
											htmlFor="phone"
											className="block text-sm font-medium text-gray-700 mb-2">
											Phone Number
										</label>
										<input
											type="tel"
											id="phone"
											name="phone"
											value={formData.phone}
											onChange={handleChange}
											className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
											placeholder="+1 (555) 123-4567"
											disabled={isSubmitting}
										/>
									</div>

									<div>
										<label
											htmlFor="company"
											className="block text-sm font-medium text-gray-700 mb-2">
											Company Name
										</label>
										<input
											type="text"
											id="company"
											name="company"
											value={formData.company}
											onChange={handleChange}
											className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
											placeholder="Your Company"
											disabled={isSubmitting}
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
											className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
											disabled={isSubmitting}>
											<option value="">Select a service</option>
											<option value="UI/UX Design">
												UI/UX Design
											</option>
											<option value="Web Development">
												Web Development
											</option>
											<option value="Digital Marketing">
												Digital Marketing
											</option>
											<option value="Branding">Branding</option>
											<option value="E-commerce">E-commerce</option>
											<option value="Mobile App">Mobile App</option>
											<option value="Custom Solution">
												Custom Solution
											</option>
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
											className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
											disabled={isSubmitting}>
											<option value="">Select budget range</option>
											<option value="Less than $5,000">
												Less than $5,000
											</option>
											<option value="$5,000 - $10,000">
												$5,000 - $10,000
											</option>
											<option value="$10,000 - $25,000">
												$10,000 - $25,000
											</option>
											<option value="$25,000 - $50,000">
												$25,000 - $50,000
											</option>
											<option value="$50,000+">$50,000+</option>
										</select>
									</div>
								</div>

								<div>
									<label
										htmlFor="message"
										className="block text-sm font-medium text-gray-700 mb-2">
										Project Details *
									</label>
									<textarea
										id="message"
										name="message"
										required
										rows={6}
										value={formData.message}
										onChange={handleChange}
										className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors resize-none"
										placeholder="Tell us about your project, goals, timeline, and any specific requirements..."
										disabled={isSubmitting}
									/>
								</div>

								<button
									type="submit"
									disabled={isSubmitting}
									className="w-full bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-8 py-4 rounded-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed">
									<span>
										{isSubmitting ? "Sending..." : "Send Message"}
									</span>
									<Send
										size={20}
										className={isSubmitting ? "animate-pulse" : ""}
									/>
								</button>

								<p className="text-sm text-gray-500 text-center">
									By submitting this form, you agree to our privacy
									policy and terms of service.
								</p>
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
							<h3 className="text-2xl font-bold text-gray-900 mb-6">
								Get in touch
							</h3>
							<p className="text-gray-600 mb-8">
								We'd love to hear from you. Choose the most convenient way
								to contact us and we'll get back to you as soon as
								possible.
							</p>
						</div>

						<div className="space-y-6">
							{contactInfo.map((info, index) => (
								<motion.a
									key={index}
									href={info.link}
									initial={{ opacity: 0, y: 20 }}
									whileInView={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.6, delay: index * 0.1 }}
									viewport={{ once: true }}
									className="flex items-center space-x-4 p-5 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-indigo-200">
									<div className="w-14 h-14 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-xl flex items-center justify-center text-white flex-shrink-0">
										{info.icon}
									</div>
									<div>
										<h4 className="font-semibold text-gray-900 mb-1">
											{info.title}
										</h4>
										<p className="text-indigo-600 font-medium mb-0.5">
											{info.value}
										</p>
										<p className="text-sm text-gray-500">
											{info.subtitle}
										</p>
									</div>
								</motion.a>
							))}
						</div>

						<div className="bg-gradient-to-r from-indigo-500 to-pink-500 rounded-2xl p-8 text-white shadow-xl">
							<div className="flex items-center space-x-3 mb-4">
								<MessageCircle className="w-6 h-6" />
								<h4 className="text-xl font-bold">Free Consultation</h4>
							</div>
							<p className="mb-6 opacity-95">
								Book a free 30-minute consultation to discuss your project
								and get expert advice on the best approach for your
								business.
							</p>
							<a
								href="mailto:getshrabon@gmail.com?subject=Free Consultation Request"
								className="inline-flex items-center space-x-2 bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
								<Clock className="w-5 h-5" />
								<span>Book Consultation</span>
							</a>
						</div>

						<div>
							<h3 className="text-2xl font-bold text-gray-900 mb-4">
								Why Choose Us?
							</h3>
							<div className="space-y-3">
								{[
									"Fast response time (< 24 hours)",
									"Free initial consultation",
									"Transparent pricing",
									"Proven track record",
									"Ongoing support included",
								].map((item, index) => (
									<motion.div
										key={index}
										initial={{ opacity: 0, x: -20 }}
										whileInView={{ opacity: 1, x: 0 }}
										transition={{ duration: 0.5, delay: index * 0.1 }}
										viewport={{ once: true }}
										className="flex items-center space-x-3 text-gray-700">
										<div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
											<svg
												className="w-4 h-4 text-green-600"
												fill="none"
												stroke="currentColor"
												viewBox="0 0 24 24">
												<path
													strokeLinecap="round"
													strokeLinejoin="round"
													strokeWidth={2}
													d="M5 13l4 4L19 7"
												/>
											</svg>
										</div>
										<span>{item}</span>
									</motion.div>
								))}
							</div>
						</div>
					</motion.div>
				</div>

				{/* FAQ Section */}
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8 }}
					viewport={{ once: true }}
					className="mt-20">
					<div className="text-center mb-12">
						<h3 className="text-3xl font-bold text-gray-900 mb-4">
							Frequently Asked Questions
						</h3>
						<p className="text-lg text-gray-600 max-w-2xl mx-auto">
							Quick answers to common questions about working with us.
						</p>
					</div>

					<div className="max-w-3xl mx-auto space-y-4">
						{faqs.map((faq, index) => (
							<motion.div
								key={index}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.5, delay: index * 0.1 }}
								viewport={{ once: true }}
								className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
								<button
									onClick={() =>
										setOpenFaq(openFaq === index ? null : index)
									}
									className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors">
									<span className="font-semibold text-gray-900 pr-4">
										{faq.question}
									</span>
									<ChevronDown
										className={`w-5 h-5 text-indigo-600 flex-shrink-0 transition-transform duration-300 ${
											openFaq === index ? "rotate-180" : ""
										}`}
									/>
								</button>
								<AnimatePresence>
									{openFaq === index && (
										<motion.div
											initial={{ height: 0, opacity: 0 }}
											animate={{ height: "auto", opacity: 1 }}
											exit={{ height: 0, opacity: 0 }}
											transition={{ duration: 0.3 }}
											className="overflow-hidden">
											<div className="px-6 pb-5 pt-2 text-gray-600 leading-relaxed">
												{faq.answer}
											</div>
										</motion.div>
									)}
								</AnimatePresence>
							</motion.div>
						))}
					</div>
				</motion.div>
			</div>
		</section>
	);
};

export default Contact;
