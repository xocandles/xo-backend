const moment = require("moment");
const nodemailer = require("nodemailer");
const webLogo = 'https://adn-cleaning.s3.eu-north-1.amazonaws.com/logo2.png'
const highLightColor = '#187CC0'

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS
  },
});
const sendMail = async (to, subject, html) => {
  return new Promise((resolve, reject) => {
    const mailConfigurations = {
      from: `Xocandles<${process.env.MAIL_USER}>`,
      to,
      subject,
      html,
    };
    transporter.sendMail(mailConfigurations, function (error, info) {
      if (error) return reject(error);
      return resolve(info);
    });
  });
};

module.exports = {
  welcomeMail: async (details) => {
    const html = `<div> \r\n<p>Hello ${details.username},<\/p>\r\n\r\n<p> Welcome to Xocandles. <\/p>\r\n\r\n<p>You recently created a Xocandles Account. <\/p>\r\n\r\n<p>Your Xocandles Registered Mail is: <b>${details.email} <\/b><\/p>\r\n\r\n<p><\/br>Thanks,<\/p>\r\n\r\n<p><b>nXocandles Account Team<\/b><\/p>\r\n<\/div>`;
    await sendMail(details.email, "Welcome to SwiftGuard", html);
  },
  sendOTPmail: async ({ email, code }) => {
    console.log(email, code);
    try {
      const html = `<div> \r\n<p>Hello,<\/p>\r\n\r\n<p> Welcome to <strong>Xocandles</strong>. <\/p>\r\n\r\n<p>Your One-Time password  code is: <strong>${code}</strong>. This passcode will expire in 5 minutes<\/p>\r\n<\/br>Thanks,<\/p>\r\n\r\n<p><b>Xocandles Account Team<\/b><\/p><\/div>`;
      //   const html = `<div> \r\n<p>Password Reset Instructions<\/p>\r\n\r\n<p>Your <strong>Walk Wise Meal</strong> One-Time password  code is: ${code}. Enter online when prompted. This passcode will expire in 5 minutes<\/p><\/br>Thank you for updating your password.<\/p>\r\n\r\n<p><b>SwiftGuard<\/b><\/p>\r\n<\/div>`;
      return await sendMail(email, "Password Reset Instructions", html);
    } catch (err) {
      console.log(err);
      throw new Error("Could not send OTP mail");
    }
  },
  passwordChange: async ({ email }) => {
    try {
      const html = `<div> Your password has been reset, if you didn't update your password, please call us on (.) between 9am - 5pm Monday to Friday. \r\n\r\nXocandles </div>`;
      return await sendMail(email, "PASSWORD RESET NOTIFICATION EMAIL", html);
    } catch (err) {
      throw new Error("Could not send OTP mail");
    }
  },
  bookMailtoAdmin: async ({ user, service, type }) => {
    // console.log(user, service, type);
    try {
      // const html = `<div><p>Hi Hannah Pullen,</p>\r\n\r\n<p>Your appointment with ADN Cleaning Services is confirmed.</p>\r\n\r\n\r\n\r\n<p>APPOINTMENT DATE \r\n\r\n Fri, Sep 1, 2023</p>\r\n\r\n<p>APPOINTMENT TIME</p><p>9:30 AM - 10:00 AM</p>\r\n\r\n<p>SERVICE ADDRESS</p><p>33B Tarbert Rd, top flat, London SE22 8QB, UK</p>  </div>`;
      const html = `<div style='color:black;'>
      <p><strong>Dear XoCandles Team,</strong></p>


      <p style="margin-top:20px">We are pleased to inform you that a new order has been placed and requires your service. Please find the order details below:</p>

  <p style="margin-top:5px">Order Date:${moment(new Date()).format('DD-MM-YYYY hh:mm A')} </p>

  <p style="margin-top:20px"><strong>Customer Information:</strong></p>
  <p style="margin-top:5px">Customer Name: ${user.username} </p>
  <p style="margin-top:5px">Contact Email: ${user.email} </p>

      </div>
      
      <p style='margin-bottom:0px;'>Thanks and Regards</p>
      <p style='margin-top:0px;'><strong style='color:${highLightColor};font-size:20px;'> ${user.username}</strong></p>
      `;
      // info@adncleaningservices.co.uk
      return await sendMail(process.env.MAIL_USER, 'New Order', html);
    } catch (err) {
      console.log(err);
      throw new Error("something went wrong");
    }
  },

  bookMailtoUser: async ({ user, service, type }) => {
    // console.log(user, service, type);
    try {
      // const html = `<div><p>Hi Hannah Pullen,</p>\r\n\r\n<p>Your appointment with ADN Cleaning Services is confirmed.</p>\r\n\r\n\r\n\r\n<p>APPOINTMENT DATE \r\n\r\n Fri, Sep 1, 2023</p>\r\n\r\n<p>APPOINTMENT TIME</p><p>9:30 AM - 10:00 AM</p>\r\n\r\n<p>SERVICE ADDRESS</p><p>33B Tarbert Rd, top flat, London SE22 8QB, UK</p>  </div>`;
      const html = `<div style='color:black;'>
      <p><strong>Dear ${user.username},</strong></p>

      <p style="margin-top:20px">Thank you for choosing XoCandles for your shopping experience! We’re thrilled to welcome you to our community and look forward to serving you with quality products and exceptional service.</p>
      <p style="margin-top:20px">If you have any questions or need further assistance, feel free to reach out to us at <a href='https://www.xocandles.com/contact' style='color:${highLightColor};'>Contact information</a>. Your satisfaction is our priority, and we’re here to make your experience as smooth and enjoyable as possible.</p>
      <p style="margin-top:20px">Thank you once again for choosing us! We’re excited to help you shop with ease and style.</p>

      </div>
      
      <p style='margin-bottom:0px;'>Thanks and Regards</p>
      <p style='margin-top:0px;'><strong style='color:${highLightColor};font-size:20px;'>XoCandles team</strong></p>
      `;
      // info@adncleaningservices.co.uk
      return await sendMail(user.email, 'Comfirm Order', html);
    } catch (err) {
      console.log(err);
      throw new Error("something went wrong");
    }
  },
};
