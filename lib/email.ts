import nodemailer from 'nodemailer';

// Email configuration for Hostnet.nl
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.hostnet.nl',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

// Send booking confirmation email
export const sendBookingConfirmation = async (booking: {
  customerName: string;
  customerEmail: string;
  service: string;
  date: string;
  time: string;
}) => {
  const transporter = createTransporter();

  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: booking.customerEmail,
    subject: 'Booking Confirmation - Pure Aura Clinic',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #ec4899, #f472b6); padding: 30px; text-align: center;">
          <h1 style="color: white; margin: 0;">Pure Aura Clinic</h1>
          <p style="color: white; margin: 5px 0;">Booking Confirmation</p>
        </div>
        
        <div style="padding: 30px; background: #f9f9f9;">
          <h2 style="color: #1f2937;">Dear ${booking.customerName},</h2>
          
          <p style="color: #374151; line-height: 1.6;">
            Thank you for booking with Pure Aura Clinic! We're excited to see you.
          </p>
          
          <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #ec4899; margin-top: 0;">Appointment Details</h3>
            <p><strong>Service:</strong> ${booking.service}</p>
            <p><strong>Date:</strong> ${booking.date}</p>
            <p><strong>Time:</strong> ${booking.time}</p>
          </div>
          
          <div style="background: #fef2f2; padding: 15px; border-radius: 8px; border-left: 4px solid #ec4899;">
            <p style="margin: 0; color: #374151;">
              <strong>Location:</strong> Schoutstraat 29, 1315EV Almere Stad<br>
              <strong>Phone:</strong> +31 6 84664822
            </p>
          </div>
          
          <p style="color: #374151; margin-top: 20px;">
            If you need to reschedule or have any questions, please don't hesitate to contact us.
          </p>
        </div>
        
        <div style="background: #1f2937; padding: 20px; text-align: center;">
          <p style="color: #9ca3af; margin: 0;">
            © 2024 Pure Aura Clinic. All rights reserved.
          </p>
        </div>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
};

// Send contact form email
export const sendContactForm = async (form: {
  name: string;
  email: string;
  phone?: string;
  message: string;
}) => {
  const transporter = createTransporter();

  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: process.env.EMAIL_FROM,
    replyTo: form.email,
    subject: `New Contact Form - ${form.name}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px;">
        <h2 style="color: #ec4899;">New Contact Form Submission</h2>
        
        <div style="background: #f9f9f9; padding: 20px; border-radius: 8px;">
          <p><strong>Name:</strong> ${form.name}</p>
          <p><strong>Email:</strong> ${form.email}</p>
          ${form.phone ? `<p><strong>Phone:</strong> ${form.phone}</p>` : ''}
          <p><strong>Message:</strong></p>
          <div style="background: white; padding: 15px; border-radius: 4px;">
            ${form.message.replace(/\n/g, '<br>')}
          </div>
        </div>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
};