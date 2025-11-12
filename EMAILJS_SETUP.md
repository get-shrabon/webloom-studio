# EmailJS Setup Guide - Detailed Instructions

This guide will help you set up EmailJS so the contact form sends emails to
**getshrabon@gmail.com**.

## 📧 What is EmailJS?

EmailJS is a free service that allows you to send emails directly from your website
without a backend server. It's perfect for contact forms!

## 🆓 Free Plan Includes:

-   200 emails per month
-   No credit card required
-   All features included

---

## Step-by-Step Setup

### Step 1: Create EmailJS Account

1. Open your browser and go to: **https://www.emailjs.com/**
2. Click **"Sign Up"** button (top right)
3. Enter your email and create a password
4. Click **"Sign Up"**
5. Check your email and verify your account

---

### Step 2: Add Gmail Service

1. After logging in, click **"Email Services"** in the left sidebar
2. Click the **"Add New Service"** button
3. Select **"Gmail"** from the list
4. Click **"Connect Account"**
5. Log in with **getshrabon@gmail.com** (or your preferred email)
6. Allow EmailJS to access your Gmail
7. You'll see your **Service ID** (something like `service_abc123`)
8. **IMPORTANT**: Copy this Service ID and save it somewhere

---

### Step 3: Create Email Template

1. Click **"Email Templates"** in the left sidebar
2. Click **"Create New Template"**
3. Give it a name: **"Webloom Contact Form"**

4. **Set up the template fields:**

**Subject Line:**

```
New Contact Form Submission from {{from_name}}
```

**Content (Body):**

```
You have received a new message from your Webloom Studio website.

═══════════════════════════════════════
CONTACT INFORMATION
═══════════════════════════════════════

Name:         {{from_name}}
Email:        {{from_email}}
Phone:        {{phone}}
Company:      {{company}}

═══════════════════════════════════════
PROJECT DETAILS
═══════════════════════════════════════

Service:      {{service}}
Budget:       {{budget}}

═══════════════════════════════════════
MESSAGE
═══════════════════════════════════════

{{message}}

═══════════════════════════════════════
This email was sent from the Webloom Studio contact form.
You can reply directly to: {{reply_to}}
═══════════════════════════════════════
```

5. Click **"Save"**
6. You'll see your **Template ID** (something like `template_xyz789`)
7. **IMPORTANT**: Copy this Template ID and save it

---

### Step 4: Get Your Public Key

1. Click on your **profile/account name** (top right)
2. Select **"Account"** from the dropdown
3. Go to **"API Keys"** tab (or "General" section)
4. You'll see your **Public Key** (something like `abcdefGHIJKLMN`)
5. **IMPORTANT**: Copy this Public Key and save it

---

### Step 5: Update Your Website Configuration

Now that you have all three keys, open your project and update the configuration:

1. Open the file: **`src/config/emailjs.ts`**

2. Replace the placeholder values:

```typescript
// Before:
export const EMAILJS_CONFIG = {
	SERVICE_ID: "service_webloom",
	TEMPLATE_ID: "template_contact",
	PUBLIC_KEY: "YOUR_PUBLIC_KEY_HERE",
};

// After (with your actual values):
export const EMAILJS_CONFIG = {
	SERVICE_ID: "service_abc123", // Your Service ID from Step 2
	TEMPLATE_ID: "template_xyz789", // Your Template ID from Step 3
	PUBLIC_KEY: "abcdefGHIJKLMN", // Your Public Key from Step 4
};
```

3. **Save the file**

---

### Step 6: Test Your Contact Form

1. Make sure your development server is running:

    ```bash
    npm run dev
    ```

2. Open your browser and go to: **http://localhost:5173**

3. Navigate to the **Contact** page

4. Fill out the form with test data:

    - Name: Test User
    - Email: your@email.com
    - Phone: 123-456-7890
    - Company: Test Company
    - Service: Select any service
    - Budget: Select any budget
    - Message: This is a test message

5. Click **"Send Message"**

6. You should see:
    - A success message on the website
    - An email in **getshrabon@gmail.com** inbox within 1-2 minutes

---

## 🎯 Troubleshooting

### Problem: Emails not sending

**Check these things:**

1. **Verify your Service ID, Template ID, and Public Key**

    - Open `src/config/emailjs.ts`
    - Make sure all three values are correct
    - No extra spaces or quotes

2. **Check Gmail connection**

    - Go to EmailJS dashboard
    - Click "Email Services"
    - Make sure Gmail is connected and shows "Active"

3. **Check browser console**

    - Open browser Developer Tools (F12)
    - Look for error messages
    - Common errors will show what's wrong

4. **Verify template variables**
    - Go to EmailJS → Email Templates
    - Click on your template
    - Make sure all variable names match:
        - `{{from_name}}`, `{{from_email}}`, `{{phone}}`, etc.

### Problem: "Invalid public key" error

-   Double-check your PUBLIC_KEY in `src/config/emailjs.ts`
-   Make sure it exactly matches the key in EmailJS dashboard
-   Try copying it again from EmailJS

### Problem: Emails going to spam

-   Check your Gmail spam folder
-   Mark the email as "Not Spam"
-   Future emails should arrive in inbox

---

## 📊 EmailJS Dashboard Features

### Monitor Your Emails

1. Go to **EmailJS Dashboard**
2. Click **"Email Logs"**
3. You can see:
    - All sent emails
    - Success/failure status
    - Error messages if any
    - Usage statistics

### Free Plan Limits

-   ✅ 200 emails per month
-   ✅ All features included
-   ✅ No credit card required
-   ⚠️ After 200 emails, upgrade to paid plan or wait for next month

---

## 🔒 Security Notes

### ✅ Safe to Use

-   The Public Key is meant to be public (in frontend code)
-   EmailJS handles security on their end
-   No sensitive credentials are exposed

### 🛡️ Best Practices

1. **Don't commit** Service ID and Template ID to public repositories
2. **Use environment variables** for production (optional)
3. **Enable reCAPTCHA** in EmailJS (optional, prevents spam)

---

## 🎓 Additional Resources

-   **EmailJS Documentation**: https://www.emailjs.com/docs/
-   **Video Tutorial**: https://www.youtube.com/results?search_query=emailjs+tutorial
-   **Support**: support@emailjs.com

---

## ✅ Checklist

Before marking setup complete, make sure:

-   [ ] EmailJS account created and verified
-   [ ] Gmail connected as email service
-   [ ] Email template created with all variables
-   [ ] Service ID copied to `src/config/emailjs.ts`
-   [ ] Template ID copied to `src/config/emailjs.ts`
-   [ ] Public Key copied to `src/config/emailjs.ts`
-   [ ] Test email sent successfully
-   [ ] Email received at getshrabon@gmail.com

---

## 🆘 Need Help?

If you're still having issues:

1. Check the browser console for errors
2. Look at EmailJS dashboard "Email Logs"
3. Email: getshrabon@gmail.com
4. Include:
    - Error message (screenshot)
    - Browser console logs
    - What step you're stuck on

---

**That's it! Your contact form should now be working perfectly! 🎉**
