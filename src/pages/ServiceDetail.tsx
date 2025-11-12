import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import {
	ArrowRight,
	CheckCircle,
	Clock,
	DollarSign,
	Users,
	TrendingUp,
	Palette,
	Code,
	Sparkles,
	Target,
	Zap,
	Shield,
	ArrowLeft,
} from "lucide-react";

interface ServiceData {
	id: string;
	icon: React.ReactNode;
	title: string;
	tagline: string;
	description: string;
	fullDescription: string[];
	features: string[];
	process: { step: string; title: string; description: string }[];
	benefits: string[];
	deliverables: string[];
	pricing: { tier: string; price: string; features: string[] }[];
	timeline: string;
	caseStudy?: {
		client: string;
		challenge: string;
		solution: string;
		results: string[];
	};
	faq: { question: string; answer: string }[];
}

const servicesData: Record<string, ServiceData> = {
	"ui-ux-design": {
		id: "ui-ux-design",
		icon: <Palette className="w-12 h-12" />,
		title: "UI/UX Design",
		tagline: "Beautiful Interfaces That Convert",
		description:
			"Create stunning, user-centric designs that not only look amazing but drive real business results.",
		fullDescription: [
			"Our UI/UX design services combine aesthetics with functionality to create digital experiences that users love and that achieve your business goals.",
			"We follow a research-driven approach, understanding your users' needs, behaviors, and pain points to design interfaces that are intuitive, accessible, and conversion-focused.",
			"From wireframes to high-fidelity prototypes, we ensure every pixel serves a purpose and every interaction delights your users.",
		],
		features: [
			"User Research & Persona Development",
			"Information Architecture",
			"Wireframing & Prototyping",
			"Visual Design & Branding",
			"Interaction Design",
			"Usability Testing",
			"Design Systems Creation",
			"Responsive Design",
		],
		process: [
			{
				step: "01",
				title: "Research & Discovery",
				description:
					"We analyze your target audience, competitors, and industry trends to inform our design decisions.",
			},
			{
				step: "02",
				title: "User Personas & Journey Mapping",
				description:
					"Create detailed user personas and map out their journeys to identify pain points and opportunities.",
			},
			{
				step: "03",
				title: "Wireframing",
				description:
					"Develop low-fidelity wireframes to establish structure and layout before visual design.",
			},
			{
				step: "04",
				title: "Visual Design",
				description:
					"Create high-fidelity mockups with your brand colors, typography, and visual elements.",
			},
			{
				step: "05",
				title: "Prototyping",
				description:
					"Build interactive prototypes to test user flows and gather feedback before development.",
			},
			{
				step: "06",
				title: "Testing & Iteration",
				description:
					"Conduct usability testing and refine the design based on real user feedback.",
			},
		],
		benefits: [
			"Increased user engagement and satisfaction",
			"Higher conversion rates",
			"Reduced development costs through early validation",
			"Consistent brand experience across platforms",
			"Improved accessibility and inclusivity",
			"Better SEO through improved user metrics",
		],
		deliverables: [
			"User research documentation",
			"Wireframes and user flows",
			"High-fidelity mockups",
			"Interactive prototypes",
			"Design system documentation",
			"Responsive design files",
			"Developer handoff assets",
		],
		pricing: [
			{
				tier: "Basic",
				price: "$2,500 - $5,000",
				features: [
					"Up to 5 pages/screens",
					"User research",
					"Wireframes",
					"Visual design",
					"2 revision rounds",
					"Basic prototype",
				],
			},
			{
				tier: "Professional",
				price: "$5,000 - $15,000",
				features: [
					"Up to 15 pages/screens",
					"In-depth user research",
					"Wireframes & user flows",
					"Visual design",
					"Interactive prototype",
					"Usability testing",
					"Design system",
					"3 revision rounds",
				],
			},
			{
				tier: "Enterprise",
				price: "Custom",
				features: [
					"Unlimited pages/screens",
					"Comprehensive research",
					"Complete design system",
					"Advanced prototyping",
					"Multiple usability tests",
					"Ongoing support",
					"Unlimited revisions",
					"Priority support",
				],
			},
		],
		timeline: "4-8 weeks",
		caseStudy: {
			client: "TechStart SaaS",
			challenge:
				"Low user engagement and high churn rate due to complex, unintuitive interface.",
			solution:
				"Complete UI/UX redesign focused on simplifying workflows and improving onboarding.",
			results: [
				"156% increase in user engagement",
				"43% reduction in churn rate",
				"89% decrease in support tickets",
				"4.8/5 user satisfaction score",
			],
		},
		faq: [
			{
				question: "What's the difference between UI and UX design?",
				answer: "UI (User Interface) design focuses on the visual elements and aesthetics, while UX (User Experience) design focuses on the overall feel and usability of the product. Both are essential for creating successful digital products.",
			},
			{
				question: "Do you provide design files after the project?",
				answer: "Yes! You'll receive all design files in formats suitable for both viewing (PDF) and development (Figma, Sketch, or Adobe XD), along with all assets and documentation.",
			},
			{
				question: "Can you work with our existing brand guidelines?",
				answer: "Absolutely! We can work within your existing brand guidelines or help you create new ones if needed.",
			},
			{
				question: "Do you do user testing?",
				answer: "Yes, usability testing is included in our Professional and Enterprise packages. We conduct tests with real users to validate design decisions.",
			},
		],
	},
	"web-development": {
		id: "web-development",
		icon: <Code className="w-12 h-12" />,
		title: "Web Development",
		tagline: "Fast, Scalable, Modern Websites",
		description:
			"Build high-performance websites with cutting-edge technologies that grow with your business.",
		fullDescription: [
			"We develop modern, responsive websites using the latest technologies and best practices. Our development process ensures your website is fast, secure, and scalable.",
			"From simple landing pages to complex web applications, we create solutions that are maintainable, SEO-friendly, and optimized for conversions.",
			"We specialize in React, Next.js, and modern JavaScript frameworks, ensuring your website is built on solid, future-proof technology.",
		],
		features: [
			"React & Next.js Development",
			"Responsive Mobile-First Design",
			"Performance Optimization",
			"SEO Implementation",
			"E-commerce Integration",
			"CMS Integration",
			"API Development",
			"Progressive Web Apps (PWA)",
		],
		process: [
			{
				step: "01",
				title: "Planning & Architecture",
				description:
					"Define technical requirements, choose the right stack, and plan the project architecture.",
			},
			{
				step: "02",
				title: "Development Setup",
				description:
					"Set up development environment, version control, and CI/CD pipelines.",
			},
			{
				step: "03",
				title: "Frontend Development",
				description:
					"Build responsive, accessible interfaces with modern JavaScript frameworks.",
			},
			{
				step: "04",
				title: "Backend Integration",
				description:
					"Connect to APIs, databases, and third-party services as needed.",
			},
			{
				step: "05",
				title: "Testing & QA",
				description:
					"Comprehensive testing across devices, browsers, and scenarios.",
			},
			{
				step: "06",
				title: "Deployment & Launch",
				description:
					"Deploy to production with proper monitoring and analytics setup.",
			},
		],
		benefits: [
			"Lightning-fast page load times",
			"Superior SEO performance",
			"Reduced maintenance costs",
			"Scalable architecture",
			"Mobile-responsive design",
			"Enhanced security",
		],
		deliverables: [
			"Production-ready website",
			"Source code repository",
			"Technical documentation",
			"Deployment scripts",
			"Performance reports",
			"Training materials",
			"30-day bug fix warranty",
		],
		pricing: [
			{
				tier: "Landing Page",
				price: "$3,500 - $7,000",
				features: [
					"Single page website",
					"Responsive design",
					"Contact form",
					"Basic SEO",
					"Fast hosting setup",
					"SSL certificate",
				],
			},
			{
				tier: "Business Website",
				price: "$7,000 - $20,000",
				features: [
					"5-15 pages",
					"Custom design",
					"CMS integration",
					"Advanced SEO",
					"Analytics setup",
					"Blog functionality",
					"Contact forms",
					"Social integration",
				],
			},
			{
				tier: "E-commerce / Complex",
				price: "$20,000+",
				features: [
					"Custom functionality",
					"E-commerce platform",
					"User authentication",
					"Payment processing",
					"Admin dashboard",
					"Advanced features",
					"API integrations",
					"Ongoing support",
				],
			},
		],
		timeline: "6-12 weeks",
		caseStudy: {
			client: "GreenLeaf E-commerce",
			challenge: "Slow website with poor mobile experience leading to lost sales.",
			solution:
				"Complete rebuild with Next.js, optimized images, and streamlined checkout process.",
			results: [
				"78% faster page load times",
				"124% increase in mobile conversions",
				"45% reduction in cart abandonment",
				"PageSpeed score: 98/100",
			],
		},
		faq: [
			{
				question: "What technologies do you use?",
				answer: "We primarily use React, Next.js, TypeScript, and Tailwind CSS for frontend development, with Node.js for backend when needed. We choose the best tools for each project's specific requirements.",
			},
			{
				question: "Will my website be mobile-friendly?",
				answer: "Absolutely! All our websites are built with a mobile-first approach and are fully responsive across all devices.",
			},
			{
				question: "Do you provide hosting?",
				answer: "We can help you choose and set up the best hosting solution for your needs, whether that's Vercel, Netlify, AWS, or traditional hosting.",
			},
			{
				question: "What about ongoing maintenance?",
				answer: "We offer maintenance packages for regular updates, security patches, and performance monitoring. We also provide 30 days of free bug fixes after launch.",
			},
		],
	},
	"digital-marketing": {
		id: "digital-marketing",
		icon: <TrendingUp className="w-12 h-12" />,
		title: "Digital Marketing",
		tagline: "Data-Driven Growth Strategies",
		description:
			"Reach your target audience and grow your business with strategic digital marketing campaigns.",
		fullDescription: [
			"Our digital marketing services help you reach and engage your target audience across multiple channels. We use data-driven strategies to maximize ROI and drive sustainable growth.",
			"From SEO and content marketing to social media and paid advertising, we create comprehensive marketing strategies tailored to your business goals.",
			"We focus on measurable results, providing detailed analytics and insights to continuously optimize your campaigns for better performance.",
		],
		features: [
			"SEO Strategy & Implementation",
			"Content Marketing",
			"Social Media Marketing",
			"PPC Advertising (Google Ads)",
			"Email Marketing",
			"Conversion Rate Optimization",
			"Analytics & Reporting",
			"Marketing Automation",
		],
		process: [
			{
				step: "01",
				title: "Audit & Analysis",
				description:
					"Comprehensive audit of your current marketing efforts and competitive landscape.",
			},
			{
				step: "02",
				title: "Strategy Development",
				description:
					"Create a customized marketing strategy aligned with your business goals.",
			},
			{
				step: "03",
				title: "Implementation",
				description:
					"Execute campaigns across chosen channels with best practices.",
			},
			{
				step: "04",
				title: "Monitoring & Optimization",
				description:
					"Continuously monitor performance and optimize for better results.",
			},
			{
				step: "05",
				title: "Reporting",
				description:
					"Regular reports with insights and recommendations for improvement.",
			},
			{
				step: "06",
				title: "Scaling",
				description: "Scale successful campaigns and explore new opportunities.",
			},
		],
		benefits: [
			"Increased brand visibility",
			"Higher quality leads",
			"Better ROI on marketing spend",
			"Improved customer engagement",
			"Data-driven decision making",
			"Sustainable growth",
		],
		deliverables: [
			"Marketing strategy document",
			"SEO audit and recommendations",
			"Content calendar",
			"Campaign materials",
			"Monthly performance reports",
			"Analytics dashboard",
			"Conversion tracking setup",
		],
		pricing: [
			{
				tier: "Starter",
				price: "$1,500 - $3,000/mo",
				features: [
					"SEO optimization",
					"Content creation (4 posts/month)",
					"Social media management (2 platforms)",
					"Monthly reporting",
					"Email support",
				],
			},
			{
				tier: "Growth",
				price: "$3,000 - $7,000/mo",
				features: [
					"Advanced SEO",
					"Content creation (8 posts/month)",
					"Social media (4 platforms)",
					"PPC management ($2k+ ad spend)",
					"Email marketing",
					"Bi-weekly reporting",
					"Priority support",
				],
			},
			{
				tier: "Enterprise",
				price: "$7,000+/mo",
				features: [
					"Comprehensive strategy",
					"Unlimited content",
					"Full channel management",
					"Large ad spend management",
					"Marketing automation",
					"Weekly reporting",
					"Dedicated account manager",
				],
			},
		],
		timeline: "Ongoing (3-month minimum)",
		caseStudy: {
			client: "FitLife Wellness",
			challenge:
				"Low online visibility and limited organic traffic despite great products.",
			solution:
				"Comprehensive SEO strategy, content marketing, and targeted social media campaigns.",
			results: [
				"342% increase in organic traffic",
				"156% growth in qualified leads",
				"89% improvement in search rankings",
				"4.2x return on ad spend",
			],
		},
		faq: [
			{
				question: "How long until we see results?",
				answer: "SEO typically takes 3-6 months for significant results, while PPC and social media can show results within weeks. We provide monthly reports to track progress.",
			},
			{
				question: "Do you manage paid advertising?",
				answer: "Yes, we manage Google Ads, Facebook Ads, Instagram Ads, and other paid channels. Our ad management fee is separate from your actual ad spend budget.",
			},
			{
				question: "Can you work with our existing team?",
				answer: "Absolutely! We can collaborate with your in-house marketing team or work independently based on your preference.",
			},
			{
				question: "What platforms do you work with?",
				answer: "We work with all major platforms including Google, Facebook, Instagram, LinkedIn, Twitter, TikTok, and more, choosing the best channels for your target audience.",
			},
		],
	},
	branding: {
		id: "branding",
		icon: <Sparkles className="w-12 h-12" />,
		title: "Branding & Identity",
		tagline: "Memorable Brands That Stand Out",
		description:
			"Create a powerful brand identity that resonates with your audience and sets you apart from competitors.",
		fullDescription: [
			"Great brands don't happen by accident. They're carefully crafted to communicate your values, connect with your audience, and stand out in the marketplace.",
			"Our branding services go beyond just a logo. We develop comprehensive brand identities that include visual elements, messaging, and guidelines for consistent application across all touchpoints.",
			"Whether you're launching a new brand or refreshing an existing one, we'll help you create a memorable identity that drives recognition and loyalty.",
		],
		features: [
			"Brand Strategy Development",
			"Logo Design",
			"Visual Identity System",
			"Brand Guidelines",
			"Typography & Color Palette",
			"Business Card & Stationery",
			"Marketing Collateral",
			"Brand Implementation",
		],
		process: [
			{
				step: "01",
				title: "Discovery Workshop",
				description:
					"Deep dive into your business, values, target audience, and competitive landscape.",
			},
			{
				step: "02",
				title: "Brand Strategy",
				description:
					"Develop positioning, messaging, and personality that differentiates your brand.",
			},
			{
				step: "03",
				title: "Concept Development",
				description:
					"Create multiple logo concepts and visual direction options.",
			},
			{
				step: "04",
				title: "Refinement",
				description:
					"Refine chosen concept based on feedback and expand the visual system.",
			},
			{
				step: "05",
				title: "Brand Guidelines",
				description:
					"Create comprehensive guidelines for consistent brand application.",
			},
			{
				step: "06",
				title: "Implementation",
				description:
					"Apply brand across all necessary touchpoints and materials.",
			},
		],
		benefits: [
			"Strong brand recognition",
			"Increased customer trust",
			"Differentiation from competitors",
			"Consistent brand experience",
			"Higher perceived value",
			"Customer loyalty",
		],
		deliverables: [
			"Brand strategy document",
			"Logo files (all formats)",
			"Visual identity system",
			"Brand guidelines document",
			"Color palette",
			"Typography system",
			"Business card design",
			"Social media templates",
			"Email signature",
			"Brand presentation",
		],
		pricing: [
			{
				tier: "Logo Package",
				price: "$2,000 - $4,000",
				features: [
					"Logo design (3 concepts)",
					"Basic brand colors",
					"Logo files (all formats)",
					"Basic usage guidelines",
					"2 revision rounds",
				],
			},
			{
				tier: "Brand Identity",
				price: "$4,000 - $10,000",
				features: [
					"Brand strategy",
					"Logo design",
					"Complete visual identity",
					"Brand guidelines",
					"Business card design",
					"Social media kit",
					"Email signature",
					"3 revision rounds",
				],
			},
			{
				tier: "Complete Branding",
				price: "$10,000+",
				features: [
					"Comprehensive strategy",
					"Full identity system",
					"Detailed guidelines",
					"Marketing collateral",
					"Packaging design",
					"Website integration",
					"Brand launch support",
					"Unlimited revisions",
				],
			},
		],
		timeline: "6-10 weeks",
		caseStudy: {
			client: "Urban Bean Coffee Co.",
			challenge:
				"Generic brand identity that didn't reflect their artisanal, sustainable approach.",
			solution:
				"Complete rebrand with earthy, modern identity emphasizing sustainability and craftsmanship.",
			results: [
				"267% increase in brand recognition",
				"89% positive customer sentiment",
				"43% increase in premium product sales",
				"Featured in 3 design publications",
			],
		},
		faq: [
			{
				question: "What's included in brand guidelines?",
				answer: "Brand guidelines include logo usage rules, color palette, typography, imagery style, tone of voice, and examples of correct and incorrect applications.",
			},
			{
				question: "Can you redesign our existing logo?",
				answer: "Yes! We can refresh or completely redesign your existing logo while maintaining brand equity or taking a new direction.",
			},
			{
				question: "Do we own the final designs?",
				answer: "Yes, upon final payment, you own all rights to the designs and can use them however you need.",
			},
			{
				question: "Can you apply the brand to our website?",
				answer: "Absolutely! We can implement your new brand across your website and other digital platforms as part of our services.",
			},
		],
	},
};

