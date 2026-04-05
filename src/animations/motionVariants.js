// ===== STAGGER ANIMATIONS ===== 
export const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.1, // starts after header finishes animating
        staggerChildren: 0.2, // each child animates in sequence
      },
    },
  };
  
  export const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

// ===== MODAL ANIMATIONS =====
export const modalSlide = {
  hidden: { y: 200, opacity: 0}, 
  visible: { y: 0, opacity: 1, transition: {duration: 0.5}}, 
  exit: { y: 50 , opacity: 0, transition: {duration: 0.3} }
}

export const modalFade = {
  hidden: {opacity: 0}, 
  visible: {opacity: 1, transition: {duration: 0.5}},
  exit: { opacity: 0, transition: {duration: 0.3}}
}

export const modalSpring = {
  hidden: {opacity: 0, scale: 0}, 
  visible: {opacity: 1, scale: 1, transition: {duration: 0.5}},
  exit: {opacity: 0, scale: 0, transition: {duration: 0.3}}
}


export const slideFromBottomSmall = {
  hidden: { y: 40, opacity: 0}, 
  visible: { y: 0, opacity: 1}
}

export const springVariant = {
  hidden: {scale: 0, opacity: 0}, 
  visible: {scale: 1, opacity: 1}, 
  transition: {
      duration: 0.2, 
      type: "spring", 
      stiffness: 400, 
      damping: 25
  }
}