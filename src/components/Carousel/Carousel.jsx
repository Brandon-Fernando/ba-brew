import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import "./Carousel.css";
import { useNavigate } from "react-router-dom";

const items = [
  { label: "classic coffees", icon: "/Carousel/other.png"}, 
  { label: "specialty coffees", icon: "/Carousel/classic.png"},
  { label : "other drinks", icon: "/Carousel/specialty.png"}
]

export default function Carousel() {
  const containerRef = useRef(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [index, setIndex] = useState(1); // start in middle
  const navigate = useNavigate();

  // Measure container width
  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) setContainerWidth(containerRef.current.offsetWidth);
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const gap = 10; 
  const cardWidth = containerWidth * 0.6; 
  const totalItemWidth = cardWidth + gap;

  const xPosition = -index * totalItemWidth + (containerWidth - cardWidth) / 2;

  const handleDragEnd = (e, info) => {
    if (info.offset.x < -50 && index < items.length - 1) setIndex(index + 1);
    else if (info.offset.x > 50 && index > 0) setIndex(index - 1);
  };

  const maxDrag = 0; 
  const minDrag = -totalItemWidth * (items.length - 1) + (containerWidth - cardWidth);

  return (
    <div className="carousel-container" ref={containerRef}>
      <motion.div
        className="carousel-track"
        drag="x"
        dragConstraints={{ left: minDrag, right: maxDrag }}
        onDragEnd={handleDragEnd}
        animate={{ x: xPosition }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        {items.map((item, i) => (
          <motion.div
            className="carousel-item"
            key={i}
            style={{ width: cardWidth }}
            animate={{
              scale: i === index ? 1 : 0.85,
            }}
            onClick={() => navigate("Menu", { state: {title: item.label}})}
          >
            <span className="light-title">{item.label}</span>

            <img src={item.icon} alt={item.label} />

            <div className="view-items">
              <span>view items</span>

              <i className="fa-solid fa-angle-right"></i>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}