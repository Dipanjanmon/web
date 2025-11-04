# Portfolio Contact Form Backend Setup Guide

This guide provides two solutions for setting up a contact form that sends emails to your Gmail:

## 🚀 Quick Start (Recommended): EmailJS Solution

EmailJS is the easiest way to get your contact form working without setting up a server.

### Step 1: Set up EmailJS Account

1. **Create Account**
   - Go to [https://www.emailjs.com/](https://www.emailjs.com/)
   - Sign up for a free account (supports 200 emails/month)

2. **Add Email Service**
   - In your EmailJS dashboard, go to "Email Services"
   - Click "Add Service"
   - Choose **Gmail**
   - Follow the setup instructions to connect your Gmail account
   - **Important**: Note down your **Service ID**

3. **Create Email Template**
   - Go to "Email Templates"
   - Click "Create New Template"
   - Use this template:

   **Template Name**: `portfolio_contact`
   
   **Subject**: `New Portfolio Contact: {{subject}}`
   
   **Content**:
   ```
   Hello Dipanjan,

   You have received a new message from your portfolio contact form:

   Name: {{from_name}}
   Email: {{from_email}}
   Subject: {{subject}}

   Message:
   {{message}}

   ---
   This message was sent from your portfolio website.
   Reply directly to: {{from_email}}
   Sent at: {{sent_at}}
   ```
   
   - Save and note down your **Template ID**

4. **Get Your Public Key**
   - Go to "Integration" in your dashboard
   - Copy your **Public Key**

### Step 2: Update Your Code

1. **Update app.js**
   - Find the line: `emailjs.init("YOUR_PUBLIC_KEY");`
   - Replace `YOUR_PUBLIC_KEY` with your actual EmailJS public key
   
   - Find the line: `"YOUR_SERVICE_ID"`
   - Replace with your actual Service ID
   
   - Find the line: `"YOUR_TEMPLATE_ID"`
   - Replace with your actual Template ID

2. **Test the Form**
   - Open your portfolio website
   - Fill out the contact form
   - Submit it
   - Check your Gmail inbox for the message

### Example Configuration:
```javascript
// In app.js, replace these lines:
emailjs.init("user_abcd1234efgh5678"); // Your actual public key
// ...
const response = await emailjs.send(
    "service_gmail123", // Your actual service ID
    "template_abc123",  // Your actual template ID
    // ... rest of the code
);
```

---

## 🛠️ Advanced Solution: Node.js Backend

Use this if you want more control and professional email handling.

### Step 1: Set up Gmail App Password

1. **Enable 2-Factor Authentication**
   - Go to your Google Account settings
   - Security → 2-Step Verification
   - Enable 2FA if not already enabled

2. **Generate App Password**
   - In Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate a password for "Mail"
   - **Important**: Save this password securely

### Step 2: Install Backend Dependencies

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install
```

### Step 3: Configure Environment

1. **Create .env file**
   ```bash
   cp .env.example .env
   ```

2. **Edit .env file**
   ```env
   # Server Configuration
   PORT=3001
   NODE_ENV=development

   # Email Configuration
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_SECURE=false
   SMTP_USER=dipanajnmon09@gmail.com
   SMTP_PASS=your_gmail_app_password_here

   # Recipient Email
   TO_EMAIL=dipanajnmon09@gmail.com

   # CORS Origins
   CORS_ORIGINS=http://localhost:8080,http://127.0.0.1:8080
   ```

### Step 4: Update Frontend Code

1. **Replace the contact form function**
   - In `app.js`, replace `initContactForm()` with the code from `backend/contact-backend.js`
   - Or include the backend script and call `initContactFormBackend()` instead

2. **Update API endpoint if needed**
   - The default is `http://localhost:3001/api/contact`
   - Change this if you deploy to a different server

### Step 5: Run the Backend

```bash
# Development mode (auto-restart on changes)
npm run dev

# OR Production mode
npm start
```

Your backend will be running at `http://localhost:3001`

### Step 6: Test Everything

1. **Check backend health**
   - Visit: `http://localhost:3001/api/health`
   - Should return: `{"status":"OK",...}`

2. **Test contact form**
   - Fill out and submit your contact form
   - Check Gmail for the formatted email

---

## 📧 Email Delivery Tips

### For EmailJS:
- Free tier: 200 emails/month
- Emails sent from EmailJS servers
- No server maintenance required
- Great for personal portfolios

### For Node.js Backend:
- Unlimited emails (Gmail limits apply)
- Professional email formatting
- Full control over email content
- Can add database logging
- Better for business use

### Troubleshooting:

**EmailJS Issues:**
- Check console for errors
- Verify your service/template IDs
- Make sure EmailJS library is loaded
- Check network tab for failed requests

**Backend Issues:**
- Ensure .env file is properly configured
- Check if port 3001 is available
- Verify Gmail app password is correct
- Check server logs for errors
- Make sure CORS is properly configured

**Gmail Issues:**
- Use App Password, not regular password
- Enable 2-Factor Authentication first
- Check spam folder for test emails
- Verify SMTP settings are correct

---

## 🔒 Security Notes

1. **Never commit sensitive data**
   - Add `.env` to `.gitignore`
   - Don't share API keys publicly

2. **Rate Limiting**
   - Backend includes rate limiting (5 requests per 15 minutes)
   - Prevents spam and abuse

3. **Input Validation**
   - Both solutions include form validation
   - Backend has server-side validation too

4. **CORS Configuration**
   - Backend only allows requests from your domain
   - Prevents unauthorized usage

---

## 🚀 Deployment

### EmailJS (No deployment needed)
- Works directly from your static site
- No server required

### Node.js Backend
- Deploy to Heroku, DigitalOcean, or AWS
- Update CORS_ORIGINS with your production domain
- Set NODE_ENV=production
- Use environment variables for sensitive data

Choose the solution that best fits your needs. EmailJS is perfect for quick setup, while the Node.js backend offers more control and professional features.