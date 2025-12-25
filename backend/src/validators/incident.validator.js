/**
 * Incident Validators
 */

const Joi = require('joi');

const incidentSchema = Joi.object({
    title: Joi.string().required(),
    description: Joi.string().optional(),
    priority: Joi.string().valid('P1', 'P2', 'P3', 'P4').required(),
    category: Joi.string().optional(),
    subcategory: Joi.string().optional(),
    impact: Joi.string().optional(),
    urgency: Joi.string().optional(),
    affected_service: Joi.string().optional(),
    environment: Joi.string().optional(),
    assigned_to: Joi.string().uuid().optional(),
    assigned_group: Joi.string().uuid().optional()
});

exports.validateIncident = (req, res, next) => {
    const { error } = incidentSchema.validate(req.body);
    if (error) {
        return res.status(400).json({
            success: false,
            message: 'Validation error',
            errors: error.details.map(d => d.message)
        });
    }
    next();
};
