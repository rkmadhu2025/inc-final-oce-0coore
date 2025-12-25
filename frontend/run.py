#!/usr/bin/env python3
"""
LinkedEye-FinSpot Frontend Application Runner
"""

import os
from app import create_app

app = create_app()

if __name__ == '__main__':
    port = int(os.getenv('FLASK_PORT', 5000))
    debug = os.getenv('FLASK_DEBUG', 'True').lower() == 'true'

    print(f"""
    ╔═══════════════════════════════════════════════════════════╗
    ║                                                           ║
    ║   LinkedEye-FinSpot Enterprise Incident Management        ║
    ║   Frontend Server Starting...                             ║
    ║                                                           ║
    ║   URL: http://localhost:{port}                             ║
    ║   Mode: {'Development' if debug else 'Production'}                                    ║
    ║                                                           ║
    ╚═══════════════════════════════════════════════════════════╝
    """)

    app.run(host='0.0.0.0', port=port, debug=debug)
