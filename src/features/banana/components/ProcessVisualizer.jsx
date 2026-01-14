import React from 'react';
import { Activity, Eye, Layers } from 'lucide-react';
import { Card } from '../../../components/ui';

export function ProcessVisualizer({ canvasRefs }) {
    const steps = [
        {
            key: 'original',
            label: '1. Input & Resize',
            desc: 'Citra diubah ke lebar 400px.',
            icon: null,
            bg: 'bg-white dark:bg-black/20'
        },
        {
            key: 'value',
            label: '2. Pre-process (Value)',
            desc: 'Intensitas cahaya (V) dari HSV.',
            icon: <Eye size={12} />,
            bg: 'bg-slate-50 dark:bg-slate-800'
        },
        {
            key: 'green',
            label: '3. Segmentasi Hijau',
            desc: 'Area Mentah (Hue 75-180)',
            icon: null,
            bg: 'bg-green-50 dark:bg-green-900/10'
        },
        {
            key: 'yellow',
            label: '4. Segmentasi Kuning',
            desc: 'Area Matang (Hue 35-75)',
            icon: null,
            bg: 'bg-yellow-50 dark:bg-yellow-900/10'
        },
        {
            key: 'brown',
            label: '5. Segmentasi Bercak',
            desc: 'Area Busuk/Bercak (Low Value)',
            icon: null,
            bg: 'bg-amber-50 dark:bg-amber-900/10'
        },
        {
            key: 'combined',
            label: '6. Segmentasi Gabungan',
            desc: 'Total area yang dipisahkan.',
            icon: <Layers size={12} />,
            bg: 'bg-blue-50 dark:bg-blue-900/10'
        }
    ];

    return (
        <Card className="p-6 h-full">
            <h2 className="font-bold text-lg mb-6 flex items-center gap-2 text-slate-800 dark:text-white">
                <Activity className="text-yellow-500" size={20} />
                Visualisasi Tahapan Proses
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {steps.map((step) => (
                    <div key={step.key} className="space-y-2 group">
                        <div className={`flex items-center gap-2 text-[10px] uppercase font-bold px-2 py-1 rounded w-fit ${step.bg} text-slate-600 dark:text-slate-300 transition-colors`}>
                            {step.icon}
                            <span>{step.label}</span>
                        </div>

                        <div className="relative overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 aspect-video shadow-sm transition-all group-hover:shadow-md">
                            <canvas
                                ref={canvasRefs[step.key]}
                                className="w-full h-full object-contain"
                            />
                        </div>

                        <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">
                            {step.desc}
                        </p>
                    </div>
                ))}
            </div>
        </Card>
    );
}
