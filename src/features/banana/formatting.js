export const BANANA_RECOMMENDATIONS = {
    mentah: {
        status: "MENTAH (Unripe)",
        description: "Pisang masih keras, kulit dominan hijau, rasa sepat/kurang manis.",
        action: "Peraman (Simpan di suhu ruang 2-3 hari).",
        food: [
            "Keripik Pisang (Banana Chips)",
            "Pisang Rebus (Boiled Green Banana)",
            "Kari Pisang (Masakan savory)"
        ],
        // Tailwind classes for styling logic
        styles: {
            text: "text-green-600 dark:text-green-400",
            bg: "bg-green-100 dark:bg-green-900/30",
            border: "border-green-500",
            statsBg: "bg-green-50 dark:bg-green-900/20",
            statsBorder: "border-green-100 dark:border-green-800",
        }
    },
    matang: {
        status: "MATANG (Ripe)",
        description: "Pisang berwarna kuning cerah, tekstur pas, rasa manis optimal.",
        action: "Siap dimakan langsung (Table Banana).",
        food: [
            "Dimakan Langsung (Buah Meja)",
            "Pisang Goreng Crispy",
            "Pisang Molen",
            "Smoothie Pisang (Segar)"
        ],
        styles: {
            text: "text-yellow-600 dark:text-yellow-400",
            bg: "bg-yellow-100 dark:bg-yellow-900/30",
            border: "border-yellow-500",
            statsBg: "bg-yellow-50 dark:bg-yellow-900/20",
            statsBorder: "border-yellow-100 dark:border-yellow-800",
        }
    },
    lewat_matang: {
        status: "LEWAT MATANG (Overripe)",
        description: "Kulit penuh bercak coklat/hitam, tekstur lembek, aroma menyengat, sangat manis.",
        action: "Jangan dibuang! Ini pemanis alami terbaik.",
        food: [
            "Banana Bread / Bolu Pisang (Best!)",
            "Pancake Pisang (Tanpa gula tambahan)",
            "Es Krim Pisang (Nice Cream)",
            "Nugget Pisang"
        ],
        styles: {
            text: "text-amber-700 dark:text-amber-400",
            bg: "bg-amber-100 dark:bg-amber-900/30",
            border: "border-amber-600",
            statsBg: "bg-amber-50 dark:bg-amber-900/20",
            statsBorder: "border-amber-100 dark:border-amber-800",
        }
    }
};
