import React, { useRef, useState, useEffect } from "react";
import { useScroll, useTransform, motion, MotionValue } from "framer-motion";

export const ContainerScroll = ({
  titleComponent,
  children,
}: {
  titleComponent: string | React.ReactNode;
  children: React.ReactNode;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  const scaleDimensions = () => {
    return isMobile ? [0.85, 0.95] : [1.02, 0.9];
  };

  // We rotate from flat (0) to slightly tilted back (12deg) as we scroll down to transition into the timeline
  const rotate = useTransform(scrollYProgress, [0, 1], [0, -12]);
  const scale = useTransform(scrollYProgress, [0, 1], scaleDimensions());
  const translate = useTransform(scrollYProgress, [0, 0.8], [0, -50]);
  const opacity = useTransform(scrollYProgress, [0.6, 1], [1, 0.15]); // Fade out slightly at the bottom

  return (
    <div
      className="h-[130vh] w-full flex items-center justify-center relative bg-luxury-ivory overflow-hidden"
      ref={containerRef}
    >
      <div
        className="w-full relative py-6 md:py-12"
        style={{
          perspective: "1000px",
        }}
      >
        <Header translate={translate} titleComponent={titleComponent} />
        <Card rotate={rotate} translate={translate} scale={scale} opacity={opacity}>
          {children}
        </Card>
      </div>
    </div>
  );
};

export const Header = ({ translate, titleComponent }: { translate: MotionValue<number>; titleComponent: any }) => {
  return (
    <motion.div
      style={{
        translateY: translate,
      }}
      className="max-w-7xl mx-auto text-center px-4"
    >
      {titleComponent}
    </motion.div>
  );
};

export const Card = ({
  rotate,
  scale,
  opacity,
  children,
}: {
  rotate: MotionValue<number>;
  scale: MotionValue<number>;
  translate: MotionValue<number>;
  opacity: MotionValue<number>;
  children: React.ReactNode;
}) => {
  return (
    <motion.div
      style={{
        rotateX: rotate,
        scale,
        opacity,
        boxShadow:
          "0 0 #00000010, 0 10px 30px rgba(225, 224, 204, 0.15), 0 30px 60px rgba(0, 0, 0, 0.05)",
      }}
      className="max-w-7xl mx-auto h-[70vh] w-[92vw] border border-luxury-gold/20 p-2 md:p-3 bg-white/40 glass rounded-[24px] shadow-xl overflow-hidden"
    >
      <div className="h-full w-full overflow-hidden rounded-[18px] bg-luxury-ivory relative">
        {children}
      </div>
    </motion.div>
  );
};
