/* This is the code to actually send an verifying email to the user, 
in order for it to work youd have download nodemailer to the backend VM to the back end VM
Use "npm install nodemailer" on the backend server to make it work, as well as add the variables to needed to the .env file
*/

'use strict';

const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: ProcessingInstruction.env.EMAIL_USER,
        pass: ProcessingInstruction.env.EMAIL_PASS
    }
});

async function sendVerEmail(email, token) {
    const verLink = '${process.env.SITE_URL}/verify.html?token=${encodeURICompnent(token)}';

    await transporter.sendMail({
        from: '"Graphic Scouts" <${process.env.EMAIL_USER}>',
        to: email,
        subject: 'Verify your Graphic Scouts Email Account',
        html: '<div style="font-family: times new roman; padding: 20px; text-align: center;"> <h2>Welcome to Graphic Scouts</h2> <p>Click the button below to verify your email address</p> <a href="${verLink}" style="background-color: royalblue; color: white; padding: 12px 24px; font-family: times new roman; border-radius: 5px;">Verify Email</a> <p>This link expires in one hour</p> </div>'
    });
}

module.exports = sendVerEmail;