const ServiceDetail: React.FC = () => {
	const { serviceId } = useParams<{ serviceId: string }>();
	const navigate = useNavigate();
	const service = serviceId ? servicesData[serviceId] : null;

	if (!service) {
		return (
			<div className="min-h-screen flex items-center justify-center">
				<div className="text-center">
					<h1 className="text-4xl font-bold text-gray-900 mb-4">
						Service Not Found
					</h1>
					<Link to="/services" className="text-indigo-600 hover:text-pink-500">
						View All Services
					</Link>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen">
			<Header />
			<main className="pt-16">
				{/* Hero Section */}
				<section className="py-20 bg-gradient-to-br from-indigo-50 via-white to-pink-50">
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
						<motion.button
							initial={{ opacity: 0, x: -20 }}
							animate={{ opacity: 1, x: 0 }}
							onClick={() => navigate("/services")}
							className="flex items-center text-gray-600 hover:text-indigo-600 mb-8 transition-colors">
							<ArrowLeft className="w-5 h-5 mr-2" />
							Back to Services
						</motion.button>

						<div className="grid lg:grid-cols-2 gap-12 items-center">
							<motion.div
								initial={{ opacity: 0, x: -30 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ duration: 0.8 }}>
								<div className="w-24 h-24 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-3xl flex items-center justify-center text-white mb-6">
									{service.icon}
								</div>
								<h1 className="text-5xl font-bold text-gray-900 mb-4">
									{service.title}
								</h1>
								<p className="text-2xl text-indigo-600 mb-6">
									{service.tagline}
								</p>
								<p className="text-xl text-gray-600 mb-8">
									{service.description}
								</p>

								<div className="flex flex-wrap gap-4">
									<Link
										to="/contact"
										className="bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-8 py-4 rounded-full hover:shadow-xl transition-all duration-300 flex items-center space-x-2">
										<span>Get Started</span>
										<ArrowRight size={20} />
									</Link>
									<button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full hover:border-indigo-500 hover:text-indigo-500 transition-all duration-300">
										View Portfolio
									</button>
								</div>
							</motion.div>

							<motion.div
								initial={{ opacity: 0, x: 30 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ duration: 0.8 }}
								className="grid grid-cols-2 gap-6">
								<div className="bg-white p-6 rounded-2xl shadow-lg">
									<Clock className="w-10 h-10 text-indigo-500 mb-3" />
									<h3 className="font-semibold text-gray-900 mb-2">
										Timeline
									</h3>
									<p className="text-gray-600">{service.timeline}</p>
								</div>
								<div className="bg-white p-6 rounded-2xl shadow-lg">
									<DollarSign className="w-10 h-10 text-pink-500 mb-3" />
									<h3 className="font-semibold text-gray-900 mb-2">
										Starting At
									</h3>
									<p className="text-gray-600">
										{service.pricing[0].price}
									</p>
								</div>
								<div className="bg-white p-6 rounded-2xl shadow-lg">
									<Users className="w-10 h-10 text-teal-500 mb-3" />
									<h3 className="font-semibold text-gray-900 mb-2">
										Team
									</h3>
									<p className="text-gray-600">
										Expert designers & developers
									</p>
								</div>
								<div className="bg-white p-6 rounded-2xl shadow-lg">
									<Shield className="w-10 h-10 text-green-500 mb-3" />
									<h3 className="font-semibold text-gray-900 mb-2">
										Guarantee
									</h3>
									<p className="text-gray-600">100% satisfaction</p>
								</div>
							</motion.div>
						</div>
					</div>
				</section>

				{/* Full Description */}
				<section className="py-20 bg-white">
					<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
						{service.fullDescription.map((paragraph, index) => (
							<motion.p
								key={index}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: index * 0.1 }}
								viewport={{ once: true }}
								className="text-lg text-gray-700 mb-6 leading-relaxed">
								{paragraph}
							</motion.p>
						))}
					</div>
				</section>

				{/* Features */}
				<section className="py-20 bg-gray-50">
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
						<motion.div
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8 }}
							viewport={{ once: true }}
							className="text-center mb-16">
							<h2 className="text-4xl font-bold text-gray-900 mb-4">
								What's Included
							</h2>
							<p className="text-xl text-gray-600">
								Comprehensive services to meet all your needs
							</p>
						</motion.div>

						<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
							{service.features.map((feature, index) => (
								<motion.div
									key={index}
									initial={{ opacity: 0, y: 30 }}
									whileInView={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.6, delay: index * 0.05 }}
									viewport={{ once: true }}
									className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300">
									<CheckCircle className="w-8 h-8 text-green-500 mb-4" />
									<h3 className="font-semibold text-gray-900">
										{feature}
									</h3>
								</motion.div>
							))}
						</div>
					</div>
				</section>

				{/* Process */}
				<section className="py-20 bg-white">
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
						<motion.div
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8 }}
							viewport={{ once: true }}
							className="text-center mb-16">
							<h2 className="text-4xl font-bold text-gray-900 mb-4">
								Our Process
							</h2>
							<p className="text-xl text-gray-600">
								A proven methodology for delivering exceptional results
							</p>
						</motion.div>

						<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
							{service.process.map((step, index) => (
								<motion.div
									key={index}
									initial={{ opacity: 0, y: 30 }}
									whileInView={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.6, delay: index * 0.1 }}
									viewport={{ once: true }}
									className="relative">
									<div className="bg-gradient-to-br from-indigo-50 to-pink-50 p-8 rounded-2xl">
										<div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xl mb-6">
											{step.step}
										</div>
										<h3 className="text-xl font-bold text-gray-900 mb-3">
											{step.title}
										</h3>
										<p className="text-gray-600">
											{step.description}
										</p>
									</div>
								</motion.div>
							))}
						</div>
					</div>
				</section>

				{/* Pricing */}
				<section className="py-20 bg-gray-50">
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
						<motion.div
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8 }}
							viewport={{ once: true }}
							className="text-center mb-16">
							<h2 className="text-4xl font-bold text-gray-900 mb-4">
								Flexible Pricing
							</h2>
							<p className="text-xl text-gray-600">
								Choose the package that fits your needs and budget
							</p>
						</motion.div>

						<div className="grid md:grid-cols-3 gap-8">
							{service.pricing.map((tier, index) => (
								<motion.div
									key={index}
									initial={{ opacity: 0, y: 30 }}
									whileInView={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.6, delay: index * 0.1 }}
									viewport={{ once: true }}
									className={`bg-white rounded-3xl p-8 ${
										index === 1
											? "ring-2 ring-indigo-500 shadow-2xl scale-105"
											: "shadow-lg"
									}`}>
									{index === 1 && (
										<div className="bg-gradient-to-r from-indigo-500 to-pink-500 text-white text-sm font-semibold px-4 py-1 rounded-full inline-block mb-4">
											Most Popular
										</div>
									)}
									<h3 className="text-2xl font-bold text-gray-900 mb-2">
										{tier.tier}
									</h3>
									<div className="text-3xl font-bold text-indigo-600 mb-6">
										{tier.price}
									</div>

									<ul className="space-y-4 mb-8">
										{tier.features.map((feature, featureIndex) => (
											<li
												key={featureIndex}
												className="flex items-start">
												<CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
												<span className="text-gray-700">
													{feature}
												</span>
											</li>
										))}
									</ul>

									<Link
										to="/contact"
										className={`block text-center px-8 py-4 rounded-full font-semibold transition-all duration-300 ${
											index === 1
												? "bg-gradient-to-r from-indigo-500 to-pink-500 text-white hover:shadow-xl"
												: "border-2 border-gray-300 text-gray-700 hover:border-indigo-500 hover:text-indigo-500"
										}`}>
										Get Started
									</Link>
								</motion.div>
							))}
						</div>
					</div>
				</section>

				{/* Case Study */}
				{service.caseStudy && (
					<section className="py-20 bg-gradient-to-br from-indigo-500 to-pink-500 text-white">
						<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
							<motion.div
								initial={{ opacity: 0, y: 30 }}
								whileInView={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.8 }}
								viewport={{ once: true }}
								className="text-center mb-12">
								<h2 className="text-4xl font-bold mb-4">Success Story</h2>
								<p className="text-xl opacity-90">
									Real results from real clients
								</p>
							</motion.div>

							<div className="grid lg:grid-cols-2 gap-12">
								<motion.div
									initial={{ opacity: 0, x: -30 }}
									whileInView={{ opacity: 1, x: 0 }}
									transition={{ duration: 0.8 }}
									viewport={{ once: true }}>
									<h3 className="text-2xl font-bold mb-4">
										Client: {service.caseStudy.client}
									</h3>

									<div className="mb-6">
										<h4 className="text-lg font-semibold mb-2 opacity-90">
											Challenge
										</h4>
										<p className="opacity-80">
											{service.caseStudy.challenge}
										</p>
									</div>

									<div>
										<h4 className="text-lg font-semibold mb-2 opacity-90">
											Solution
										</h4>
										<p className="opacity-80">
											{service.caseStudy.solution}
										</p>
									</div>
								</motion.div>

								<motion.div
									initial={{ opacity: 0, x: 30 }}
									whileInView={{ opacity: 1, x: 0 }}
									transition={{ duration: 0.8 }}
									viewport={{ once: true }}>
									<h4 className="text-lg font-semibold mb-6 opacity-90">
										Results
									</h4>
									<div className="grid grid-cols-2 gap-6">
										{service.caseStudy.results.map(
											(result, index) => (
												<div
													key={index}
													className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
													<Target className="w-8 h-8 mb-3" />
													<p className="font-semibold">
														{result}
													</p>
												</div>
											)
										)}
									</div>
								</motion.div>
							</div>
						</div>
					</section>
				)}

				{/* Benefits & Deliverables */}
				<section className="py-20 bg-white">
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
						<div className="grid lg:grid-cols-2 gap-12">
							<motion.div
								initial={{ opacity: 0, x: -30 }}
								whileInView={{ opacity: 1, x: 0 }}
								transition={{ duration: 0.8 }}
								viewport={{ once: true }}>
								<h2 className="text-3xl font-bold text-gray-900 mb-8">
									Benefits
								</h2>
								<ul className="space-y-4">
									{service.benefits.map((benefit, index) => (
										<li key={index} className="flex items-start">
											<Zap className="w-6 h-6 text-indigo-500 mr-4 flex-shrink-0 mt-1" />
											<span className="text-lg text-gray-700">
												{benefit}
											</span>
										</li>
									))}
								</ul>
							</motion.div>

							<motion.div
								initial={{ opacity: 0, x: 30 }}
								whileInView={{ opacity: 1, x: 0 }}
								transition={{ duration: 0.8 }}
								viewport={{ once: true }}>
								<h2 className="text-3xl font-bold text-gray-900 mb-8">
									Deliverables
								</h2>
								<ul className="space-y-4">
									{service.deliverables.map((deliverable, index) => (
										<li key={index} className="flex items-start">
											<CheckCircle className="w-6 h-6 text-green-500 mr-4 flex-shrink-0 mt-1" />
											<span className="text-lg text-gray-700">
												{deliverable}
											</span>
										</li>
									))}
								</ul>
							</motion.div>
						</div>
					</div>
				</section>

				{/* FAQ */}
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
								Got questions? We've got answers
							</p>
						</motion.div>

						<div className="space-y-6">
							{service.faq.map((item, index) => (
								<motion.div
									key={index}
									initial={{ opacity: 0, y: 20 }}
									whileInView={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.6, delay: index * 0.1 }}
									viewport={{ once: true }}
									className="bg-white p-6 rounded-xl shadow-md">
									<h3 className="text-xl font-bold text-gray-900 mb-3">
										{item.question}
									</h3>
									<p className="text-gray-600">{item.answer}</p>
								</motion.div>
							))}
						</div>
					</div>
				</section>

				{/* CTA */}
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
								Let's discuss your project and create something amazing
								together.
							</p>
							<div className="flex flex-wrap gap-4 justify-center">
								<Link
									to="/contact"
									className="bg-white text-indigo-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300 flex items-center space-x-2">
									<span>Start Your Project</span>
									<ArrowRight size={20} />
								</Link>
								<Link
									to="/portfolio"
									className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-colors duration-300">
									View Our Work
								</Link>
							</div>
						</motion.div>
					</div>
				</section>
			</main>
			<Footer />
		</div>
	);
};

export default ServiceDetail;
