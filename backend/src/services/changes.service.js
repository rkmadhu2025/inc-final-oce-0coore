/**
 * Changes Service
 */

const { v4: uuidv4 } = require('uuid');

// Simulated changes store
const changes = new Map();

const generateChangeNumber = () => {
    const num = changes.size + 1;
    return `CHG${String(num).padStart(7, '0')}`;
};

exports.getAll = async (options) => {
    const { page = 1, limit = 20, status, type, search } = options;

    let data = Array.from(changes.values());

    if (status) {
        data = data.filter(c => c.status === status);
    }

    if (type) {
        data = data.filter(c => c.type === type);
    }

    if (search) {
        const searchLower = search.toLowerCase();
        data = data.filter(c =>
            c.title.toLowerCase().includes(searchLower) ||
            c.change_number.toLowerCase().includes(searchLower)
        );
    }

    const total = data.length;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + parseInt(limit);
    data = data.slice(startIndex, endIndex);

    return {
        data,
        pagination: {
            page: parseInt(page),
            limit: parseInt(limit),
            total,
            totalPages: Math.ceil(total / limit)
        }
    };
};

exports.getCalendarEvents = async (startDate, endDate) => {
    const data = Array.from(changes.values());
    return data.filter(c => c.scheduled_start && c.scheduled_end);
};

exports.getById = async (id) => {
    return changes.get(id) || null;
};

exports.create = async (data, userId) => {
    const change = {
        id: uuidv4(),
        change_number: generateChangeNumber(),
        ...data,
        status: 'draft',
        requested_by: userId,
        created_at: new Date(),
        updated_at: new Date()
    };

    changes.set(change.id, change);
    return change;
};

exports.update = async (id, data, userId) => {
    const change = changes.get(id);
    if (!change) {
        throw new Error('Change not found');
    }

    const updated = { ...change, ...data, updated_at: new Date() };
    changes.set(id, updated);
    return updated;
};

exports.delete = async (id) => {
    if (!changes.has(id)) {
        throw new Error('Change not found');
    }
    changes.delete(id);
    return true;
};

exports.submit = async (id, userId) => {
    const change = changes.get(id);
    if (!change) throw new Error('Change not found');

    change.status = 'pending_approval';
    change.updated_at = new Date();
    changes.set(id, change);
    return change;
};

exports.approve = async (id, userId) => {
    const change = changes.get(id);
    if (!change) throw new Error('Change not found');

    change.status = 'approved';
    change.approved_by = userId;
    change.approval_status = 'approved';
    change.updated_at = new Date();
    changes.set(id, change);
    return change;
};

exports.reject = async (id, reason, userId) => {
    const change = changes.get(id);
    if (!change) throw new Error('Change not found');

    change.status = 'rejected';
    change.approval_status = 'rejected';
    change.rejection_reason = reason;
    change.updated_at = new Date();
    changes.set(id, change);
    return change;
};

exports.implement = async (id, userId) => {
    const change = changes.get(id);
    if (!change) throw new Error('Change not found');

    change.status = 'implementing';
    change.actual_start = new Date();
    change.updated_at = new Date();
    changes.set(id, change);
    return change;
};

exports.close = async (id, outcome, userId) => {
    const change = changes.get(id);
    if (!change) throw new Error('Change not found');

    change.status = 'closed';
    change.outcome = outcome;
    change.actual_end = new Date();
    change.updated_at = new Date();
    changes.set(id, change);
    return change;
};
