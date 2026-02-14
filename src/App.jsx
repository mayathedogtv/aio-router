import Navbar from './components/Navbar';
import HeroContent from './components/HeroContent';
import DashboardPreview from './components/DashboardPreview';
import Spotlight from './components/Spotlight';


const VIDEO_URL =
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260201_052917_7fc4e418-3123-40bf-b5ba-394c28eb4b3a.mp4';

export default function App() {
    return (
        <div className="relative min-h-screen bg-[#050505] text-white overflow-x-hidden">
            {/* ─── Background Video ─── */}
            <div className="fixed inset-0 z-0">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover opacity-50"
                    src={VIDEO_URL}
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#050505]" />
            </div>

            {/* ─── Cursor Spotlight ─── */}
            <Spotlight />

            {/* ─── Navbar ─── */}
            <Navbar />

            {/* ─── Hero Content ─── */}
            <HeroContent />

            {/* ─── Dashboard Preview ─── */}
            <DashboardPreview />
        </div>
    );
}
