import { Link } from 'react-router-dom';
import { Calendar, Shield, Smile } from 'lucide-react';

export default function Home() {
    return (
        <div>
            <section style={{ padding: '6rem 0', textAlign: 'center' }}>
                <div className="container">
                    <h1 className="heading" style={{ fontSize: '3.5rem', marginBottom: '1.5rem', lineHeight: 1.2 }}>
                        Your Smile, Our <span className="text-gradient">Passion</span>
                    </h1>
                    <p style={{ fontSize: '1.25rem', color: 'var(--text-light)', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
                        Experience world-class dental care with our expert team. We ensure your smile stays bright and healthy.
                    </p>
                    <Link to="/book" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
                        Book Your Visit
                    </Link>
                </div>
            </section>

            <section style={{ padding: '4rem 0', backgroundColor: 'white' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        <FeatureCard
                            icon={<Shield size={40} color="var(--primary)" />}
                            title="Expert Care"
                            desc="Our dentists are certified professionals with years of experience."
                        />
                        <FeatureCard
                            icon={<Calendar size={40} color="var(--primary)" />}
                            title="Easy Scheduling"
                            desc="Book appointments online instantly without any hassle."
                        />
                        <FeatureCard
                            icon={<Smile size={40} color="var(--primary)" />}
                            title="Best Results"
                            desc="We use the latest technology to ensure the best results for your teeth."
                        />
                    </div>
                </div>
            </section>
        </div>
    );
}

function FeatureCard({ icon, title, desc }) {
    return (
        <div className="card" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
            <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>{icon}</div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{title}</h3>
            <p style={{ color: 'var(--text-light)' }}>{desc}</p>
        </div>
    );
}
