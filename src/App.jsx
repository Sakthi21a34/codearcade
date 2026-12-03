import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Portfolio from './components/Portfolio';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FounderModal from './components/FounderModal';
import AdminPanel from './components/AdminPanel';
import { motion, useScroll, useSpring } from 'framer-motion';

function App() {
    const [currentPath, setCurrentPath] = useState(window.location.pathname);
    const [isFounderOpen, setIsFounderOpen] = useState(false);

    useEffect(() => {
        const handleLocationChange = () => {
            setCurrentPath(window.location.pathname);
        };
        window.addEventListener('popstate', handleLocationChange);
        return () => window.removeEventListener('popstate', handleLocationChange);
    }, []);

    const navigateTo = (path) => {
        window.history.pushState({}, '', path);
        setCurrentPath(path);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    if (currentPath === '/admin' || currentPath.startsWith('/admin')) {
        return <AdminPanel onBackToHome={() => navigateTo('/')} />;
    }

    return (
        <div className="min-h-screen relative overflow-hidden">
            {/* Scroll Progress Bar */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-[2px] bg-[var(--accent-color)] origin-left z-[2000]"
                style={{ scaleX }}
            />

            <Navbar onOpenAdmin={() => navigateTo('/admin')} />

            <main className="relative z-10">
                <Hero />

                {/* Services Section */}
                <Features />

                {/* Portfolio Section */}
                <Portfolio onOpenFounder={() => setIsFounderOpen(true)} />

                {/* About & Why Choose Us Section */}
                <About />

                <Contact onOpenFounder={() => setIsFounderOpen(true)} />
            </main>

            <FounderModal isOpen={isFounderOpen} onClose={() => setIsFounderOpen(false)} />

            <Footer />
        </div>
    );
}

export default App;
