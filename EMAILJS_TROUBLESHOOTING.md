# 🐛 EmailJS Troubleshooting Guide

## 🚨 Common Issues & Solutions

### Issue 1: Wrong Public Key
**Problem**: You're using `"service_ig66c8g"` as your public key, but this looks like a Service ID.

**Solution**: 
1. Go to [EmailJS Dashboard](https://emailjs.com/admin)
2. Click "Integration" in the sidebar
3. Copy your **Public Key** (usually starts with letters/numbers, not "service_")
4. Replace the public key in your code

### Issue 2: Mixed Up IDs
**Current Configuration in your code:**
- Public Key: `"service_ig66c8g"` ❌ (This is a Service ID)
- Service ID: `"service_ig66c8g"` ✅ 
- Template ID: `"template_qhx75ib"` ✅

**What you need:**
- Public Key: `YOUR_ACTUAL_PUBLIC_KEY` (get from Integration page)
- Service ID: `"service_ig66c8g"` (keep this)
- Template ID: `"template_qhx75ib"` (keep this)

---

## 🔧 Step-by-Step Fix

### Step 1: Get Your Correct Public Key
1. Open [EmailJS Dashboard](https://emailjs.com/admin)
2. Click **"Integration"** in the left sidebar
3. You'll see something like this:
   ```
   Public Key: jYAn8GjYWOYBCNXvN
   ```
4. Copy this public key

### Step 2: Test Your Configuration
1. Open the debug tool: `emailjs-debug.html` in your browser
2. Enter your correct credentials:
   - **Public Key**: `YOUR_ACTUAL_PUBLIC_KEY` (from step 1)
   - **Service ID**: `service_ig66c8g`
   - **Template ID**: `template_qhx75ib`
3. Click "Test Connection"
4. If successful, click "Send Test Email"

### Step 3: Update Your Portfolio Code
Once the debug tool works, update your `app.js`:

```javascript
emailjs.init("YOUR_ACTUAL_PUBLIC_KEY_HERE"); // Not "service_ig66c8g"
```

---

## 🔍 Debug Steps

### Open Browser Console
1. Press `F12` or right-click → "Inspect"
2. Go to "Console" tab
3. Try submitting your contact form
4. Look for error messages

### Common Error Messages:

**"EmailJS library not loaded"**
- Solution: Check if EmailJS script is in your HTML head

**"Authentication failed (401)"**
- Solution: Wrong public key

**"Service not found (404)"** 
- Solution: Wrong service ID or template ID

**"Invalid request (400)"**
- Solution: Template variables don't match

---

## 🧪 Using the Debug Tool

I've created `emailjs-debug.html` for you. Here's how to use it:

### Step 1: Open Debug Tool
```bash
# Navigate to your web folder
cd "d:\DipanjanPortfolio\web"

# Open the debug tool in browser
start emailjs-debug.html
```

### Step 2: Test Configuration
1. Enter your EmailJS credentials
2. Click "Test Connection"
3. If it passes, click "Send Test Email"
4. Check your Gmail inbox

### Step 3: Copy Working Settings
Once the debug tool successfully sends an email:
1. Copy the working credentials
2. Update your `app.js` with the correct public key
3. Test your actual contact form

---

## 📋 Quick Verification Checklist

- [ ] EmailJS script loaded in HTML (`<script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js">`)
- [ ] Correct Public Key (not Service ID)
- [ ] Correct Service ID
- [ ] Correct Template ID  
- [ ] Template variables match your form fields
- [ ] No browser console errors
- [ ] EmailJS account has remaining quota

---

## 🆘 If Still Not Working

### Check Your EmailJS Account:
1. **Account Status**: Make sure your account is active
2. **Quota**: Check if you have remaining emails (free: 200/month)
3. **Service Status**: Ensure your Gmail service is connected properly

### Template Configuration:
Make sure your EmailJS template includes these variables:
- `{{from_name}}`
- `{{from_email}}`
- `{{subject}}`
- `{{message}}`
- `{{to_email}}`
- `{{sent_at}}`

### Alternative: Use Simple Template
If your template is complex, try this simple one:

**Subject**: `New Contact: {{subject}}`

**Content**:
```
Name: {{from_name}}
Email: {{from_email}}
Subject: {{subject}}

Message:
{{message}}

Sent: {{sent_at}}
```

---

## 🚀 Next Steps

1. **Use Debug Tool**: Test with `emailjs-debug.html` first
2. **Get Correct Public Key**: From EmailJS Integration page
3. **Update Code**: Replace public key in `app.js`
4. **Test**: Try your contact form again
5. **Check Gmail**: Look for the test email

Let me know what errors you see in the debug tool, and I'll help you fix them!