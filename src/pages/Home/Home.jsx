import Carousel from "../../components/Carousel/Carousel";
import "./Home.css";
import { useLocation, Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import { containerVariants, itemVariants } from "../../animations/motionVariants";
import { getUser } from "../../firebase/users";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const location = useLocation();
	const navigate = useNavigate();
  const isSubRoute = location.pathname !== "/Home";

  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);

  const userId = localStorage.getItem("userId");
	const isAdmin = localStorage.getItem("isAdmin") === "true";

  useEffect(() => {
    const fetchName = async () => {
      if (!userId) {
        setLoading(false);
        return;
      }

      try {
        const userName = await getUser(userId);
        if (userName) {
          setName(userName);
        }
      } catch (error) {
        console.error("Error fetching user:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchName();
  }, [userId]);

  return (
    <>
      {!isSubRoute && !loading && (
        <motion.div
          className="home-container"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="main-title">
            <div className="line" />
            <span>BA BREW</span>
            <div className="line" />
          </motion.div>

          <motion.span 
						variants={itemVariants} 
						className="title"
						onClick={isAdmin ? () => navigate("Admin") : () => console.log("notadmin")}
					>
            Hi, {name}!
          </motion.span>

          <motion.div variants={itemVariants} className="carousel">
            <Carousel />
          </motion.div>
        </motion.div>
      )}

      <Outlet />
    </>
  );
};

export default Home;