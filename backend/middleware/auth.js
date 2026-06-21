import jwt from 'jsonwebtoken'

export const verifyToken = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      return res.status(401).json({ message: 'Unauthorized' })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    req.user = decoded // attach user info to request

    next()
  } catch (err) {
    return res.status(403).json({ message: 'Invalid token' })
  }
}