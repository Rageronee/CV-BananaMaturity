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
                    className="space-y-8"
                >
                    {/* TOP SECTION: Input & Process Visualization */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Input Column - Stretches to match height if we use grid */}
                        <div className="lg:col-span-4 h-full">
                            <BananaUploader
                                selectedImage={selectedImage}
                                onUpload={handleImageUpload}
                                onAnalyze={analyzeImage}
                                isProcessing={isProcessing}
                                onClear={resetAnalysis}
                            />
                        </div>

                        {/* Visualizer Column */}
                        <div className="lg:col-span-8 h-full">
                            <ProcessVisualizer canvasRefs={canvasRefs} />
                        </div>
                    </div>

                    {/* BOTTOM SECTION: Results (Full Width) */}
                    <ResultCard result={result} />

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