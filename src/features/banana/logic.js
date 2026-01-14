/**
 * logic.js
 * Core Image Processing Logic for Banana Maturity Detection
 * Uses HSV Color Space for robust color segmentation.
 */

// Helper: Convert RGB to HSV
function rgbToHsv(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h, s, v = max;
    const d = max - min;
    s = max === 0 ? 0 : d / max;
    if (max === min) h = 0;
    else {
        switch (max) {
            case r: h = (g - b) / d + (g < b ? 6 : 0); break;
            case g: h = (b - r) / d + 2; break;
            case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
    }
    return [h * 360, s * 100, v * 100];
}

export function processBananaImage(data, width, height) {
    // Buffers for visualization
    const valueArr = new Uint8ClampedArray(data.length);
    const greenArr = new Uint8ClampedArray(data.length);
    const yellowArr = new Uint8ClampedArray(data.length);
    const brownArr = new Uint8ClampedArray(data.length);
    const combinedArr = new Uint8ClampedArray(data.length);

    let greenCount = 0;
    let yellowCount = 0;
    let brownCount = 0;

    for (let i = 0; i < data.length; i += 4) {
        const r = data[i], g = data[i + 1], b = data[i + 2];

        const [h, s, v] = rgbToHsv(r, g, b);

        // 1. Grayscale (Value Channel) Visualization
        const grayVal = (v / 100) * 255;
        valueArr[i] = grayVal; valueArr[i + 1] = grayVal; valueArr[i + 2] = grayVal; valueArr[i + 3] = 255;

        // 2. Segmentation Logic

        // Brown/Spots: Low value or specific hues with specific saturation/value ranges
        const isBrown = ((h >= 0 && h <= 30) || (h >= 340 && h <= 360) || v < 40) && (s > 20 && v < 85);

        // Green: Hue 75-180
        const isGreen = !isBrown && (h >= 75 && h <= 180) && (v > 25);

        // Yellow: Hue 35-75
        const isYellow = !isBrown && !isGreen && (h >= 35 && h < 75) && (v > 40) && (s > 25);

        if (isBrown) {
            brownCount++;
            // Brown Mask Color (SaddleBrown)
            const cR = 139, cG = 69, cB = 19;
            brownArr[i] = cR; brownArr[i + 1] = cG; brownArr[i + 2] = cB; brownArr[i + 3] = 255;
            combinedArr[i] = cR; combinedArr[i + 1] = cG; combinedArr[i + 2] = cB; combinedArr[i + 3] = 255;
        } else if (isGreen) {
            greenCount++;
            // Green Mask Color (Lime)
            const cR = 0, cG = 255, cB = 0;
            greenArr[i] = cR; greenArr[i + 1] = cG; greenArr[i + 2] = cB; greenArr[i + 3] = 255;
            combinedArr[i] = cR; combinedArr[i + 1] = cG; combinedArr[i + 2] = cB; combinedArr[i + 3] = 255;
        } else if (isYellow) {
            yellowCount++;
            // Yellow Mask Color (Yellow)
            const cR = 255, cG = 255, cB = 0;
            yellowArr[i] = cR; yellowArr[i + 1] = cG; yellowArr[i + 2] = cB; yellowArr[i + 3] = 255;
            combinedArr[i] = cR; combinedArr[i + 1] = cG; combinedArr[i + 2] = cB; combinedArr[i + 3] = 255;
        }
    }

    // Statistics
    const totalFruitPixels = greenCount + yellowCount + brownCount;
    const safeTotal = totalFruitPixels > 0 ? totalFruitPixels : 1;

    const pGreen = (greenCount / safeTotal) * 100;
    const pYellow = (yellowCount / safeTotal) * 100;
    const pBrown = (brownCount / safeTotal) * 100;

    // Classification Rules
    let resultKey = "matang";
    let error = null;

    if (totalFruitPixels < 1000) {
        error = "Objek pisang tidak terdeteksi dengan jelas. Pastikan pencahayaan cukup dan background kontras.";
    } else {
        if (pGreen > 15) {
            resultKey = "mentah";
        } else if (pBrown > 15) {
            resultKey = "lewat_matang";
        } else if (pYellow > 15) {
            resultKey = "matang";
        }
    }

    return {
        stats: {
            green: pGreen.toFixed(1),
            yellow: pYellow.toFixed(1),
            brown: pBrown.toFixed(1)
        },
        resultKey,
        error,
        masks: {
            value: valueArr,
            green: greenArr,
            yellow: yellowArr,
            brown: brownArr,
            combined: combinedArr
        }
    };
}
