import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { createUser, findUserByEmail } from '../model/userModel.js'

// SIGNUP
export async function signUpUser(req, res) {
  try {
    const { name, email, password } = req.body

    const existingUser = await findUserByEmail(email);
    if (existingUser) {

      return res.status(400).json({ message: 'User already exists' })
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    
    await createUser(name, email, hashedPassword)
    
    res.status(201).json({ message: 'User created successfully' })

  } catch (err) {
    console.log(err)
    res.status(500).json({ message: err.message })
  }
}

// LOGIN
export async function loginUser(req, res) {
  try {
    const { email, password } = req.body

    const user = await findUserByEmail(email)
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    )

    res.json({
      message: 'Login successful',
      token
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}