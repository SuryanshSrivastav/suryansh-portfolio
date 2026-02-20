"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useScroll, useMotionValueEvent, motion, useTransform } from "framer-motion";
import framesData from "../../public/sequence/frames.json";

export default function ScrollyCanvas() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [imagesLoaded, setImagesLoaded] = useState(0);

    // Set up scroll progress tracking
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Load all sequence images
    useEffect(() => {
        let loadedCount = 0;
        const loadedImages: HTMLImageElement[] = [];

        // Preload loop
        framesData.forEach((filename) => {
            const img = new Image();
            img.src = `/sequence/${filename}`;
            img.onload = () => {
                loadedCount++;
                setImagesLoaded(loadedCount);
            };
            loadedImages.push(img);
        });

        setImages(loadedImages);
    }, []);

    // Drawing logic for covering canvas like CSS `object-fit: cover`
    const drawImage = useCallback(
        (index: number) => {
            if (!canvasRef.current || !images[index]) return;

            const canvas = canvasRef.current;
            const ctx = canvas.getContext("2d", { alpha: false }); // alpha: false optimizes rendering
            if (!ctx) return;

            const img = images[index];

            // Re-evaluate canvas drawing size to maintain crispness
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;

            const canvasRatio = canvas.width / canvas.height;
            const imgRatio = img.width / img.height;

            let renderWidth = canvas.width;
            let renderHeight = canvas.height;
            let offsetX = 0;
            let offsetY = 0;

            if (canvasRatio > imgRatio) {
                renderHeight = canvas.width / imgRatio;
                offsetY = (canvas.height - renderHeight) / 2;
            } else {
                renderWidth = canvas.height * imgRatio;
                offsetX = (canvas.width - renderWidth) / 2;
            }

            ctx.fillStyle = "#121212";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = "high";
            ctx.drawImage(img, offsetX, offsetY, renderWidth, renderHeight);
        },
        [images]
    );

    // Triggers draw action linked to scroll 
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (images.length === 0 || imagesLoaded < framesData.length) return;

        const maxIndex = framesData.length - 1;
        const index = Math.min(
            maxIndex,
            Math.max(0, Math.floor(latest * framesData.length))
        );

        // Batch draw onto next frame for performance
        requestAnimationFrame(() => drawImage(index));
    });

    // Re-draw when all images load or when window resizes
    useEffect(() => {
        if (imagesLoaded === framesData.length) {
            // initial draw
            requestAnimationFrame(() => drawImage(0));
        }

        const handleResize = () => {
            if (imagesLoaded === framesData.length) {
                const currentProgress = scrollYProgress.get();
                const maxIndex = framesData.length - 1;
                const index = Math.min(
                    maxIndex,
                    Math.max(0, Math.floor(currentProgress * framesData.length))
                );
                requestAnimationFrame(() => drawImage(index));
            }
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [imagesLoaded, drawImage, scrollYProgress]);


    // Parallax Text Animations (using the same scroll connection)
    const y1 = useTransform(scrollYProgress, [0, 0.3], [0, -200]);
    const opacity1 = useTransform(scrollYProgress, [0, 0.2, 0.3], [1, 1, 0]);

    const y2 = useTransform(scrollYProgress, [0.1, 0.3, 0.6], [200, 0, -200]);
    const opacity2 = useTransform(scrollYProgress, [0.1, 0.3, 0.5, 0.6], [0, 1, 1, 0]);

    const y3 = useTransform(scrollYProgress, [0.4, 0.6, 0.9], [200, 0, -200]);
    const opacity3 = useTransform(scrollYProgress, [0.4, 0.6, 0.8, 0.9], [0, 1, 1, 0]);


    return (
        <div ref={containerRef} className="relative h-[500vh] w-full bg-[#121212]">
            {/* Sticky Canvas Container */}
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                {/* Loading Screen */}
                {imagesLoaded < framesData.length && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center z-50 bg-[#121212] text-white">
                        <span className="text-sm tracking-widest uppercase mb-4 opacity-50 font-sans">
                            Loading Sequence ({Math.round((imagesLoaded / framesData.length) * 100)}%)
                        </span>
                        <div className="w-48 h-1 bg-white/20 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-white transition-all duration-300 ease-out"
                                style={{ width: `${(imagesLoaded / framesData.length) * 100}%` }}
                            />
                        </div>
                    </div>
                )}

                {/* Render Canvas */}
                <canvas ref={canvasRef} className="w-full h-full block absolute inset-0 z-0" />

                {/* Overlay Texts (z-10 on top of canvas) */}
                <div className="absolute inset-0 z-10 pointer-events-none">
                    {/* Section 1 */}
                    <motion.div
                        style={{ y: y1, opacity: opacity1 }}
                        className="absolute inset-0 flex items-center justify-center text-center"
                    >
                        <div>
                            <h1 className="text-5xl md:text-8xl font-black mb-4 tracking-tighter text-white drop-shadow-lg">
                                Suryansh Srivastava
                            </h1>
                            <p className="text-xl md:text-3xl font-light text-white/80">
                                CS Student & Problem Solver.
                            </p>
                        </div>
                    </motion.div>

                    {/* Section 2 */}
                    <motion.div
                        style={{ y: y2, opacity: opacity2 }}
                        className="absolute inset-0 flex items-center justify-start text-left px-12 md:px-32"
                    >
                        <h2 className="text-5xl md:text-7xl font-bold max-w-2xl text-white drop-shadow-xl leading-tight">
                            I build <br className="hidden md:block" /> algorithms & <br className="hidden md:block" /> web apps.
                        </h2>
                    </motion.div>

                    {/* Section 3 */}
                    <motion.div
                        style={{ y: y3, opacity: opacity3 }}
                        className="absolute inset-0 flex items-center justify-end text-right px-12 md:px-32"
                    >
                        <h2 className="text-5xl md:text-7xl font-bold max-w-2xl text-white drop-shadow-xl leading-tight">
                            Bridging logic <span className="text-zinc-500 italic">&</span> code.
                        </h2>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
