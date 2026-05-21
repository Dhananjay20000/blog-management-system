import { User } from '../models/User.js';
import jwt from 'jsonwebtoken';

// 1. REGISTER USER
export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ success: false, message: 'User already exists with this email.' });
    }

    // Create new user (password hashing happens automatically in User.js pre-save hook)
    const user = new User({
      name,
      email,
      password,
      role
    });

    await user.save();

    return res.status(201).json({
      success: true,
      message: 'User registered successfully!'
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// 2. LOGIN USER
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Explicitly select password field since it is hidden by default in our Schema
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    // Verify password match using our schema method
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    // Generate JWT Token
    const JWT_SECRET = process.env.JWT_SECRET || 'fallbackSuperSecretKey';
    const token = jwt.sign(
      { id: user._id, role: user.role },
      JWT_SECRET,
      { expiresIn: '1d' } // Token expires in 24 hours
    );

    return res.status(200).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};