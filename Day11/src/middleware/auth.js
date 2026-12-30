const path = require('path')
const jwt = require('jsonwebtoken')
require('dotenv').config({ path: path.join(__dirname, '../../.env') })
const {success, error} = require('../util')

// ----------------------------------AUTHENTICATE------------------------

const authenticate = (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1]
    // if no token found, in authorization header, return error
    if(!token) {
        res.json(error("Invalid token"))
        return
    }
    // verify the token and if valid, save the payload into a new "user" field of req
    //  if jwt.verify() fails, it throws exception
    req.user = jwt.verify(token, process.env.JWT_SECRET) // {id, role}
    console.log("new req:", req.url, " by user ", req.user)
    // pass req to route or next middleware if jwt token is valud
    next()
}

                                // ----------------------------AUTHORIZE--------------------
// authorize() fn returns middleware
const authorize = (...roles) => {
    return (req, res, next) => {
        if(!roles.includes(req.user.role)) {
            res.json(error("Forbidden"))
            return
        }
        // if role is available in the list, call the route/next middleware
        next()
    }
}

module.exports = { authenticate, authorize }