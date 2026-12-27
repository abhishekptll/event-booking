const nodemailer = require('nodemailer');
const dotenv = require('dotenv');
dotenv.config();

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
})

exports.sendOTPEmail = async (email, otp, type) => {
    try {
        const title = type === 'account_verification' ? 'verify your Eventora Account ' : 'Eventora Booking verification';
        const msg = type === 'account_verification'
            ? 'please use the folling OTP to varify your new Eventora account'
            : 'please use the following OTP to verify and confirm your event booking ';
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: ' Your OTP Code ',
            text: `Your OTP code is : ${otp}`
        };

        await transporter.sendMail(mailOptions);
        console.log(`OTP email send to ${email} for ${type}`);
    }
    catch (error) {
        console.log(`error sending OTP email to ${email} for ${type}: `, error);
    };

};

exports.sendBookingEmail = async (email, title, bookingId) => {
    try {
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: 'Booking confirmed',
            text: `Your booking for ${title} is confirmed. Booking ID: ${bookingId}`
        });
    } catch (error) {
        console.log('Booking email error:', error);
    }
};