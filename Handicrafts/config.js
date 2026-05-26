/**
 * Contact form email setup.
 *
 * Web3Forms sends the inquiry to your business inbox:
 * 1. Go to https://web3forms.com
 * 2. Enter the email address where you want inquiries
 * 3. Copy your Access Key and paste it below
 *
 * EmailJS sends the automatic confirmation email to the customer:
 * 1. Go to https://www.emailjs.com
 * 2. Add an email service
 * 3. Create a template using these variables:
 *    {{to_name}}, {{to_email}}, {{subject}}, {{message}}, {{reply_message}}
 * 4. Copy your Public Key, Service ID, and Template ID below
 */
window.CONTACT_FORM_CONFIG = {
  web3formsAccessKey: '', // Sends inquiry to your inbox

  emailjsPublicKey: '', // Sends auto-reply to customer
  emailjsServiceId: '',
  emailjsAutoReplyTemplateId: '',

  businessName: 'Artisan Heritage',
  businessEmail: 'hello@artisanheritage.in',
};
