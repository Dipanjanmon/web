// EmailJS Configuration
// Replace these values with your actual EmailJS credentials

const EMAILJS_CONFIG = {
    // Your EmailJS Public Key (found in your EmailJS dashboard)
    PUBLIC_KEY: "YOUR_EMAILJS_PUBLIC_KEY",
    
    // Your EmailJS Service ID (created in EmailJS dashboard)
    SERVICE_ID: "YOUR_EMAILJS_SERVICE_ID",
    
    // Your EmailJS Template ID (created in EmailJS dashboard)
    TEMPLATE_ID: "YOUR_EMAILJS_TEMPLATE_ID"
};

// How to set up EmailJS:
/*
1. Go to https://www.emailjs.com/
2. Create a free account
3. In your dashboard:
   
   a) Add Email Service:
      - Go to "Email Services"
      - Click "Add Service"
      - Choose Gmail (or your preferred email provider)
      - Follow the setup instructions
      - Note your Service ID
   
   b) Create Email Template:
      - Go to "Email Templates"
      - Click "Create New Template"
      - Use this template structure:
      
      Subject: New Contact Form Message: {{subject}}
      
      Content:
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
   
   c) Get your credentials:
      - Go to "Integration"
      - Copy your Public Key
      - Note your Service ID and Template ID
      
4. Replace the values in app.js with your actual credentials:
   - Replace "YOUR_PUBLIC_KEY" with your actual public key
   - Replace "YOUR_SERVICE_ID" with your actual service ID  
   - Replace "YOUR_TEMPLATE_ID" with your actual template ID

5. Test the form to ensure emails are being sent to dipanajnmon09@gmail.com
*/

// Export configuration (if using modules)
// export default EMAILJS_CONFIG;