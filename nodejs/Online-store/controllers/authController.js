const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Register a new user
const registerUser = async (req, res) => {
    try {
        let { name, email, password } = req.body;

        // 1. Check required fields
        if (!name || !email || !password) {
            return res.status(400).json({
                message: 'Name, email and password are required'
            });
        }

        // 2. Remove extra spaces and convert email to lowercase
        name = name.trim();
        email = email.trim().toLowerCase();

        // 3. Check password length
        if (password.length < 6) {
            return res.status(400).json({
                message: 'Password must contain at least 6 characters'
            });
        }

        // 4. Check whether email already exists
        const existingUser = await User.findOne({
            where: { email }
        });

        if (existingUser) {
            return res.status(409).json({
                message: 'Email already registered'
            });
        }

        // 5. Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // 6. Save user in database
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role: 'user'
        });

        // 7. Send successful response
        return res.status(201).json({
            message: 'User registered successfully',
            user: {
                userId: user.userId,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {

        // Handle duplicate email error
        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({
                message: 'Email already registered'
            });
        }

        console.error('Registration error:', error);

        return res.status(500).json({
            message: 'Registration failed'
        });
    }
};

// Login an existing user
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Check required fields
        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            });
        }

        // 2. Convert email to lowercase
        const normalizedEmail = email.trim().toLowerCase();

        // 3. Find user using email
        const user = await User.findOne({
            where: { email: normalizedEmail }
        });

        if (!user) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        // 4. Compare entered password with stored hash
        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        // 5. Check JWT secret
        if (!process.env.JWT_SECRET) {
            throw new Error('JWT_SECRET is missing');
        }

        // 6. Generate JWT token
        const token = jwt.sign(
            {
                userId: user.userId,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        // 7. Send successful response
        return res.status(200).json({
            message: 'Login successful',
            token,
            user: {
                userId: user.userId,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error('Login error:', error);

        return res.status(500).json({
            message: 'Login failed'
        });
    }
};

module.exports = {
    registerUser,
    loginUser
};
