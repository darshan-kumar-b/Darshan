import sgMail from '@sendgrid/mail';

let isEmailConfigured = false;

if (!process.env.SENDGRID_API_KEY) {
  console.warn("SENDGRID_API_KEY environment variable is not set - emails will not be sent");
} else if (!process.env.SENDGRID_API_KEY.startsWith('SG.')) {
  console.warn("Invalid SendGrid API key format. Key should start with 'SG.' - emails will not be sent");
  console.warn("Please ensure you've copied the full API key from SendGrid dashboard");
} else {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
  isEmailConfigured = true;
  console.log("SendGrid email service configured successfully");
}

interface QuoteRequestEmailData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  service: string;
  message?: string;
  submittedAt: string;
}

const getServiceLabel = (service: string): string => {
  const labels: Record<string, string> = {
    'solar-panels': 'Solar Panel Installation',
    'water-heating': 'Solar Water Heating',
    'lighting': 'Solar Lighting',
    'consultation': 'General Consultation'
  };
  return labels[service] || service;
};

export async function sendQuoteRequestNotification(
  adminEmail: string,
  quoteData: QuoteRequestEmailData
): Promise<boolean> {
  if (!isEmailConfigured) {
    console.log('Email not configured - quote request notification would be sent to:', adminEmail);
    console.log('Quote data:', JSON.stringify(quoteData, null, 2));
    return false;
  }
  
  try {
    const serviceLabel = getServiceLabel(quoteData.service);
    
    const msg = {
      to: adminEmail,
      from: quoteData.email, // This will be the sender's email
      replyTo: quoteData.email,
      subject: `New Solar Quote Request - ${quoteData.firstName} ${quoteData.lastName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
          <div style="background-color: #10b981; color: white; padding: 20px; border-radius: 8px 8px 0 0; text-align: center;">
            <h1 style="margin: 0; font-size: 24px;">🌞 New Solar Quote Request</h1>
          </div>
          
          <div style="padding: 20px; background-color: #f9fafb;">
            <h2 style="color: #1f2937; margin-top: 0;">Customer Information</h2>
            
            <div style="background-color: white; padding: 15px; border-radius: 6px; margin-bottom: 15px;">
              <p style="margin: 5px 0;"><strong>Name:</strong> ${quoteData.firstName} ${quoteData.lastName}</p>
              <p style="margin: 5px 0;"><strong>Email:</strong> <a href="mailto:${quoteData.email}" style="color: #10b981;">${quoteData.email}</a></p>
              ${quoteData.phone ? `<p style="margin: 5px 0;"><strong>Phone:</strong> <a href="tel:${quoteData.phone}" style="color: #10b981;">${quoteData.phone}</a></p>` : ''}
              <p style="margin: 5px 0;"><strong>Service Interest:</strong> <span style="background-color: #ecfdf5; color: #065f46; padding: 2px 8px; border-radius: 4px;">${serviceLabel}</span></p>
              <p style="margin: 5px 0;"><strong>Submitted:</strong> ${new Date(quoteData.submittedAt).toLocaleString()}</p>
            </div>
            
            ${quoteData.message ? `
              <h3 style="color: #1f2937;">Customer Message</h3>
              <div style="background-color: white; padding: 15px; border-radius: 6px; border-left: 4px solid #10b981;">
                <p style="margin: 0; line-height: 1.5;">${quoteData.message}</p>
              </div>
            ` : ''}
            
            <div style="margin-top: 20px; padding: 15px; background-color: #fef3c7; border-radius: 6px; border: 1px solid #f59e0b;">
              <p style="margin: 0; color: #92400e;">
                <strong>Action Required:</strong> Please respond to this customer within 24 hours to maintain excellent service standards.
              </p>
            </div>
          </div>
          
          <div style="background-color: #374151; color: white; padding: 15px; border-radius: 0 0 8px 8px; text-align: center; font-size: 14px;">
            <p style="margin: 0;">This email was generated automatically from your solar company website.</p>
            <p style="margin: 5px 0 0 0;">Visit your <a href="${process.env.REPL_SLUG ? `https://${process.env.REPL_SLUG}.${process.env.REPL_OWNER}.repl.co/admin` : 'your-website.com/admin'}" style="color: #10b981;">admin panel</a> to view all requests.</p>
          </div>
        </div>
      `,
      text: `
New Solar Quote Request

Customer Information:
Name: ${quoteData.firstName} ${quoteData.lastName}
Email: ${quoteData.email}
${quoteData.phone ? `Phone: ${quoteData.phone}` : ''}
Service Interest: ${serviceLabel}
Submitted: ${new Date(quoteData.submittedAt).toLocaleString()}

${quoteData.message ? `Customer Message:\n${quoteData.message}` : ''}

Please respond to this customer within 24 hours.
      `
    };

    await sgMail.send(msg);
    console.log('Quote request notification email sent successfully');
    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
    return false;
  }
}

export async function sendCustomerConfirmation(
  customerEmail: string,
  quoteData: QuoteRequestEmailData
): Promise<boolean> {
  if (!isEmailConfigured) {
    console.log('Email not configured - customer confirmation would be sent to:', customerEmail);
    return false;
  }
  
  try {
    const serviceLabel = getServiceLabel(quoteData.service);
    
    const msg = {
      to: customerEmail,
      from: 'noreply@your-solar-company.com', // You should replace this with your verified sender
      subject: 'Thank you for your solar quote request!',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
          <div style="background-color: #10b981; color: white; padding: 20px; border-radius: 8px 8px 0 0; text-align: center;">
            <h1 style="margin: 0; font-size: 24px;">🌞 Thank You for Your Interest!</h1>
          </div>
          
          <div style="padding: 20px; background-color: #f9fafb;">
            <h2 style="color: #1f2937; margin-top: 0;">Hello ${quoteData.firstName}!</h2>
            
            <p style="color: #4b5563; line-height: 1.6;">
              Thank you for your interest in our solar solutions! We've received your request for <strong>${serviceLabel}</strong> and our team will review it shortly.
            </p>
            
            <div style="background-color: white; padding: 15px; border-radius: 6px; margin: 20px 0; border-left: 4px solid #10b981;">
              <h3 style="color: #1f2937; margin-top: 0;">What happens next?</h3>
              <ul style="color: #4b5563; padding-left: 20px;">
                <li>Our solar experts will review your request</li>
                <li>We'll contact you within 24 hours</li>
                <li>Schedule a free consultation if needed</li>
                <li>Provide you with a customized quote</li>
              </ul>
            </div>
            
            <div style="background-color: #ecfdf5; padding: 15px; border-radius: 6px; border: 1px solid #10b981;">
              <h3 style="color: #065f46; margin-top: 0;">Your Request Summary</h3>
              <p style="margin: 5px 0; color: #065f46;"><strong>Service:</strong> ${serviceLabel}</p>
              <p style="margin: 5px 0; color: #065f46;"><strong>Submitted:</strong> ${new Date(quoteData.submittedAt).toLocaleString()}</p>
              ${quoteData.message ? `<p style="margin: 5px 0; color: #065f46;"><strong>Your Message:</strong> ${quoteData.message}</p>` : ''}
            </div>
            
            <p style="color: #4b5563; line-height: 1.6; margin-top: 20px;">
              If you have any immediate questions, feel free to call us at <strong>(555) 123-SOLAR</strong> or reply to this email.
            </p>
          </div>
          
          <div style="background-color: #374151; color: white; padding: 15px; border-radius: 0 0 8px 8px; text-align: center; font-size: 14px;">
            <p style="margin: 0;">Best regards,<br>Your Solar Company Team</p>
          </div>
        </div>
      `,
      text: `
Hello ${quoteData.firstName}!

Thank you for your interest in our solar solutions! We've received your request for ${serviceLabel} and our team will review it shortly.

What happens next?
- Our solar experts will review your request
- We'll contact you within 24 hours
- Schedule a free consultation if needed
- Provide you with a customized quote

Your Request Summary:
Service: ${serviceLabel}
Submitted: ${new Date(quoteData.submittedAt).toLocaleString()}
${quoteData.message ? `Your Message: ${quoteData.message}` : ''}

If you have any immediate questions, feel free to call us at (555) 123-SOLAR or reply to this email.

Best regards,
Your Solar Company Team
      `
    };

    await sgMail.send(msg);
    console.log('Customer confirmation email sent successfully');
    return true;
  } catch (error) {
    console.error('SendGrid customer confirmation email error:', error);
    return false;
  }
}