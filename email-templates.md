# Professional Email Templates for Portfolio Contact Form

This file contains multiple email template options for your EmailJS setup. Choose the one you like best!

## 🎨 Template 1: Modern Professional (Recommended)

### EmailJS Template Configuration:
- **Template Name**: `portfolio_contact_modern`
- **Subject**: `New Portfolio Contact: {{subject}}`

### Template Content:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Portfolio Contact</title>
</head>
<body style="margin: 0; padding: 20px; font-family: 'Inter', 'Segoe UI', sans-serif; background-color: #f8fafc; line-height: 1.6;">
    
    <!-- Main Container -->
    <div style="max-width: 600px; margin: 0 auto; background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.1);">
        
        <!-- Header -->
        <div style="background: linear-gradient(135deg, #21808d 0%, #32b8c6 100%); padding: 40px 30px; text-align: center; position: relative;">
            <div style="position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><pattern id=\"grain\" width=\"100\" height=\"100\" patternUnits=\"userSpaceOnUse\"><circle cx=\"25\" cy=\"25\" r=\"1\" fill=\"rgba(255,255,255,0.1)\"/><circle cx=\"75\" cy=\"75\" r=\"1\" fill=\"rgba(255,255,255,0.1)\"/><circle cx=\"50\" cy=\"10\" r=\"0.5\" fill=\"rgba(255,255,255,0.1)\"/></pattern></defs><rect width=\"100\" height=\"100\" fill=\"url(%23grain)\"/></svg>'); opacity: 0.3;"></div>
            
            <h1 style="color: white; margin: 0; font-size: 28px; font-weight: 700; position: relative; z-index: 1;">
                💼 New Portfolio Contact
            </h1>
            <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0 0; font-size: 16px; position: relative; z-index: 1;">
                Someone wants to connect with you!
            </p>
        </div>
        
        <!-- Content -->
        <div style="padding: 40px 30px;">
            
            <!-- Contact Info Card -->
            <div style="background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%); border-radius: 12px; padding: 25px; margin-bottom: 30px; border-left: 4px solid #21808d;">
                <h2 style="color: #21808d; margin: 0 0 20px 0; font-size: 18px; font-weight: 600;">
                    👤 Contact Information
                </h2>
                
                <div style="display: grid; gap: 15px;">
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <div style="width: 40px; height: 40px; background: linear-gradient(135deg, #21808d, #32b8c6); border-radius: 8px; display: flex; align-items: center; justify-content: center;">
                            <span style="color: white; font-size: 16px;">👤</span>
                        </div>
                        <div>
                            <strong style="color: #1e293b; font-size: 16px;">{{from_name}}</strong>
                        </div>
                    </div>
                    
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <div style="width: 40px; height: 40px; background: linear-gradient(135deg, #21808d, #32b8c6); border-radius: 8px; display: flex; align-items: center; justify-content: center;">
                            <span style="color: white; font-size: 16px;">📧</span>
                        </div>
                        <div>
                            <a href="mailto:{{from_email}}" style="color: #21808d; text-decoration: none; font-weight: 500; font-size: 16px;">{{from_email}}</a>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Subject -->
            <div style="margin-bottom: 30px;">
                <h3 style="color: #21808d; margin: 0 0 15px 0; font-size: 18px; font-weight: 600; display: flex; align-items: center; gap: 8px;">
                    🎯 Subject
                </h3>
                <div style="background: #f1f5f9; border-radius: 8px; padding: 20px; border-left: 3px solid #32b8c6;">
                    <p style="margin: 0; color: #334155; font-size: 16px; font-weight: 500;">{{subject}}</p>
                </div>
            </div>
            
            <!-- Message -->
            <div style="margin-bottom: 30px;">
                <h3 style="color: #21808d; margin: 0 0 15px 0; font-size: 18px; font-weight: 600; display: flex; align-items: center; gap: 8px;">
                    💬 Message
                </h3>
                <div style="background: white; border: 1px solid #e2e8f0; border-radius: 12px; padding: 25px; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
                    <p style="margin: 0; color: #475569; font-size: 15px; line-height: 1.7; white-space: pre-wrap;">{{message}}</p>
                </div>
            </div>
            
            <!-- Action Buttons -->
            <div style="background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%); border-radius: 12px; padding: 25px; text-align: center; margin-bottom: 25px;">
                <h4 style="color: #21808d; margin: 0 0 20px 0; font-size: 16px; font-weight: 600;">Quick Actions</h4>
                
                <div style="display: flex; gap: 15px; justify-content: center; flex-wrap: wrap;">
                    <a href="mailto:{{from_email}}?subject=Re: {{subject}}" style="background: linear-gradient(135deg, #21808d, #32b8c6); color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 500; font-size: 14px; display: inline-flex; align-items: center; gap: 8px; box-shadow: 0 4px 12px rgba(33, 128, 141, 0.3);">
                        📧 Reply Directly
                    </a>
                    
                    <a href="tel:{{from_email}}" style="background: white; color: #21808d; padding: 12px 24px; border: 2px solid #21808d; border-radius: 8px; text-decoration: none; font-weight: 500; font-size: 14px; display: inline-flex; align-items: center; gap: 8px;">
                        📱 Save Contact
                    </a>
                </div>
            </div>
        </div>
        
        <!-- Footer -->
        <div style="background: #f8fafc; padding: 25px 30px; text-align: center; border-top: 1px solid #e2e8f0;">
            <p style="margin: 0 0 10px 0; color: #64748b; font-size: 14px;">
                📅 Received: <strong>{{sent_at}}</strong>
            </p>
            <p style="margin: 0; color: #94a3b8; font-size: 13px;">
                This message was sent from your portfolio website contact form.<br>
                <strong>dipanajnmon09@gmail.com</strong>
            </p>
        </div>
    </div>
    
