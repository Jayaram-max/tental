import { Link } from 'react-router-dom';
import { Stethoscope } from 'lucide-react';

export default function Navbar() {
    return (
        <nav style={{ backgroundColor: 'var(--surface)', borderBottom: '1px solid var(--border)', padding: '1rem 0', position: 'sticky', top: 0, zIndex: 100 }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>
                    <Stethoscope size={32} />
                    <span>DentalCare</span>
                </Link>
                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <Link to="/" style={{ fontWeight: 500, color: 'var(--text)' }}>Home</Link>
                    <Link to="/book" style={{ fontWeight: 500, color: 'var(--text)' }}>Book Appointment</Link>
                    <Link to="/dashboard" style={{ fontWeight: 500, color: 'var(--text)' }}>My Appointments</Link>
                    <Link to="/admin" style={{ fontWeight: 500, color: 'var(--primary)', border: '1px solid var(--primary)', padding: '0.25rem 0.75rem', borderRadius: '0.5rem' }}>Admin</Link>
                </div>
            </div>
        </nav>
    );
}
