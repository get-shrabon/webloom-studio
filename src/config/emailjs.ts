// EmailJS Configuration
// Sign up at https://www.emailjs.com/ to get your credentials

export const EMAILJS_CONFIG = {
	// Get your Service ID from EmailJS dashboard
	SERVICE_ID: "service_webloom",

	// Get your Template ID from EmailJS dashboard
	TEMPLATE_ID: "template_7wstf1g",

	// Get your Public Key from EmailJS dashboard
	PUBLIC_KEY: "uNshrV4uzQG9Cjdtg",
};

// Email configuration
export const EMAIL_CONFIG = {
	TO_EMAIL: "getshrabon@gmail.com",
	FROM_NAME: "Webloom Studio Contact Form",
};

/*
 * Setup Instructions:
 *
 * 1. Go to https://www.emailjs.com/ and create a free account
 *
 * 2. Add an Email Service:
 *    - Go to Email Services
 *    - Click "Add New Service"
 *    - Choose your email provider (Gmail recommended)
 *    - Connect your email (getshrabon@gmail.com)
 *    - Copy the Service ID and replace 'service_webloom' above
 *
 * 3. Create an Email Template:
 *    - Go to Email Templates
 *    - Click "Create New Template"
 *    - Use this template content:
 *
 *    Subject: New Contact Form Submission from {{from_name}}
 *
 *    Body:
 *    You have received a new message from your website contact form.
 *
 *    Contact Information:
 *    ---------------------
 *    Name: {{from_name}}
 *    Email: {{from_email}}
 *    Phone: {{phone}}
 *    Company: {{company}}
 *
 *    Project Details:
 *    ----------------
 *    Service Interested: {{service}}
 *    Budget Range: {{budget}}
 *
 *    Message:
 *    --------
 *    {{message}}
 *
 *    ---------------------
 *    This email was sent from the Webloom Studio contact form.
 *    Reply to: {{reply_to}}
 *
 * 4. Get your Public Key:
 *    - Go to Account > API Keys
 *    - Copy your Public Key
 *    - Replace 'YOUR_PUBLIC_KEY_HERE' above
 *
 * 5. Test the form on your website!
 */
