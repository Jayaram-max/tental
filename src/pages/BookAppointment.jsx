import { useState } from 'react';
import { supabase } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';

export default function BookAppointment() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        notes: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // 1. Create patient
            const { data: patient, error: patientError } = await supabase
                .from('patients')
                .insert([{
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone
                }])
                .select()
                .single();

            if (patientError) throw patientError;

            // 2. Create appointment
            const { error: appointmentError } = await supabase
                .from('appointments')
                .insert([{
                    patient_id: patient.id,
                    date: new Date(formData.date).toISOString(),
                    notes: formData.notes
                }]);

            if (appointmentError) throw appointmentError;

            alert('Appointment booked successfully!');
            navigate('/dashboard');
        } catch (error) {
            console.error(error);
            alert('Error booking appointment: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container" style={{ padding: '4rem 0', maxWidth: '600px' }}>
            <div className="card">
                <h2 className="heading" style={{ marginBottom: '2rem', textAlign: 'center' }}>Book an Appointment</h2>
                <form onSubmit={handleSubmit}>
                    <div>
                        <label className="label">Full Name</label>
                        <input
                            type="text"
                            className="input"
                            required
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            placeholder="John Doe"
                        />
                    </div>
                    <div>
                        <label className="label">Email</label>
                        <input
                            type="email"
                            className="input"
                            required
                            value={formData.email}
                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                            placeholder="john@example.com"
                        />
                    </div>
                    <div>
                        <label className="label">Phone Number</label>
                        <input
                            type="tel"
                            className="input"
                            required
                            value={formData.phone}
                            onChange={e => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="+1 234 567 890"
                        />
                    </div>
                    <div>
                        <label className="label">Preferred Date & Time</label>
                        <input
                            type="datetime-local"
                            className="input"
                            required
                            value={formData.date}
                            onChange={e => setFormData({ ...formData, date: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="label">Notes (Optional)</label>
                        <textarea
                            className="input"
                            rows="3"
                            value={formData.notes}
                            onChange={e => setFormData({ ...formData, notes: e.target.value })}
                            placeholder="Any specific concerns?"
                        ></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                        {loading ? 'Booking...' : 'Confirm Booking'}
                    </button>
                </form>
            </div>
        </div>
    );
}
