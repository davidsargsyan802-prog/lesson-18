const { loginSchema } = require('../schema');

const checkLoginBody = async (req, res, next) => {
    try {
        const validBody = loginSchema.validateAsync(req.body);
        res.locals.validBody = validBody;
        next()
    } catch (error) {
        res.json(error);
    }
}

module.exports.checkLoginBody = checkLoginBody;