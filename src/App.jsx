import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { BananaUploader } from './features/banana/components/BananaUploader';
import { ResultCard } from './features/banana/components/ResultCard';
import { ProcessVisualizer } from './features/banana/components/ProcessVisualizer';
import { useBananaAnalysis } from './hooks/useBananaAnalysis';
import { motion } from 'framer-motion';

function AppContent() {
    const {
        selectedImage,
        isProcessing,
        result,
        // error, // Can handle error UI later if needed
        canvasRefs,
        handleImageUpload,
        analyzeImage,
        resetAnalysis
    } = useBananaAnalysis();

    const handleReset = () => {
        resetAnalysis();
        // Also clear the file input if possible, but for now just clear state
        // In a real app we might want to reset the input ref
        window.location.reload(); // Simple reset for now or just clear state
    };

    return (
        <div className="min-h-screen font-sans text-slate-200 selection:bg-yellow-500/30 selection:text-yellow-200">
            <Navbar />

            <main className="container mx-auto px-4 pt-32 pb-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8"
                >

                    {/* LEFT COLUMN: Input & Results */}
                    <div className="lg:col-span-5 space-y-6">
                        <BananaUploader
                            selectedImage={selectedImage}
                            onUpload={handleImageUpload}
                            onAnalyze={analyzeImage}
                            isProcessing={isProcessing}
                            onClear={resetAnalysis}
                        />

                        <ResultCard result={result} />
                    </div>

                    {/* RIGHT COLUMN: Visualizer */}
                    <div className="lg:col-span-7">
                        <ProcessVisualizer canvasRefs={canvasRefs} />
                    </div>

                </motion.div>
            </main>

            <Footer />
        </div>
    );
}

export default function App() {
    return (
        <ThemeProvider>
            <AppContent />
        </ThemeProvider>
    );
}