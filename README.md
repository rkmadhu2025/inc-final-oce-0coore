# LinkedEye-FinSpot Enterprise Incident Management Platform

Enterprise-grade IT Service Management (ITSM) platform inspired by ServiceNow, PagerDuty, and Grafana.

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND                                 │
│                   Python Flask + Jinja2                          │
│                  JavaScript + Chart.js                           │
│                       Port: 5000                                 │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│                         BACKEND                                  │
│                  Node.js + Express                               │
│                     REST API                                     │
│                       Port: 3000                                 │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│                        DATABASE                                  │
│                      PostgreSQL                                  │
│                       Port: 5432                                 │
└─────────────────────────────────────────────────────────────────┘
```

## Features

- **Incident Management** - Full ITIL lifecycle
- **Change Management** - CAB workflows, calendar view
- **Problem Management** - Root cause analysis
- **Asset Management** - CMDB with relationships
- **Network Monitoring** - Topology, device metrics
- **Analytics & Reports** - MTTR, SLA, trends
- **User & Group Admin** - RBAC, team management
- **Integrations** - ServiceNow, Jira, Slack, PagerDuty

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend Server | Python 3.11 + Flask |
| Templates | Jinja2 |
| Frontend JS | Vanilla ES6+ |
| Charts | Chart.js |
| Icons | Font Awesome 6 |
| Backend API | Node.js 20 + Express |
| Database | PostgreSQL 16 |
| Auth | JWT + bcrypt |
| Validation | Joi |

## Quick Start

### Using Docker (Recommended)

```bash
# Start all services
cd infrastructure
docker-compose up -d

# Access the application
# Frontend: http://localhost:5000
# Backend API: http://localhost:3000
```

### Manual Setup

#### Backend (Node.js)

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your settings
npm run dev
```

#### Frontend (Python)

```bash
cd frontend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python run.py
```

#### Database (PostgreSQL)

```bash
# Create database
createdb linkedeye_finspot

# Run schema
psql linkedeye_finspot < database/schemas/init.sql
```

## Demo Credentials

```
Email: admin@linkedeye.com
Password: demo123
```

## Project Structure

```
linkedeye-finspot/
├── frontend/               # Python Flask Frontend
│   ├── app/               # Flask application
│   │   ├── routes/        # Route blueprints
│   │   ├── services/      # API client services
│   │   └── utils/         # Utilities
│   ├── templates/         # Jinja2 templates
│   ├── static/            # CSS, JS, images
│   └── run.py             # Entry point
│
├── backend/               # Node.js Backend API
│   ├── src/
│   │   ├── routes/        # API routes
│   │   ├── controllers/   # Request handlers
│   │   ├── services/      # Business logic
│   │   ├── middleware/    # Auth, RBAC
│   │   └── utils/         # Utilities
│   └── package.json
│
├── database/              # PostgreSQL
│   └── schemas/           # SQL schemas
│
├── infrastructure/        # Docker, deployment
│   └── docker-compose.yml
│
├── reference/             # Original HTML files
│
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/register` - Register
- `GET /api/v1/auth/me` - Current user

### Incidents
- `GET /api/v1/incidents` - List incidents
- `POST /api/v1/incidents` - Create incident
- `GET /api/v1/incidents/:id` - Get incident
- `PUT /api/v1/incidents/:id` - Update incident
- `PUT /api/v1/incidents/:id/resolve` - Resolve

### Changes
- `GET /api/v1/changes` - List changes
- `GET /api/v1/changes/calendar` - Calendar view
- `PUT /api/v1/changes/:id/approve` - Approve change

### Analytics
- `GET /api/v1/analytics/dashboard` - Dashboard metrics
- `GET /api/v1/analytics/mttr` - MTTR data
- `GET /api/v1/analytics/sla` - SLA compliance

## License

MIT License
