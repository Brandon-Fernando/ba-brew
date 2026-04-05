import "./Orders.css"
import { AnimatePresence, motion } from "framer-motion";
import { containerVariants, itemVariants } from "../../animations/motionVariants";
import useOrders from "../../data/useOrders";
import OrderCard from "./components/OrderCard";
import EditOrderModal from "./components/EditOrderModal";
import { useState } from "react";
import EditOrder from "./components/EditOrder";
import ToggleOptions from "../../components/ToggleOptions/ToggleOptions";
import Cart from "./components/Cart";
import PlacedOrders from "./components/PlacedOrders";

const OPTIONS = ["cart", "placed orders"];

const Orders = () => {
	const { orders } = useOrders();
	const [editModal, setEditModal] = useState(false)
	const [selectedOrder, setSelectedOrder] = useState([]);
	const [editOrder, setEditOrder] = useState(false);
	const [option, setOption] = useState("cart")

	return(
		<motion.div 
			className="order-container"
			variants={containerVariants}
			initial="hidden"
			animate="visible"
		>
			{/* TITLE  */}
			<motion.div variants={itemVariants} className="order-title">
				<div className="title-line"/>

				<span>orders</span>

				<div className="title-line"/>
			</motion.div>


			{/* TOGGLE OPTIONS  */}
			<motion.div variants={itemVariants} className="toggle-orders">
				<ToggleOptions 
					option={option}
					options={OPTIONS}
					setOption={setOption}
				/>
			</motion.div>

			<AnimatePresence mode="wait">
				{editModal && (
					<EditOrderModal setEditOrder={setEditOrder} selectedOrder={selectedOrder} setModal={setEditModal}/>
				)}

				{editOrder && (
					<EditOrder selectedOrder={selectedOrder} setEditOrder={setEditOrder}/>
				)}
			</AnimatePresence>
			
			{option === "cart" && (
				<div className="cart-order">
					<Cart orders={orders} setSelectedOrder={setSelectedOrder} setEditModal={setEditModal}/>
				</div>
			)}

			{option === "placed orders" && (
				<div className="cart-order">
					<PlacedOrders />
				</div>
			)}
		</motion.div>
	)
}

export default Orders;