import { useState } from "react";
import "./UserInfo.css";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { containerVariants, itemVariants } from "../../animations/motionVariants";
import { saveUser } from "../../firebase/users";

const UserInfo = () => {
	const [name, setName] = useState("");
	const navigate = useNavigate();

	const ADMIN_NAME = "bamadebayo";

	const generateId = () => {
		if (crypto.randomUUID) {
			return crypto.randomUUID();
		}
		return Math.random().toString(36).substring(2, 9);
	};

	const handleSubmit = async () => {
    const trimmedName = name.trim();

    if (!trimmedName) return;

    let userId = localStorage.getItem("userId");

    if (!userId) {
      userId = generateId();
      localStorage.setItem("userId", userId);
    }

    const isAdmin = trimmedName === ADMIN_NAME;

    localStorage.setItem("userName", trimmedName);
    localStorage.setItem("isAdmin", isAdmin ? "true" : "false");

    await saveUser(userId, trimmedName);
    navigate("/Home");
  };

  
	return(
		<motion.div 
			className="user-info-container"
			variants={containerVariants}
			initial="hidden"
			animate="visible"
		>
			<motion.img variants={itemVariants} src={"/Logo/Logo.png"} alt="Logo" className="logo"/>

			<motion.div variants={itemVariants} className="user-info-border">
				<div className="user-info-card">
					<div className="user-card-title-input">
						<span className="card-title">ENTER YOUR NAME</span>

						<input 
							type="text" 
							className="user-input"
							onChange={(e) => setName(e.target.value)}
						/>
					</div>
					
					<div onClick={handleSubmit} className="continue-button">
						<span>CONTINUE</span>
					</div>
				</div>
			</motion.div>
		</motion.div>
	)
}

export default UserInfo;