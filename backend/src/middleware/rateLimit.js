const {rateLimit} = require('express-rate-limit');

const analyzeLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    limit 5, // Limit each IP to 5 requests per `window` (here, per minute)
    standardHeaders: "draft-7" // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false,
    keyGenerator: (req,res) =>
        req.user?._id?.toString() || ipkeyGenerator(req,res ),
    message: {
        error: { message: 'Too many requests from this IP, please try again after a minute' }
    }
});

const authLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    limit: 10, // Limit each IP to 10 requests per `window` (here, per minute)
    standardHeaders: "draft-7", // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false,
    keyGenerator: (req, res) =>
        req.user?._id?.toString() || ipkeyGenerator(req, res),
    message: {
        error: { message: 'Too many requests from this IP, please try again after a minute' }
    }
});

module.limiters = {analyzeLimiter, authLimiter};