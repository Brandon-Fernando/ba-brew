import { useLocation, useNavigate } from "react-router-dom";
import "./Menu.css";
import { AnimatePresence, motion } from "framer-motion";
import { containerVariants, itemVariants } from "../../animations/motionVariants";
import { MENU_MAP } from "../../data/menuData";
import BaseModal from "../../components/Modal/BaseModal";
import { useState, useEffect } from "react";
import SpecialtyModal from "./Specialty/SpecialtyModal";
import { MENU_ICON } from "../../data/menuData";

const Menu = () => {
	const location = useLocation();
	const navigate = useNavigate();
	const title = location.state?.title || "Menu";
	const items = MENU_MAP[title] || [];
	const icon = MENU_ICON[title] || "";
	const [openModal, setOpenModal] = useState(false);
	const [drink, setDrink] = useState([]);
	

	const handleShow = (drink) => {
		setDrink(drink);
		setOpenModal(true);
	}

  return(
		<motion.div 
			className="menu-container"
			variants={containerVariants}
			initial="hidden"
			animate="visible"
		>
			{/* ===== BACK BUTTON ====  */}
			<motion.div 
				onClick={() => navigate("/Home")} 
				className="back-button-container"
				variants={itemVariants}
			>
				<i className="fa-solid fa-angle-left"></i>
				<span>back</span>
			</motion.div>

			{/* ===== TITLE =====  */}
			<motion.div variants={itemVariants} className="menu-title">
				<div className="title-line"/>

				<span>{title}</span>

				<div className="title-line"/>
			</motion.div>

			{/* ===== ITEMS ====  */}
			<div className="menu-items-container">
				{items.map((item, i) => (
					<motion.div 
						className="menu-item"
						key={i}
						variants={itemVariants}
						onClick={() => handleShow(item)}
					>
						<span>{item.label}</span>

						<div className="select-button">
							<i className="fa-solid fa-angle-right"></i>
						</div>
					</motion.div>
				))}
			</div>

			<AnimatePresence mode="wait">
				{openModal && (
					<SpecialtyModal setOpenModal={setOpenModal} drink={drink} icon={icon}/>
				)}
			</AnimatePresence>

		</motion.div>
	)
}

export default Menu;