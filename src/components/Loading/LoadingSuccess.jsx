import { OrbitProgress } from "react-loading-indicators";
import "./LoadingSuccess.css";
import { motion } from "framer-motion";
import { springVariant, slideFromBottomSmall } from "../../animations/motionVariants";

const LoadingSuccess = ({isLoading, dark}) => {

	if(isLoading){
		return(
			<motion.div 
				className="load-success-container"
				variants={slideFromBottomSmall}
				initial="hidden"
				animate="visible"
				transition={{ duration: 0.5 }}
			>
				{dark ? (
					<OrbitProgress color="#CA5050" size="large" text="" textColor="" />
				) : (
					<OrbitProgress color="#EADDCA" size="large" text="" textColor="" />
				)}
			</motion.div>
		)
	}

	return(
		<motion.div 
			className="load-success-container"
			variants={springVariant}
			initial="hidden"
			animate="visible"
		>
			<div className={`success ${dark ? "dark" : ""}`}>
				<i className="fa-solid fa-check"></i>
			</div>
		</motion.div>
	)
}

export default LoadingSuccess;