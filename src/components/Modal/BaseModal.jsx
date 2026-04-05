import { useEffect } from "react";
import "./BaseModal.css";
import { motion } from "framer-motion";
import { modalSlide, modalFade } from "../../animations/motionVariants";

const BaseModal = ({ children, handleClick, title, icon, footer}) => {
  useEffect(() => {
    const scrollY = window.scrollY;

    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";

    return () => {
      const savedScrollY = document.body.style.top;

      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.width = "";

      window.scrollTo(0, parseInt(savedScrollY || "0") * -1);
    };
  }, []);

  return (
    <>
      <motion.div
        className="backdrop"
        onClick={handleClick}
        variants={modalFade}
        initial="hidden"
        animate="visible"
        exit="exit"
      />

      <motion.div
        className="modal-container"
        variants={modalSlide}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={(e) => e.stopPropagation()}
      >
				<div className="modal-header">
					<i onClick={handleClick} className="fa-solid fa-angle-down"></i>

					<span>{title}</span>

					<img src={icon} alt={title} />
				</div>

        <div className="modal-body">
          {children}
        </div>

				{footer && (
					<div className="modal-footer">
						{/* <div className="footer-button">
							<span>add to order</span>
						</div> */}
						{footer}
					</div>
				)}
				
      </motion.div>
    </>
  );
};

export default BaseModal;