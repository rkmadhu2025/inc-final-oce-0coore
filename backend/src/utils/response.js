/**
 * Response Utility Functions
 */

exports.sendResponse = (res, data, statusCode = 200) => {
    res.status(statusCode).json({
        success: true,
        data
    });
};

exports.sendError = (res, message, statusCode = 500) => {
    res.status(statusCode).json({
        success: false,
        message
    });
};

exports.sendPaginated = (res, data, pagination) => {
    res.status(200).json({
        success: true,
        data,
        pagination
    });
};