</body>
</html>
```

---

## 🎨 Template 2: Minimal Clean

### EmailJS Template Configuration:
- **Template Name**: `portfolio_contact_minimal`
- **Subject**: `Portfolio Contact from {{from_name}}`

### Template Content:

```html
<!DOCTYPE html>
<html>
<body style="font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
    
    <div style="border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden;">
        
        <!-- Header -->
        <div style="background: #21808d; color: white; padding: 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 24px;">New Contact Message</h1>
        </div>
        
        <!-- Content -->
        <div style="padding: 30px;">
            
            <div style="margin-bottom: 25px;">
                <h3 style="color: #21808d; margin: 0 0 10px 0;">Contact Details</h3>
                <p style="margin: 5px 0;"><strong>Name:</strong> {{from_name}}</p>
                <p style="margin: 5px 0;"><strong>Email:</strong> <a href="mailto:{{from_email}}" style="color: #21808d;">{{from_email}}</a></p>
            </div>
            
            <div style="margin-bottom: 25px;">
                <h3 style="color: #21808d; margin: 0 0 10px 0;">Subject</h3>
                <p style="background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 0;">{{subject}}</p>
            </div>
            
            <div style="margin-bottom: 25px;">
                <h3 style="color: #21808d; margin: 0 0 10px 0;">Message</h3>
                <div style="background: #f9f9f9; padding: 20px; border-radius: 5px; border-left: 4px solid #21808d;">
                    <p style="margin: 0; white-space: pre-wrap;">{{message}}</p>
                </div>
            </div>
            
            <div style="text-align: center; margin-top: 30px;">
                <a href="mailto:{{from_email}}?subject=Re: {{subject}}" style="background: #21808d; color: white; padding: 12px 25px; text-decoration: none; border-radius: 5px; font-weight: bold;">Reply to {{from_name}}</a>
            </div>
        </div>
        
        <!-- Footer -->
        <div style="background: #f5f5f5; padding: 15px; text-align: center; font-size: 12px; color: #666;">
            Sent from your portfolio website | {{sent_at}}
        </div>
    </div>
    
