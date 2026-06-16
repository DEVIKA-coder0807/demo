const nodemailer = require("nodemailer");

const {
  SMTP_HOST,
  SMTP_PORT,
  SMTP_USER,
  SMTP_PASS,
  SMTP_FROM,
} = process.env;

const isSmtpConfigured =
  Boolean(SMTP_HOST) &&
  Boolean(SMTP_PORT) &&
  Boolean(SMTP_USER) &&
  Boolean(SMTP_PASS) &&
  Boolean(SMTP_FROM);

let transporter = null;

if (!isSmtpConfigured) {
  console.warn(
    "SMTP is not configured. Email-based OTP flows will be disabled until environment variables are set."
  );
} else {
  const port = Number(SMTP_PORT);

  if (Number.isNaN(port)) {
    console.warn(
      "SMTP_PORT environment variable is not a valid number. Email service is disabled."
    );
  } else {
    transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
    });

    console.log("SMTP transporter created. Startup will not verify credentials.");
  }
}

module.exports = {
  transporter,
  isConfigured: Boolean(transporter),
  smtpFrom: SMTP_FROM,
};
