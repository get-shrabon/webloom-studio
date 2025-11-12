import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import {
	ArrowLeft,
	ArrowRight,
	Calendar,
	Clock,
	ExternalLink,
	CheckCircle,
	TrendingUp,
	Users,
	Target,
	Zap,
	Award,
} from "lucide-react";

interface ProjectData {
	id: string;
	title: string;
	category: string;
	tagline: string;
	client: string;
	year: string;
	duration: string;
	services: string[];
	image: string;
	images: string[];
	overview: string;
	challenge: string;
	solution: string;
	approach: string[];
	results: {
		metric: string;
		value: string;
		description: string;
	}[];
	features: string[];
	technologies: string[];
	testimonial?: {
		quote: string;
		author: string;
		position: string;
		company: string;
	};
	liveUrl?: string;
}

const projectsData: Record<string, ProjectData> = {
	"ecommerce-platform": {
		id: "ecommerce-platform",
		title: "Modern E-commerce Platform",
		category: "E-commerce",
		tagline: "Revolutionizing Online Shopping Experience",
		client: "GreenLeaf Organic",
		year: "2024",
		duration: "4 months",
		services: ["UI/UX Design", "Web Development", "Digital Marketing"],
		image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
		images: [
			"https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
		],
		overview:
			"We partnered with GreenLeaf Organic to create a modern, user-friendly e-commerce platform that showcases their premium organic products while providing a seamless shopping experience.",
		challenge:
			"GreenLeaf's existing website had a high cart abandonment rate (78%) and poor mobile experience. The checkout process was confusing, and product discovery was difficult due to poor navigation and search functionality.",
		solution:
			"We designed and developed a completely new e-commerce platform with intuitive navigation, smart product recommendations, streamlined checkout, and mobile-first responsive design. The new platform integrates with their inventory system and provides real-time updates.",
		approach: [
			"Conducted user research and competitive analysis",
			"Created user personas and journey maps",
			"Designed mobile-first wireframes and prototypes",
			"Developed custom React-based frontend with Next.js",
			"Integrated with Shopify backend for inventory management",
			"Implemented advanced filtering and search",
			"Optimized for performance and SEO",
			"Conducted extensive usability testing",
		],
		results: [
			{
				metric: "Conversion Rate",
				value: "+124%",
				description: "Increased mobile conversions significantly",
			},
			{
				metric: "Cart Abandonment",
				value: "-45%",
				description: "Reduced from 78% to 43%",
			},
			{
				metric: "Page Speed",
				value: "98/100",
				description: "Google PageSpeed Insights score",
			},
			{
				metric: "Revenue",
				value: "+187%",
				description: "Increase in monthly revenue",
			},
		],
		features: [
			"Smart product recommendations",
			"One-click checkout",
			"Advanced filtering system",
			"Real-time inventory updates",
			"Wishlist and favorites",
			"Customer reviews & ratings",
			"Multi-currency support",
			"Email notifications",
		],
		technologies: [
			"React",
			"Next.js",
			"TypeScript",
			"Tailwind CSS",
			"Shopify API",
			"Stripe",
			"Vercel",
		],
		testimonial: {
			quote: "The new platform exceeded our expectations. Our sales have nearly tripled, and customer feedback has been overwhelmingly positive. Webloom Studio truly understood our vision and brought it to life.",
			author: "Sarah Mitchell",
			position: "CEO",
			company: "GreenLeaf Organic",
		},
		liveUrl: "https://example.com",
	},
	"saas-dashboard": {
		id: "saas-dashboard",
		title: "Analytics SaaS Dashboard",
		category: "SaaS / Dashboard",
		tagline: "Data Visualization Made Simple",
		client: "DataFlow Analytics",
		year: "2024",
		duration: "5 months",
		services: ["UI/UX Design", "Web Development"],
		image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
		images: [
			"https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
		],
		overview:
			"DataFlow needed a complete redesign of their analytics platform to make complex data more accessible and actionable for their enterprise clients.",
		challenge:
			"The existing dashboard was cluttered, overwhelming, and difficult to navigate. Users struggled to find key metrics, and the data visualization was unclear, leading to low user engagement and high churn.",
		solution:
			"We created a clean, intuitive dashboard with customizable widgets, real-time data updates, and interactive visualizations. The new design prioritizes the most important metrics while making all data easily accessible.",
		approach: [
			"Analyzed user behavior and pain points",
			"Simplified information architecture",
			"Created interactive prototypes",
			"Designed modular component system",
			"Developed with React and D3.js",
			"Implemented real-time data streaming",
			"Added customization capabilities",
			"Optimized for performance",
		],
		results: [
			{
				metric: "User Engagement",
				value: "+156%",
				description: "Daily active users increased",
			},
			{
				metric: "Churn Rate",
				value: "-43%",
				description: "Customer retention improved",
			},
			{
				metric: "Task Completion",
				value: "+89%",
				description: "Users complete tasks faster",
			},
			{
				metric: "Support Tickets",
				value: "-67%",
				description: "Fewer usability issues",
			},
		],
		features: [
			"Customizable dashboards",
			"Real-time data updates",
			"Interactive charts & graphs",
			"Export to PDF/Excel",
			"Team collaboration",
			"Custom alerts",
			"Dark mode",
			"Mobile responsive",
		],
		technologies: [
			"React",
			"TypeScript",
			"D3.js",
			"Recharts",
			"WebSocket",
			"Node.js",
			"PostgreSQL",
		],
		testimonial: {
			quote: "The redesign transformed our product. Our clients love the new interface, and we've seen a dramatic decrease in support tickets. Webloom Studio delivered beyond our expectations.",
			author: "Michael Chen",
			position: "Product Director",
			company: "DataFlow Analytics",
		},
	},
	"mobile-banking-app": {
		id: "mobile-banking-app",
		title: "Mobile Banking App",
		category: "Fintech / Mobile",
		tagline: "Banking Made Beautiful & Secure",
		client: "SecureBank Digital",
		year: "2023",
		duration: "6 months",
		services: ["UI/UX Design", "Mobile Development", "Branding"],
		image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
		images: [
			"https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1559526324-593bc073d938?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
		],
		overview:
			"SecureBank wanted to launch a new digital banking app that would compete with modern fintech companies while maintaining the trust and security of a traditional bank.",
		challenge:
			"Traditional banks struggle to attract younger customers who expect modern, intuitive digital experiences. The challenge was to create an app that feels contemporary and easy to use while meeting strict security and compliance requirements.",
		solution:
			"We designed a beautiful, intuitive mobile banking app with biometric authentication, instant transfers, spending insights, and investment features. The design balances simplicity with comprehensive functionality.",
		approach: [
			"Researched fintech competitors and user expectations",
			"Designed security-first user flows",
			"Created comprehensive design system",
			"Prototyped and tested with focus groups",
			"Developed for iOS and Android",
			"Implemented biometric authentication",
			"Integrated with banking APIs",
			"Conducted security audits",
		],
		results: [
			{
				metric: "App Downloads",
				value: "500K+",
				description: "In first 6 months",
			},
			{
				metric: "User Rating",
				value: "4.8/5",
				description: "Average app store rating",
			},
			{
				metric: "Digital Adoption",
				value: "+234%",
				description: "Increase in digital banking users",
			},
			{
				metric: "Transaction Volume",
				value: "+189%",
				description: "Monthly transactions through app",
			},
		],
		features: [
			"Biometric authentication",
			"Instant money transfers",
			"Bill payments",
			"Spending insights",
			"Budget tracking",
			"Investment portfolio",
			"Card controls",
			"Customer support chat",
		],
		technologies: [
			"React Native",
			"TypeScript",
			"Redux",
			"Firebase",
			"Plaid API",
			"Stripe",
			"AWS",
		],
		testimonial: {
			quote: "Webloom Studio helped us bridge the gap between traditional banking and modern fintech. Our app has received incredible feedback, and we've seen significant growth in younger demographics.",
			author: "Jennifer Torres",
			position: "Chief Digital Officer",
			company: "SecureBank Digital",
		},
	},
	"restaurant-website": {
		id: "restaurant-website",
		title: "Restaurant Website & Ordering",
		category: "Restaurant / E-commerce",
		tagline: "Bringing The Dining Experience Online",
		client: "Bella Italia Restaurant",
		year: "2024",
		duration: "2 months",
		services: ["UI/UX Design", "Web Development", "Branding"],
		image: "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
		images: [
			"https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
		],
		overview:
			"Bella Italia needed a website that captures their authentic Italian dining experience while enabling online ordering and reservations.",
		challenge:
			"During the pandemic, the restaurant needed to quickly pivot to online ordering but had no digital presence. They needed a solution that was both beautiful and functional, launching quickly without sacrificing quality.",
		solution:
			"We created an appetizing website showcasing their menu with beautiful food photography, integrated online ordering system, and table reservation functionality. The site reflects their warm, authentic Italian atmosphere.",
		approach: [
			"Fast-tracked project timeline",
			"Professional food photography",
			"Designed mobile-first menu",
			"Integrated online ordering",
			"Setup reservation system",
			"Optimized for local SEO",
			"Implemented email marketing",
			"Trained staff on system",
		],
		results: [
			{
				metric: "Online Orders",
				value: "$45K+",
				description: "Monthly online order revenue",
			},
			{
				metric: "Reservations",
				value: "+312%",
				description: "Increase in table bookings",
			},
			{
				metric: "Website Traffic",
				value: "+567%",
				description: "Growth in monthly visitors",
			},
			{
				metric: "Customer Base",
				value: "+89%",
				description: "New customer acquisition",
			},
		],
		features: [
			"Online ordering system",
			"Table reservations",
			"Digital menu",
			"Special offers",
			"Customer reviews",
			"Email notifications",
			"Loyalty program",
			"Google Maps integration",
		],
		technologies: [
			"Next.js",
			"React",
			"Tailwind CSS",
			"Stripe",
			"SendGrid",
			"Google Maps API",
		],
		testimonial: {
			quote: "Webloom Studio saved our business. The website is beautiful and has brought us so many new customers. The online ordering system works perfectly, and our regulars love the reservation feature.",
			author: "Marco Rossi",
			position: "Owner",
			company: "Bella Italia Restaurant",
		},
		liveUrl: "https://example.com",
	},
	"healthcare-platform": {
		id: "healthcare-platform",
		title: "Telemedicine Platform",
		category: "Healthcare / SaaS",
		tagline: "Making Healthcare Accessible",
		client: "HealthConnect",
		year: "2023",
		duration: "7 months",
		services: ["UI/UX Design", "Web Development", "Mobile Development"],
		image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
		images: [
			"https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
		],
		overview:
			"HealthConnect needed a comprehensive telemedicine platform connecting patients with healthcare providers through secure video consultations, appointment booking, and prescription management.",
		challenge:
			"Creating a HIPAA-compliant platform that is both secure and user-friendly for patients of all ages while integrating with existing healthcare systems and insurance providers.",
		solution:
			"We built a secure, scalable telemedicine platform with encrypted video calls, electronic health records, prescription management, and seamless insurance integration. The platform is accessible via web and mobile.",
		approach: [
			"Ensured HIPAA compliance",
			"Designed for accessibility",
			"Built secure video infrastructure",
			"Integrated with EHR systems",
			"Developed insurance verification",
			"Created patient portal",
			"Implemented e-prescriptions",
			"Extensive security testing",
		],
		results: [
			{
				metric: "Consultations",
				value: "50K+",
				description: "Monthly video consultations",
			},
			{
				metric: "Patient Satisfaction",
				value: "4.9/5",
				description: "Average rating",
			},
			{
				metric: "Wait Time",
				value: "-78%",
				description: "Reduced patient wait times",
			},
			{
				metric: "Provider Network",
				value: "1,200+",
				description: "Healthcare providers onboarded",
			},
		],
		features: [
			"Secure video consultations",
			"Appointment booking",
			"Electronic health records",
			"E-prescriptions",
			"Insurance verification",
			"Payment processing",
			"Health tracking",
			"Multi-language support",
		],
		technologies: [
			"React",
			"Next.js",
			"Node.js",
			"WebRTC",
			"PostgreSQL",
			"Redis",
			"AWS",
			"Twilio",
		],
		testimonial: {
			quote: "The platform has revolutionized how we deliver healthcare. Webloom Studio understood the complexity of healthcare regulations and built a system that is both compliant and user-friendly.",
			author: "Dr. Emily Watson",
			position: "Medical Director",
			company: "HealthConnect",
		},
	},
	"real-estate-portal": {
		id: "real-estate-portal",
		title: "Real Estate Portal",
		category: "Real Estate / Marketplace",
		tagline: "Find Your Dream Home",
		client: "HomeSeeker",
		year: "2024",
		duration: "5 months",
		services: ["UI/UX Design", "Web Development", "Digital Marketing"],
		image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
		images: [
			"https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
		],
		overview:
			"HomeSeeker wanted to create a modern property listing platform with advanced search, virtual tours, and seamless agent-buyer communication.",
		challenge:
			"Differentiating in a crowded market while providing superior search functionality, making it easy for users to find properties matching their specific criteria.",
		solution:
			"We developed an intuitive real estate portal with AI-powered property recommendations, interactive maps, virtual tours, and direct messaging with agents. The platform includes both buyer and seller portals.",
		approach: [
			"Built advanced search algorithm",
			"Integrated mapping APIs",
			"Created virtual tour system",
			"Designed agent dashboard",
			"Implemented CRM features",
			"Added mortgage calculator",
			"Optimized for local SEO",
			"Mobile app development",
		],
		results: [
			{
				metric: "Property Listings",
				value: "25K+",
				description: "Active property listings",
			},
			{
				metric: "Monthly Users",
				value: "180K+",
				description: "Unique monthly visitors",
			},
			{
				metric: "Lead Generation",
				value: "+423%",
				description: "Increase for agents",
			},
			{
				metric: "Avg. Time on Site",
				value: "8.5 min",
				description: "High engagement rate",
			},
		],
		features: [
			"Advanced property search",
			"Interactive maps",
			"Virtual 3D tours",
			"Mortgage calculator",
			"Saved searches & alerts",
			"Agent messaging",
			"Property comparison",
			"Neighborhood insights",
		],
		technologies: [
			"Next.js",
			"React",
			"TypeScript",
			"Mapbox",
			"Prisma",
			"PostgreSQL",
			"AWS S3",
		],
		testimonial: {
			quote: "The platform has exceeded all our expectations. The search functionality is incredible, and our agents love the built-in CRM features. We've seen tremendous growth since launch.",
			author: "David Martinez",
			position: "Founder & CEO",
			company: "HomeSeeker",
		},
		liveUrl: "https://example.com",
	},
};

