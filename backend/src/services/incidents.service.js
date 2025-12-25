/**
 * Incidents Service
 */

const { v4: uuidv4 } = require('uuid');

// Simulated incidents store (replace with database)
const incidents = new Map();

// Generate incident number
const generateIncidentNumber = () => {
    const num = incidents.size + 1;
    return `INC${String(num).padStart(7, '0')}`;
};

exports.getAll = async (options) => {
    const { page = 1, limit = 20, status, priority, search, sort } = options;

    let data = Array.from(incidents.values());

    // Filter by status
    if (status) {
        data = data.filter(i => i.status === status);
    }

    // Filter by priority
    if (priority) {
        data = data.filter(i => i.priority === priority);
    }

    // Search
    if (search) {
        const searchLower = search.toLowerCase();
        data = data.filter(i =>
            i.title.toLowerCase().includes(searchLower) ||
            i.incident_number.toLowerCase().includes(searchLower)
        );
    }

    // Sort
    if (sort) {
        const sortField = sort.startsWith('-') ? sort.slice(1) : sort;
        const sortOrder = sort.startsWith('-') ? -1 : 1;
        data.sort((a, b) => {
            if (a[sortField] < b[sortField]) return -1 * sortOrder;
            if (a[sortField] > b[sortField]) return 1 * sortOrder;
            return 0;
        });
    }

    // Paginate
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

exports.getById = async (id) => {
    return incidents.get(id) || null;
};

exports.create = async (data, userId) => {
    const incident = {
        id: uuidv4(),
        incident_number: generateIncidentNumber(),
        ...data,
        status: 'new',
        reporter_id: userId,
        created_at: new Date(),
        updated_at: new Date()
    };

    incidents.set(incident.id, incident);
    return incident;
};

exports.update = async (id, data, userId) => {
    const incident = incidents.get(id);
    if (!incident) {
        throw new Error('Incident not found');
    }

    const updated = {
        ...incident,
        ...data,
        updated_at: new Date()
    };

    incidents.set(id, updated);
    return updated;
};

exports.delete = async (id) => {
    if (!incidents.has(id)) {
        throw new Error('Incident not found');
    }
    incidents.delete(id);
    return true;
};

exports.assign = async (id, assignedTo, assignedGroup, userId) => {
    const incident = incidents.get(id);
    if (!incident) {
        throw new Error('Incident not found');
    }

    incident.assigned_to = assignedTo;
    incident.assigned_group = assignedGroup;
    incident.status = incident.status === 'new' ? 'in_progress' : incident.status;
    incident.updated_at = new Date();

    incidents.set(id, incident);
    return incident;
};

exports.resolve = async (id, resolution, rootCause, userId) => {
    const incident = incidents.get(id);
    if (!incident) {
        throw new Error('Incident not found');
    }

    incident.status = 'resolved';
    incident.resolution = resolution;
    incident.root_cause = rootCause;
    incident.resolved_at = new Date();
    incident.updated_at = new Date();

    incidents.set(id, incident);
    return incident;
};

exports.close = async (id, userId) => {
    const incident = incidents.get(id);
    if (!incident) {
        throw new Error('Incident not found');
    }

    incident.status = 'closed';
    incident.closed_at = new Date();
    incident.updated_at = new Date();

    incidents.set(id, incident);
    return incident;
};

exports.reopen = async (id, reason, userId) => {
    const incident = incidents.get(id);
    if (!incident) {
        throw new Error('Incident not found');
    }

    incident.status = 'in_progress';
    incident.resolved_at = null;
    incident.closed_at = null;
    incident.updated_at = new Date();

    incidents.set(id, incident);
    return incident;
};

exports.getComments = async (id) => {
    // TODO: Implement comments
    return [];
};

exports.addComment = async (id, content, type, isPublic, userId) => {
    // TODO: Implement add comment
    return {
        id: uuidv4(),
        incident_id: id,
        content,
        type,
        is_public: isPublic,
        user_id: userId,
        created_at: new Date()
    };
};

exports.getRelated = async (id) => {
    return [];
};

exports.linkIncident = async (id, relatedId, relationType) => {
    return true;
};
