const bcrypt = require('bcrypt');
const User = require('../models/User');

// @desc    Register a new user
// @route   POST /api/register
const registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  console.log('User data received:', { name, email, password });

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const newUser = new User({ name, email, password: hashedPassword });
    await newUser.save();

    res.status(200).json({ message: 'User registered and saved to DB!' });
  } catch (err) {
    console.error('Register Error:', err);
    res.status(500).json({ message: 'Error saving user to DB' });
  }
};

// @desc    Login user
// @route   POST /api/login
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    res.status(200).json({
      message: 'Login successful',
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (err) {
    console.error('Login Error:', err);
    res.status(500).json({ message: 'Login error' });
  }
};

module.exports = {
  registerUser,
  loginUser
};
