const User = require('../models/User');
const OTP = require('../models/OTP');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { sendOTPEmail } = require('../utils/email');

const generateToken = (id, role) => jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '7d' });

const sendNewOtp = async (email) => {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    console.log(`OTP for ${email}: ${otp}`);
    await OTP.deleteMany({ email, action: 'account_verification' });
    await OTP.create({ email, otp, action: 'account_verification' });
    await sendOTPEmail(email, otp, 'account_verification');
};

const userData = (u) => ({ _id: u._id, name: u.name, email: u.email, role: u.role, token: generateToken(u._id, u.role) });

exports.registerUser = async (req, res) => {
    const { name, email, password } = req.body;
    if (await User.findOne({ email })) return res.status(400).json({ error: 'User already exists' });
    await User.create({ name, email, password: await bcrypt.hash(password, 10) });
    await sendNewOtp(email);
    res.status(201).json({ message: 'Check your email for the OTP', email });
};

exports.loginUser = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(400).json({ error: 'Invalid credentials' });
    }
    if (!user.isVerified && user.role === 'user') {
        await sendNewOtp(email);
        return res.status(400).json({ error: 'Account not verified. A new OTP has been sent.' });
    }
    res.json(userData(user));
};

exports.verifyOtp = async (req, res) => {
    const { email, otp } = req.body;
    if (!(await OTP.findOne({ email, otp, action: 'account_verification' }))) {
        return res.status(400).json({ error: 'Invalid or expired OTP' });
    }
    const user = await User.findOneAndUpdate({ email }, { isVerified: true });
    await OTP.deleteMany({ email, action: 'account_verification' });
    res.json(userData(user));
};