</body>
</html>
```

---

## 🎨 Template 3: Professional Card Style

### EmailJS Template Configuration:
- **Template Name**: `portfolio_contact_card`
- **Subject**: `💼 {{subject}} - Portfolio Contact`

### Template Content:

```html
<!DOCTYPE html>
<html>
<body style="font-family: 'Inter', sans-serif; background: #f4f4f4; margin: 0; padding: 20px;">
    
    <div style="max-width: 600px; margin: 0 auto;">
        
        <!-- Business Card Style Header -->
        <div style="background: white; border-radius: 12px 12px 0 0; padding: 40px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-bottom: 3px solid #21808d;">
            <div style="text-align: center;">
                <div style="width: 80px; height: 80px; background: linear-gradient(135deg, #21808d, #32b8c6); border-radius: 50%; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center;">
                    <span style="color: white; font-size: 32px; font-weight: bold;">{{from_name | slice:0:1}}</span>
                </div>
                <h1 style="margin: 0 0 10px 0; color: #21808d; font-size: 24px;">New Contact Request</h1>
                <p style="margin: 0; color: #666; font-size: 16px;">From your portfolio website</p>
            </div>
        </div>
        
        <!-- Contact Card -->
        <div style="background: white; padding: 30px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
            
            <div style="border: 2px dashed #21808d; border-radius: 8px; padding: 25px; margin-bottom: 25px; background: #f8fcfd;">
                <h2 style="color: #21808d; margin: 0 0 15px 0; font-size: 18px;">Contact Information</h2>
                <table style="width: 100%; border-collapse: collapse;">
                    <tr>
                        <td style="padding: 8px 0; color: #666; font-weight: bold; width: 80px;">Name:</td>
                        <td style="padding: 8px 0; color: #333;">{{from_name}}</td>
                    </tr>
                    <tr>
                        <td style="padding: 8px 0; color: #666; font-weight: bold;">Email:</td>
                        <td style="padding: 8px 0;"><a href="mailto:{{from_email}}" style="color: #21808d; text-decoration: none;">{{from_email}}</a></td>
                    </tr>
                    <tr>
                        <td style="padding: 8px 0; color: #666; font-weight: bold;">Subject:</td>
                        <td style="padding: 8px 0; color: #333; font-weight: 500;">{{subject}}</td>
                    </tr>
                </table>
            </div>
            
            <h3 style="color: #21808d; margin: 0 0 15px 0; font-size: 18px;">Message</h3>
            <div style="background: #f9f9f9; border-left: 4px solid #32b8c6; padding: 20px; margin-bottom: 25px; border-radius: 0 8px 8px 0;">
                <p style="margin: 0; color: #333; line-height: 1.6; white-space: pre-wrap;">{{message}}</p>
            </div>
        </div>
        
        <!-- Action Footer -->
        <div style="background: #21808d; color: white; padding: 25px; border-radius: 0 0 12px 12px; text-align: center; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
            <p style="margin: 0 0 15px 0; font-size: 16px;">Ready to respond?</p>
            <a href="mailto:{{from_email}}?subject=Re: {{subject}}&body=Hi {{from_name}},%0A%0AThank you for reaching out through my portfolio website.%0A%0ABest regards,%0ADipanjan" style="background: white; color: #21808d; padding: 12px 30px; text-decoration: none; border-radius: 25px; font-weight: bold; display: inline-block;">Reply Now</a>
        </div>
        
        <div style="text-align: center; margin-top: 20px;">
            <p style="color: #999; font-size: 12px; margin: 0;">Received at {{sent_at}} from dipanajnmon09@gmail.com</p>
        </div>
    </div>
    
</body>
</html>
```

---

## 🚀 How to Use These Templates

### Step 1: Choose Your Favorite Template
Pick one of the three templates above based on your preference:
- **Template 1**: Modern and feature-rich
- **Template 2**: Clean and minimal
- **Template 3**: Professional card style

### Step 2: Set Up in EmailJS
1. Go to your EmailJS dashboard
2. Create a new template or edit existing one
3. Copy the HTML content from your chosen template
4. Paste it into the EmailJS template editor

### Step 3: Configure Variables
Make sure these variables are mapped in your EmailJS template:
- `{{from_name}}` - Sender's name
- `{{from_email}}` - Sender's email
- `{{subject}}` - Message subject
- `{{message}}` - Message content
- `{{sent_at}}` - Timestamp (optional)

### Step 4: Test the Template
1. Use the test feature in EmailJS dashboard
2. Send a test email to see how it looks
3. Adjust styling if needed

### Step 5: Update Your App.js
Make sure your app.js sends the right data:
```javascript
{
    from_name: name,
    from_email: email,
    subject: subject,
    message: message,
    sent_at: new Date().toLocaleString()
}
```

---

## 🎨 Customization Tips

1. **Colors**: Change `#21808d` and `#32b8c6` to match your brand colors
2. **Fonts**: Update font families to match your website
3. **Logo**: Add your logo/avatar in the header section
4. **Content**: Modify text and labels to match your style
5. **Layout**: Adjust padding, margins, and spacing as needed

Choose the template you like most and let me know if you need help setting it up in EmailJS!