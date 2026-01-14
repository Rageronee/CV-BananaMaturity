import { useState, useRef, useCallback } from 'react';
import { processBananaImage } from '../features/banana/logic';
import { BANANA_RECOMMENDATIONS } from '../features/banana/formatting';

export function useBananaAnalysis() {
    const [selectedImage, setSelectedImage] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    // Canvas Refs
    const canvasRefs = {
        original: useRef(null),
        value: useRef(null),
        green: useRef(null),
        yellow: useRef(null),
        brown: useRef(null),
        combined: useRef(null),
    };

    const resetAnalysis = () => {
        setResult(null);
        setError(null);
        setSelectedImage(null);
    };

    const handleImageUpload = (file) => {
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                // Clear previous results/errors first
                setResult(null);
                setError(null);
                // Set the new image
                setSelectedImage(event.target.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const analyzeImage = useCallback(() => {
        if (!selectedImage) return;

        setIsProcessing(true);
        resetAnalysis();

        // Use setTimeout to allow UI to update (show loading state) before heavy blocking task
        setTimeout(() => {
            const img = new Image();
            img.src = selectedImage;

            img.onload = () => {
                try {
                    const maxWidth = 400;
                    const scale = maxWidth / img.width;
                    const width = maxWidth;
                    const height = img.height * scale;

                    // Helper to init canvas size
                    const initCanvas = (ref) => {
                        if (ref.current) {
                            ref.current.width = width;
                            ref.current.height = height;
                        }
                    };

                    Object.values(canvasRefs).forEach(initCanvas);

                    // Draw Original
                    const ctxOriginal = canvasRefs.original.current.getContext('2d');
                    ctxOriginal.drawImage(img, 0, 0, width, height);

                    const frame = ctxOriginal.getImageData(0, 0, width, height);
                    const data = frame.data;

                    // Process
                    const processResult = processBananaImage(data, width, height);

                    if (processResult.error) {
                        setError(processResult.error);
                        setIsProcessing(false);
                        return;
                    }

                    // Render Masks
                    const putData = (ref, pixelData) => {
                        if (ref.current) {
                            const ctx = ref.current.getContext('2d');
                            const imgData = ctx.createImageData(width, height);
                            imgData.data.set(pixelData);
                            ctx.putImageData(imgData, 0, 0);
                        }
                    };

                    putData(canvasRefs.value, processResult.masks.value);
                    putData(canvasRefs.green, processResult.masks.green);
                    putData(canvasRefs.yellow, processResult.masks.yellow);
                    putData(canvasRefs.brown, processResult.masks.brown);
                    putData(canvasRefs.combined, processResult.masks.combined);

                    // Set Result
                    setResult({
                        ...BANANA_RECOMMENDATIONS[processResult.resultKey],
                        stats: processResult.stats,
                        key: processResult.resultKey
                    });

                } catch (err) {
                    console.error("Processing failed", err);
                    setError("Terjadi kesalahan saat memproses citra.");
                } finally {
                    setIsProcessing(false);
                }
            };

            img.onerror = () => {
                setError("Gagal memuat gambar.");
                setIsProcessing(false);
            };

        }, 100); // 100ms delay to ensure Loading UI renders
    }, [selectedImage]);

    return {
        selectedImage,
        isProcessing,
        result,
        error,
        canvasRefs,
        handleImageUpload,
        analyzeImage,
        resetAnalysis
    };
}
