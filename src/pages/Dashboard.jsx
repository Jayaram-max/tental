import { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';

export default function Dashboard() {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            const { data, error } = await supabase
                .from('appointments')
                .select(`
          *,
          patients (name, email, phone)
        `)
                .order('date', { ascending: true });

            if (error) throw error;
            setAppointments(data);
        } catch (error) {
            console.error('Error fetching appointments:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>Loading...</div>;

    return (
        <div className="container" style={{ padding: '4rem 0' }}>
            <h2 className="heading" style={{ marginBottom: '2rem' }}>Upcoming Appointments</h2>
            <div style={{ display: 'grid', gap: '1rem' }}>
                {appointments.map(apt => (
                    <div key={apt.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                        <div>
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{apt.patients?.name || 'Unknown Patient'}</h3>
                            <p style={{ color: 'var(--text-light)' }}>{new Date(apt.date).toLocaleString()}</p>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>{apt.patients?.phone}</p>
                        </div>
                        <span style={{
                            padding: '0.5rem 1rem',
                            borderRadius: '2rem',
                            backgroundColor: apt.status === 'scheduled' ? '#e0f2fe' : '#f1f5f9',
                            color: apt.status === 'scheduled' ? '#0284c7' : '#64748b',
                            fontWeight: 600,
                            fontSize: '0.9rem'
                        }}>
                            {apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}
                        </span>
                    </div>
                ))}
                {appointments.length === 0 && (
                    <div className="card" style={{ textAlign: 'center', color: 'var(--text-light)' }}>
                        <p>No appointments found.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
