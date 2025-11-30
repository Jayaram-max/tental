import { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';
import { Check, X, Trash2, Clock, User, Calendar } from 'lucide-react';

export default function AdminPanel() {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            const { data, error } = await supabase
                .from('appointments')
                .select(`
          *,
          patients (name, email, phone, history)
        `)
                .order('date', { ascending: true });

            if (error) throw error;
            setAppointments(data);
        } catch (error) {
            console.error('Error fetching appointments:', error);
            alert('Error fetching data');
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (id, newStatus) => {
        try {
            const { error } = await supabase
                .from('appointments')
                .update({ status: newStatus })
                .eq('id', id);

            if (error) throw error;

            // Update local state
            setAppointments(appointments.map(app =>
                app.id === id ? { ...app, status: newStatus } : app
            ));
        } catch (error) {
            console.error('Error updating status:', error);
            alert('Failed to update status');
        }
    };

    const deleteAppointment = async (id) => {
        if (!window.confirm('Are you sure you want to delete this appointment?')) return;

        try {
            const { error } = await supabase
                .from('appointments')
                .delete()
                .eq('id', id);

            if (error) throw error;

            setAppointments(appointments.filter(app => app.id !== id));
        } catch (error) {
            console.error('Error deleting appointment:', error);
            alert('Failed to delete appointment');
        }
    };

    const filteredAppointments = filter === 'all'
        ? appointments
        : appointments.filter(app => app.status === filter);

    const getStatusColor = (status) => {
        switch (status) {
            case 'confirmed': return 'bg-green-100 text-green-700 border-green-200';
            case 'cancelled': return 'bg-red-100 text-red-700 border-red-200';
            case 'completed': return 'bg-blue-100 text-blue-700 border-blue-200';
            default: return 'bg-yellow-100 text-yellow-700 border-yellow-200';
        }
    };

    if (loading) return <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>Loading Admin Panel...</div>;

    return (
        <div className="container" style={{ padding: '4rem 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 className="heading">Admin Dashboard</h2>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {['all', 'scheduled', 'confirmed', 'completed', 'cancelled'].map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            style={{
                                padding: '0.5rem 1rem',
                                borderRadius: '0.5rem',
                                backgroundColor: filter === f ? 'var(--primary)' : 'white',
                                color: filter === f ? 'white' : 'var(--text)',
                                border: '1px solid var(--border)',
                                textTransform: 'capitalize',
                                fontWeight: 500
                            }}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            <div className="card" style={{ overflowX: 'auto', padding: 0 }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
                    <thead>
                        <tr style={{ backgroundColor: 'var(--background)', borderBottom: '1px solid var(--border)' }}>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Patient</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Date & Time</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Status</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Notes</th>
                            <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredAppointments.map(app => (
                            <tr key={app.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                <td style={{ padding: '1rem' }}>
                                    <div style={{ fontWeight: 600 }}>{app.patients?.name}</div>
                                    <div style={{ fontSize: '0.875rem', color: 'var(--text-light)' }}>{app.patients?.phone}</div>
                                    <div style={{ fontSize: '0.875rem', color: 'var(--text-light)' }}>{app.patients?.email}</div>
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <Calendar size={16} className="text-gray-400" />
                                        {new Date(app.date).toLocaleDateString()}
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem', color: 'var(--text-light)', fontSize: '0.9rem' }}>
                                        <Clock size={16} />
                                        {new Date(app.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </div>
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    <span style={{
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '1rem',
                                        fontSize: '0.875rem',
                                        fontWeight: 600,
                                        textTransform: 'capitalize',
                                        backgroundColor: app.status === 'confirmed' ? '#dcfce7' : app.status === 'cancelled' ? '#fee2e2' : app.status === 'completed' ? '#dbeafe' : '#fef9c3',
                                        color: app.status === 'confirmed' ? '#166534' : app.status === 'cancelled' ? '#991b1b' : app.status === 'completed' ? '#1e40af' : '#854d0e',
                                    }}>
                                        {app.status}
                                    </span>
                                </td>
                                <td style={{ padding: '1rem', maxWidth: '200px', fontSize: '0.9rem', color: 'var(--text-light)' }}>
                                    {app.notes || '-'}
                                </td>
                                <td style={{ padding: '1rem', textAlign: 'right' }}>
                                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                                        {app.status === 'scheduled' && (
                                            <button
                                                onClick={() => updateStatus(app.id, 'confirmed')}
                                                title="Confirm Appointment"
                                                style={{ padding: '0.5rem', borderRadius: '0.5rem', backgroundColor: '#dcfce7', color: '#166534' }}
                                            >
                                                <Check size={18} />
                                            </button>
                                        )}
                                        {app.status === 'confirmed' && (
                                            <button
                                                onClick={() => updateStatus(app.id, 'completed')}
                                                title="Mark Completed"
                                                style={{ padding: '0.5rem', borderRadius: '0.5rem', backgroundColor: '#dbeafe', color: '#1e40af' }}
                                            >
                                                <Check size={18} />
                                            </button>
                                        )}
                                        {(app.status === 'scheduled' || app.status === 'confirmed') && (
                                            <button
                                                onClick={() => updateStatus(app.id, 'cancelled')}
                                                title="Cancel Appointment"
                                                style={{ padding: '0.5rem', borderRadius: '0.5rem', backgroundColor: '#fee2e2', color: '#991b1b' }}
                                            >
                                                <X size={18} />
                                            </button>
                                        )}
                                        <button
                                            onClick={() => deleteAppointment(app.id)}
                                            title="Delete Record"
                                            style={{ padding: '0.5rem', borderRadius: '0.5rem', backgroundColor: '#f3f4f6', color: '#4b5563' }}
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {filteredAppointments.length === 0 && (
                            <tr>
                                <td colSpan="5" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-light)' }}>
                                    No appointments found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
