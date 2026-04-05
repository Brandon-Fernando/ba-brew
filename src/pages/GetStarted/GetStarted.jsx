import { useNavigate } from "react-router-dom"
import "./GetStarted.css"
import { motion } from "framer-motion";
import { containerVariants, itemVariants } from "../../animations/motionVariants";

const GetStarted = () => {
	const navigate = useNavigate();

	return(
		<motion.div 
			className="container"
			variants={containerVariants}
			initial="hidden"
			animate="visible"
		>
			<motion.img variants={itemVariants} src={"/Logo/Logo.png"} alt="logo" className="logo"/>

			<motion.div variants={itemVariants} className="main-title">
				<div className="line"/>
				<span>BA BREW</span>
				<div className="line"/>
			</motion.div>

			<motion.div variants={itemVariants} onClick={() => navigate("/User-Info")} className="get-started-button">
				<span>GET STARTED</span>
			</motion.div>
		</motion.div>
	)
}

export default GetStarted;