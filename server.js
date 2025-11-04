const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const nodemailer = require('nodemailer');
const Joi = require('joi');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// CORS configuration
const corsOptions = {
  origin: function (origin, callback) {
    const allowedOrigins = process.env.CORS_ORIGINS?.split(',') || [
      'http://localhost:8080',
      'http://127.0.0.1:8080'
    ];
    
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 5, // limit each IP to 5 requests per windowMs
  message: {
    error: 'Too many contact form submissions, please try again later.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/contact', limiter);

// Email transporter setup
const createTransporter = () => {
  return nodemailer.createTransporter({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
    tls: {
      rejectUnauthorized: false
    }
  });
};

// Validation schema
const contactSchema = Joi.object({
  from_name: Joi.string().min(2).max(100).required(),
  from_email: Joi.string().email().required(),
  subject: Joi.string().min(5).max(200).required(),
  message: Joi.string().min(10).max(2000).required()
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'Portfolio Contact Form API'
  });
});

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  try {
    // Validate request body
    const { error, value } = contactSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        details: error.details[0].message
      });
    }

    const { from_name, from_email, subject, message } = value;

    // Create email transporter
    const transporter = createTransporter();

    // Verify transporter
    await transporter.verify();

    // Email content
    const mailOptions = {
      from: `"${from_name}" <${process.env.SMTP_USER}>`,
      to: process.env.TO_EMAIL,
      replyTo: from_email,
      subject: `Portfolio Contact: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8f9fa; border-radius: 10px;">
          <div style="background: linear-gradient(135deg, #21808d, #32b8c6); padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 24px;">New Portfolio Contact</h1>
          </div>
          
          <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
            <h2 style="color: #21808d; margin-top: 0;">Contact Details</h2>
            
            <div style="margin-bottom: 20px; padding: 15px; background-color: #f8f9fa; border-left: 4px solid #21808d; border-radius: 4px;">
              <p style="margin: 0;"><strong>Name:</strong> ${from_name}</p>
              <p style="margin: 5px 0 0 0;"><strong>Email:</strong> <a href="mailto:${from_email}" style="color: #21808d;">${from_email}</a></p>
            </div>
            
            <h3 style="color: #21808d; margin-bottom: 10px;">Subject</h3>
            <p style="font-size: 16px; margin-bottom: 20px; padding: 15px; background-color: #e8f4f5; border-radius: 6px;">${subject}</p>
            
            <h3 style="color: #21808d; margin-bottom: 10px;">Message</h3>
            <div style="padding: 20px; background-color: #f8f9fa; border-radius: 8px; line-height: 1.6;">
              ${message.replace(/\n/g, '<br>')}
            </div>
            
            <div style="margin-top: 30px; padding: 20px; background-color: #e8f4f5; border-radius: 8px; text-align: center;">
              <p style="margin: 0; color: #666; font-size: 14px;">
                <strong>Quick Reply:</strong> 
                <a href="mailto:${from_email}?subject=Re: ${subject}" style="color: #21808d; text-decoration: none;">
                  Click here to reply directly
                </a>
              </p>
            </div>
          </div>
          
          <div style="text-align: center; margin-top: 20px; color: #666; font-size: 12px;">
            <p>This message was sent from your portfolio website contact form.</p>
            <p>Timestamp: ${new Date().toLocaleString()}</p>
          </div>
        </div>
      `,
      text: `
New Portfolio Contact Form Submission

Name: ${from_name}
Email: ${from_email}
Subject: ${subject}

Message:
${message}

---
This message was sent from your portfolio website.
Reply directly to: ${from_email}
Timestamp: ${new Date().toLocaleString()}
      `
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);

    console.log('Email sent successfully:', {
      messageId: info.messageId,
      from: from_email,
      subject: subject,
      timestamp: new Date().toISOString()
    });

    res.json({
      success: true,
      message: 'Message sent successfully!',
      messageId: info.messageId
    });

  } catch (error) {
    console.error('Error sending email:', error);
    
    res.status(500).json({
      success: false,
      message: 'Failed to send message. Please try again later.',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Portfolio Contact API running on port ${PORT}`);
  console.log(`📧 Email service configured for: ${process.env.TO_EMAIL}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
  
  if (process.env.NODE_ENV === 'development') {
    console.log(`📋 Health check: http://localhost:${PORT}/api/health`);
    console.log(`📮 Contact endpoint: http://localhost:${PORT}/api/contact`);
  }
});

module.exports = app;