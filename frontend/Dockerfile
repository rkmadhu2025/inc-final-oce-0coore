# ============================================
# LinkedEye-FinSpot Frontend - Production Dockerfile
# Python Flask with Gunicorn + Nginx
# ============================================

# Stage 1: Dependencies
FROM python:3.11-slim AS dependencies

WORKDIR /app

# Install build dependencies
RUN apt-get update && apt-get install -y --no-install-recommends \
    gcc \
    libffi-dev \
    && rm -rf /var/lib/apt/lists/*

# Create virtual environment
RUN python -m venv /opt/venv
ENV PATH="/opt/venv/bin:$PATH"

# Copy requirements and install
COPY requirements.txt .
RUN pip install --no-cache-dir --upgrade pip && \
    pip install --no-cache-dir -r requirements.txt

# Stage 2: Production
FROM python:3.11-slim AS production

# Add labels
LABEL maintainer="LinkedEye-FinSpot Team" \
      version="1.0.0" \
      description="LinkedEye-FinSpot Frontend Application"

# Create non-root user for security
RUN groupadd -g 1001 flask && \
    useradd -r -u 1001 -g flask flask

WORKDIR /app

# Install runtime dependencies
RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    dumb-init \
    && rm -rf /var/lib/apt/lists/* \
    && apt-get clean

# Copy virtual environment from dependencies stage
COPY --from=dependencies /opt/venv /opt/venv
ENV PATH="/opt/venv/bin:$PATH"

# Copy application code
COPY --chown=flask:flask . .

# Remove unnecessary files
RUN rm -rf .git .gitignore .env.example *.md Dockerfile* .dockerignore \
    __pycache__ .pytest_cache tests/ || true

# Create necessary directories
RUN mkdir -p /app/flask_session /app/uploads /app/logs && \
    chown -R flask:flask /app

# Set environment variables
ENV FLASK_APP=run.py \
    FLASK_ENV=production \
    PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1 \
    PORT=8000

# Switch to non-root user
USER flask

# Expose port
EXPOSE 8000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=15s --retries=3 \
    CMD curl -f http://localhost:8000/login || exit 1

# Use dumb-init for proper signal handling
ENTRYPOINT ["dumb-init", "--"]

# Start with Gunicorn
CMD ["gunicorn", "--bind", "0.0.0.0:8000", "--workers", "4", "--threads", "2", \
     "--worker-class", "gthread", "--worker-tmp-dir", "/dev/shm", \
     "--access-logfile", "-", "--error-logfile", "-", \
     "--capture-output", "--enable-stdio-inheritance", \
     "run:app"]
