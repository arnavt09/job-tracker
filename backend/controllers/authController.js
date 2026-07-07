const User = require('../models/User');
const bcrypt = require('bycryptjs');

async function registerUser(req, res) {
  try {
    const name = req.body.name;
    const email = req.body.email;
    const password = req.body.password;

    const existingUser = await User.findOne({ email: email });

    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });  
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = new User({
      name: name,
      email: email,
      password: hashedPassword  
    });

    await user.save();

    res.status(201).json({
      message: 'User registered successfully',
      user: user  
    });
  } catch (error) {
    res.status(500).json({ message: 'Registration failed', error: error.message });
  }  
}

async function loginUser(req, res) {
  try {
    const email = req.body.email;
    const password = req.body.password;

    const user = await User.findOne({ email: email });

    if (!user) {
      return res.status(400).json({ message: 'Invalid email or password' });  
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    res.json({
      message: 'Login successful',
      user: user  
    });
  } catch (error) {
    res.status(500).json({ message: 'Login failed', error: error.message });
  } 
}

module.exports = {
  registerUser,
  loginUser
};