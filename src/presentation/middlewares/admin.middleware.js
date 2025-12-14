const { UnauthorizedError } = require('../../domain/errors')

function isAdmin (req, res, next) {
    //THIS MIDDLEWARE MUST RUN AFTER AUTHENTICATETOKEN
    const { roles } = req.user;

    if (!roles || !roles.includes('admin')) {
        throw new UnauthorizedError('Admin role required');
    }

    next();
}

module.exports = isAdmin;