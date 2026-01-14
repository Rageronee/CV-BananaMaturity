import React from 'react';
import { cn } from '../../utils/cn';

// --- ATOMS ---

export function Card({ children, className }) {
    return (
        <div className={cn(
            "bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none overflow-hidden transition-all duration-300",
            className
        )}>
            {children}
        </div>
    );
}

export function Button({ children, onClick, disabled, className, variant = 'primary' }) {
    const baseStyles = "px-6 py-3 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2 transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-300 hover:to-yellow-400 text-yellow-950 shadow-lg shadow-yellow-500/30",
        outline: "border-2 border-slate-200 dark:border-slate-700 hover:border-yellow-500 text-slate-600 dark:text-slate-300 hover:text-yellow-600 dark:hover:text-yellow-400 bg-transparent",
        ghost: "bg-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
    };

    return (
        <button onClick={onClick} disabled={disabled} className={cn(baseStyles, variants[variant], className)}>
            {children}
        </button>
    );
}

export function Badge({ children, className }) {
    return (
        <span className={cn(
            "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider",
            className
        )}>
            {children}
        </span>
    );
}
