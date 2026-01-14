import React from 'react';
import { motion } from 'framer-motion';
import { ChefHat, Info } from 'lucide-react';
import { Card, Badge } from '../../../components/ui';
import { cn } from '../../../utils/cn';

export function ResultCard({ result }) {
    if (!result) return null;

    return (
        <Card className={cn("overflow-hidden border-l-8", result.styles.border)}>
            {/* Header Section */}
            <div className={cn("p-6 border-b border-white/5 bg-gradient-to-br from-white/5 to-transparent relative")}>
                <div className={cn("absolute inset-0 opacity-10 blur-xl", result.styles.bg)}></div>
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="relative"
                >
                    <p className="text-xs font-bold uppercase tracking-wider opacity-60 mb-1 text-slate-400">
                        Hasil Deteksi
                    </p>
                    <h2 className={cn("text-3xl font-bold tracking-tight", result.styles.text)}>
                        {result.status}
                    </h2>
                    <p className="text-sm mt-2 font-medium text-slate-400">
                        {result.description}
                    </p>
                </motion.div>
            </div>

            <div className="p-6 space-y-6">
                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-3 text-center">
                    <StatBox label="Hijau" value={`${result.stats.green}%`} colorClass="text-green-400" bgClass="bg-green-500/10 border-green-500/20" />
                    <StatBox label="Kuning" value={`${result.stats.yellow}%`} colorClass="text-yellow-400" bgClass="bg-yellow-500/10 border-yellow-500/20" />
                    <StatBox label="Bercak" value={`${result.stats.brown}%`} colorClass="text-amber-400" bgClass="bg-amber-500/10 border-amber-500/20" />
                </div>

                {/* Food Recommendations */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    <h3 className="font-bold text-slate-200 mb-4 flex items-center gap-2">
                        <ChefHat size={20} className="text-yellow-500" />
                        Rekomendasi Olahan
                    </h3>
                    <ul className="space-y-2">
                        {result.food.map((item, idx) => (
                            <li
                                key={idx}
                                className="flex items-center gap-3 bg-white/5 p-3 rounded-lg border border-white/10 hover:border-yellow-500/30 transition-colors"
                            >
                                <div className="h-2 w-2 rounded-full bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)]"></div>
                                <span className="text-sm font-medium text-slate-300">{item}</span>
                            </li>
                        ))}
                    </ul>
                </motion.div>

                {/* Action Box */}
                <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-xl flex items-start gap-3 text-blue-300 text-sm">
                    <Info className="shrink-0 mt-0.5" size={18} />
                    <p>{result.action}</p>
                </div>
            </div>
        </Card>
    );
}

function StatBox({ label, value, colorClass, bgClass }) {
    return (
        <div className={cn("p-3 rounded-xl border", bgClass)}>
            <p className="text-[10px] uppercase font-bold text-slate-400">{label}</p>
            <p className={cn("font-bold text-lg", colorClass)}>{value}</p>
        </div>
    )
}
