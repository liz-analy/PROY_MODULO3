function isAdmin (req, res, next) {
    //THIS MIDDLEWARE MUST RUN AFTER AUTHENTICATETOKEN
    const { roles } = req.user;

    if (!roles || !roles.includes('admin')) {
        return res.status(403).json({ message: 'Acces denied. Administrator role required.'});
    }

    next();
}

module.exports = isAdmin;