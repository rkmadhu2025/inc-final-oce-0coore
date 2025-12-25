"""
Network Management Routes
"""

from flask import Blueprint, render_template, session

network_bp = Blueprint('network', __name__, url_prefix='/network')


@network_bp.route('/topology')
def topology():
    """Network topology view"""
    return render_template('network/topology.html', topology={}, user=session.get('user', {}))


@network_bp.route('/devices')
def devices():
    """List network devices"""
    return render_template('network/devices.html', devices=[], user=session.get('user', {}))


@network_bp.route('/devices/<id>')
def device_detail(id):
    """View network device details"""
    return render_template('network/device_detail.html', device={}, user=session.get('user', {}))
