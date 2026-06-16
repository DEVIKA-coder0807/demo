const { transporter, isConfigured, smtpFrom } = require("../config/smtp");

const sendEmail = async ({ to, subject, text, html }) => {
  if (!isConfigured || !transporter) {
    const error = new Error("Email service is not configured");
    error.status = 503;
    throw error;
  }

  try {
    const info = await transporter.sendMail({
      from: smtpFrom,
      to,
      subject,
      text,
      html,
    });

    return info;
  } catch (sendError) {
    console.error("sendEmail failed:", sendError.message);
    const error = new Error("Failed to send email. Please contact admin.");
    error.status = 502;
    error.details = sendError.message;
    throw error;
  }
};

module.exports = sendEmail;
