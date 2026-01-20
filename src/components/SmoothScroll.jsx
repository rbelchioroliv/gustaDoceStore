import React, { useRef, useState, useEffect } from "react";
import { useScroll, useSpring, useTransform, motion } from "framer-motion";

const SmoothScroll = ({ children }) => {
    const contentRef = useRef(null);
    const [contentHeight, setContentHeight] = useState(0);

    useEffect(() => {
        if (!contentRef.current) return;

        const resizeObserver = new ResizeObserver((entries) => {
            for (let entry of entries) {
                setContentHeight(entry.contentRect.height);
            }
        });

        resizeObserver.observe(contentRef.current);
        return () => resizeObserver.disconnect();
    }, []);

    const { scrollY } = useScroll();

    const smoothY = useSpring(scrollY, {
        damping: 15,
        stiffness: 100,
        mass: 0.1
    });


    const y = useTransform(smoothY, (value) => -value);

    return (
        <>

            <div style={{ height: contentHeight }} />


            <motion.div
                ref={contentRef}
                style={{
                    y: y,
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100%",
                    willChange: "transform" 
                }}
            >
                {children}
            </motion.div>
        </>
    );
};

export default SmoothScroll;