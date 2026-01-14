import React from 'react';
import { Upload, Camera, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, Button } from '../../../components/ui';

export function BananaUploader({ selectedImage, onUpload, onClear, onAnalyze, isProcessing }) {
    return (
        <Card className="p-6 flex flex-col gap-6 h-full justify-between">
            <h2 className="text-lg font-bold text-white mb-0 flex items-center gap-2">
                <Camera className="text-yellow-500" size={20} />
                Input Citra
            </h2>

            <div className="flex flex-col gap-4">
                <AnimatePresence mode="wait">
                    {!selectedImage ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            key="uploader"
                            className="relative group h-64 md:h-80"
                        >
                            <div className="absolute inset-0 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl transition-colors group-hover:border-yellow-500 dark:group-hover:border-yellow-500 bg-slate-50 dark:bg-slate-800/50" />

                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 pointer-events-none">
                                <div className="w-16 h-16 bg-white dark:bg-slate-700 rounded-full shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                    <Upload className="text-slate-400 dark:text-slate-300" size={24} />
                                </div>
                                <p className="font-bold text-slate-700 dark:text-slate-200">
                                    Klik untuk upload foto
                                </p>
                                <p className="text-xs text-slate-400 mt-1 max-w-[200px]">
                                    Format: JPG, PNG. Gunakan background polos untuk hasil terbaik.
                                </p>
                            </div>

                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                    if (e.target.files?.[0]) onUpload(e.target.files[0]);
                                }}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            />
                        </motion.div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            key="preview"
                            className="relative h-64 md:h-80 rounded-xl overflow-hidden bg-black/50 group border border-white/10"
                        >
                            <img
                                src={selectedImage}
                                alt="Selected"
                                className="w-full h-full object-contain md:object-cover opacity-90"
                            />

                            <button
                                onClick={onClear}
                                className="absolute top-2 right-2 p-1.5 bg-black/50 hover:bg-red-500 text-white rounded-full transition-colors backdrop-blur-md"
                            >
                                <X size={16} />
                            </button>

                            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                                <p className="text-white text-xs font-medium">Siap diproses</p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <Button
                    onClick={onAnalyze}
                    disabled={!selectedImage || isProcessing}
                    className="w-full shadow-yellow-500/20"
                >
                    {isProcessing ? (
                        <>
                            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Menganalisis...
                        </>
                    ) : (
                        "Analisis Kematangan"
                    )}
                </Button>

                {/* Tips Alert */}
                <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3 text-xs text-yellow-500/80">
                    <p className="font-bold mb-1 flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-yellow-500"></span>
                        Tips Hasil Optimal:
                    </p>
                    <ul className="list-disc list-inside space-y-0.5 opacity-80 pl-1">
                        <li>Gunakan background polos (Putih/Hitam)</li>
                        <li>Pastikan pencahayaan terang & merata</li>
                        <li>Foto 1 buah pisang secara utuh</li>
                    </ul>
                </div>
            </div>
        </Card >
    );
}