const ProjectDetail: React.FC = () => {
	const { projectId } = useParams<{ projectId: string }>();
	const navigate = useNavigate();
	const project = projectId ? projectsData[projectId] : null;

	// Get other projects for "More Projects" section
	const otherProjects = Object.values(projectsData)
		.filter((p) => p.id !== projectId)
		.slice(0, 3);

	if (!project) {
		return (
			<div className="min-h-screen flex items-center justify-center">
				<div className="text-center">
					<h1 className="text-4xl font-bold text-gray-900 mb-4">
						Project Not Found
					</h1>
					<Link to="/portfolio" className="text-indigo-600 hover:text-pink-500">
						View All Projects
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
				<section className="py-12 bg-gradient-to-br from-indigo-50 via-white to-pink-50">
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
						<motion.button
							initial={{ opacity: 0, x: -20 }}
							animate={{ opacity: 1, x: 0 }}
							onClick={() => navigate("/portfolio")}
							className="flex items-center text-gray-600 hover:text-indigo-600 mb-8 transition-colors">
							<ArrowLeft className="w-5 h-5 mr-2" />
							Back to Portfolio
						</motion.button>

						<div className="grid lg:grid-cols-2 gap-12 items-start">
							<motion.div
								initial={{ opacity: 0, x: -30 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ duration: 0.8 }}>
								<div className="inline-block px-4 py-2 bg-indigo-100 text-indigo-600 rounded-full text-sm font-semibold mb-4">
									{project.category}
								</div>
								<h1 className="text-5xl font-bold text-gray-900 mb-4">
									{project.title}
								</h1>
								<p className="text-2xl text-gray-600 mb-6">
									{project.tagline}
								</p>
								<p className="text-lg text-gray-700 mb-8">
									{project.overview}
								</p>

								<div className="grid grid-cols-2 gap-6 mb-8">
									<div>
										<div className="flex items-center text-gray-600 mb-2">
											<Users className="w-5 h-5 mr-2" />
											<span className="font-semibold">Client</span>
										</div>
										<p className="text-gray-900">{project.client}</p>
									</div>
									<div>
										<div className="flex items-center text-gray-600 mb-2">
											<Calendar className="w-5 h-5 mr-2" />
											<span className="font-semibold">Year</span>
										</div>
										<p className="text-gray-900">{project.year}</p>
									</div>
									<div>
										<div className="flex items-center text-gray-600 mb-2">
											<Clock className="w-5 h-5 mr-2" />
											<span className="font-semibold">
												Duration
											</span>
										</div>
										<p className="text-gray-900">
											{project.duration}
										</p>
									</div>
									<div>
										<div className="flex items-center text-gray-600 mb-2">
											<Target className="w-5 h-5 mr-2" />
											<span className="font-semibold">
												Services
											</span>
										</div>
										<p className="text-gray-900">
											{project.services.join(", ")}
										</p>
									</div>
								</div>

								{project.liveUrl && (
									<a
										href={project.liveUrl}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex items-center bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-8 py-4 rounded-full hover:shadow-xl transition-all duration-300 space-x-2">
										<span>Visit Live Site</span>
										<ExternalLink size={20} />
									</a>
								)}
							</motion.div>

							<motion.div
								initial={{ opacity: 0, scale: 0.95 }}
								animate={{ opacity: 1, scale: 1 }}
								transition={{ duration: 0.8 }}
								className="relative">
								<img
									src={project.image}
									alt={project.title}
									className="w-full rounded-3xl shadow-2xl"
								/>
							</motion.div>
						</div>
					</div>
				</section>

				{/* Challenge & Solution */}
				<section className="py-20 bg-white">
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
						<div className="grid lg:grid-cols-2 gap-12">
							<motion.div
								initial={{ opacity: 0, y: 30 }}
								whileInView={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.8 }}
								viewport={{ once: true }}>
								<h2 className="text-3xl font-bold text-gray-900 mb-6">
									The Challenge
								</h2>
								<p className="text-lg text-gray-700 leading-relaxed">
									{project.challenge}
								</p>
							</motion.div>

							<motion.div
								initial={{ opacity: 0, y: 30 }}
								whileInView={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.8, delay: 0.2 }}
								viewport={{ once: true }}>
								<h2 className="text-3xl font-bold text-gray-900 mb-6">
									The Solution
								</h2>
								<p className="text-lg text-gray-700 leading-relaxed">
									{project.solution}
								</p>
							</motion.div>
						</div>
					</div>
				</section>

				{/* Results */}
				<section className="py-20 bg-gradient-to-br from-indigo-500 to-pink-500 text-white">
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
						<motion.div
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8 }}
							viewport={{ once: true }}
							className="text-center mb-16">
							<h2 className="text-4xl font-bold mb-4">
								Measurable Results
							</h2>
							<p className="text-xl opacity-90">
								Data-driven success metrics
							</p>
						</motion.div>

						<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
							{project.results.map((result, index) => (
								<motion.div
									key={index}
									initial={{ opacity: 0, y: 30 }}
									whileInView={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.6, delay: index * 0.1 }}
									viewport={{ once: true }}
									className="text-center">
									<div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
										<TrendingUp className="w-12 h-12 mx-auto mb-4" />
										<div className="text-4xl font-bold mb-2">
											{result.value}
										</div>
										<div className="text-lg font-semibold mb-2">
											{result.metric}
										</div>
										<div className="text-sm opacity-80">
											{result.description}
										</div>
									</div>
								</motion.div>
							))}
						</div>
					</div>
				</section>

				{/* Approach */}
				<section className="py-20 bg-gray-50">
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
						<motion.div
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8 }}
							viewport={{ once: true }}
							className="text-center mb-16">
							<h2 className="text-4xl font-bold text-gray-900 mb-4">
								Our Approach
							</h2>
							<p className="text-xl text-gray-600">
								How we delivered success
							</p>
						</motion.div>

						<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
							{project.approach.map((step, index) => (
								<motion.div
									key={index}
									initial={{ opacity: 0, y: 30 }}
									whileInView={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.6, delay: index * 0.05 }}
									viewport={{ once: true }}
									className="bg-white p-6 rounded-xl shadow-md">
									<div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-lg flex items-center justify-center text-white font-bold mb-4">
										{index + 1}
									</div>
									<p className="text-gray-700">{step}</p>
								</motion.div>
							))}
						</div>
					</div>
				</section>

				{/* Features & Technologies */}
				<section className="py-20 bg-white">
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
						<div className="grid lg:grid-cols-2 gap-16">
							<motion.div
								initial={{ opacity: 0, x: -30 }}
								whileInView={{ opacity: 1, x: 0 }}
								transition={{ duration: 0.8 }}
								viewport={{ once: true }}>
								<h2 className="text-3xl font-bold text-gray-900 mb-8">
									Key Features
								</h2>
								<ul className="space-y-4">
									{project.features.map((feature, index) => (
										<li key={index} className="flex items-start">
											<CheckCircle className="w-6 h-6 text-green-500 mr-4 flex-shrink-0 mt-1" />
											<span className="text-lg text-gray-700">
												{feature}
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
									Technologies Used
								</h2>
								<div className="flex flex-wrap gap-3">
									{project.technologies.map((tech, index) => (
										<span
											key={index}
											className="px-4 py-2 bg-gradient-to-r from-indigo-50 to-pink-50 text-gray-800 rounded-full font-medium">
											{tech}
										</span>
									))}
								</div>

								<div className="mt-12">
									<div className="bg-gradient-to-br from-indigo-50 to-pink-50 rounded-2xl p-8">
										<Zap className="w-12 h-12 text-indigo-600 mb-4" />
										<h3 className="text-xl font-bold text-gray-900 mb-2">
											Want similar results?
										</h3>
										<p className="text-gray-700 mb-6">
											Let's discuss how we can help transform your
											digital presence.
										</p>
										<Link
											to="/contact"
											className="inline-flex items-center bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-6 py-3 rounded-full hover:shadow-lg transition-all duration-300 space-x-2">
											<span>Start Your Project</span>
											<ArrowRight size={18} />
										</Link>
									</div>
								</div>
							</motion.div>
						</div>
					</div>
				</section>

				{/* Image Gallery */}
				<section className="py-20 bg-gray-50">
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
						<motion.div
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8 }}
							viewport={{ once: true }}
							className="text-center mb-16">
							<h2 className="text-4xl font-bold text-gray-900 mb-4">
								Project Gallery
							</h2>
							<p className="text-xl text-gray-600">
								Visual showcase of the project
							</p>
						</motion.div>

						<div className="grid md:grid-cols-3 gap-8">
							{project.images.map((image, index) => (
								<motion.div
									key={index}
									initial={{ opacity: 0, scale: 0.9 }}
									whileInView={{ opacity: 1, scale: 1 }}
									transition={{ duration: 0.6, delay: index * 0.1 }}
									viewport={{ once: true }}
									className="overflow-hidden rounded-2xl shadow-lg group cursor-pointer">
									<img
										src={image}
										alt={`${project.title} screenshot ${index + 1}`}
										className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
									/>
								</motion.div>
							))}
						</div>
					</div>
				</section>

				{/* Testimonial */}
				{project.testimonial && (
					<section className="py-20 bg-white">
						<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
							<motion.div
								initial={{ opacity: 0, y: 30 }}
								whileInView={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.8 }}
								viewport={{ once: true }}
								className="text-center">
								<Award className="w-16 h-16 text-indigo-600 mx-auto mb-8" />
								<blockquote className="text-2xl text-gray-700 italic mb-8">
									"{project.testimonial.quote}"
								</blockquote>
								<div className="flex items-center justify-center space-x-4">
									<div className="text-left">
										<div className="font-bold text-gray-900">
											{project.testimonial.author}
										</div>
										<div className="text-gray-600">
											{project.testimonial.position} at{" "}
											{project.testimonial.company}
										</div>
									</div>
								</div>
							</motion.div>
						</div>
					</section>
				)}

				{/* More Projects */}
				<section className="py-20 bg-gray-50">
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
						<motion.div
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8 }}
							viewport={{ once: true }}
							className="text-center mb-16">
							<h2 className="text-4xl font-bold text-gray-900 mb-4">
								More Projects
							</h2>
							<p className="text-xl text-gray-600">
								Explore our other work
							</p>
						</motion.div>

						<div className="grid md:grid-cols-3 gap-8">
							{otherProjects.map((otherProject, index) => (
								<motion.div
									key={otherProject.id}
									initial={{ opacity: 0, y: 30 }}
									whileInView={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.6, delay: index * 0.1 }}
									viewport={{ once: true }}>
									<Link
										to={`/portfolio/${otherProject.id}`}
										className="group block">
										<div className="relative overflow-hidden rounded-2xl shadow-lg mb-4">
											<img
												src={otherProject.image}
												alt={otherProject.title}
												className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
											/>
											<div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
										</div>
										<div className="px-2">
											<div className="text-sm text-indigo-600 font-semibold mb-2">
												{otherProject.category}
											</div>
											<h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
												{otherProject.title}
											</h3>
											<p className="text-gray-600">
												{otherProject.tagline}
											</p>
										</div>
									</Link>
								</motion.div>
							))}
						</div>

						<div className="text-center mt-12">
							<Link
								to="/portfolio"
								className="inline-flex items-center bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-8 py-4 rounded-full hover:shadow-xl transition-all duration-300 space-x-2">
								<span>View All Projects</span>
								<ArrowRight size={20} />
							</Link>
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
								Ready to Create Your Success Story?
							</h2>
							<p className="text-xl text-white/90 mb-8">
								Let's build something amazing together.
							</p>
							<Link
								to="/contact"
								className="inline-block bg-white text-indigo-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300">
								Start Your Project Today
							</Link>
						</motion.div>
					</div>
				</section>
			</main>
			<Footer />
		</div>
	);
};

export default ProjectDetail;
