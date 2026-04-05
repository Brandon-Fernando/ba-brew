import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { containerVariants, itemVariants } from "../../../animations/motionVariants";
import useOrders from "../../../data/useOrders";
import TrackModal from "./TrackModal";

const PlacedOrders = () => {
	const { placedOrders } = useOrders();
	const [modalOpen, setModalOpen] = useState(false)
	const [selectedOrder, setSelectedOrder] = useState([]);

  return(
		<motion.div variants={containerVariants} initial="hidden" animate="visible">
			{placedOrders.length === 0 && (
				<div className="empty-state">
					<motion.img variants={itemVariants} src="/Empty/EmptyOrder.png" alt="Empty" />

					<motion.span variants={itemVariants} className="empty-title">no orders</motion.span>
					<motion.span variants={itemVariants} className="empty-subtitle">Your drinks will show up here once you place an order.</motion.span>
				</div>
			)}

			{placedOrders.length > 0 && (
				<div className="order-list-container">
					{placedOrders.map((order) => (
						<div className="order-card" key={order.id}>
							<span>Order no. {order.orderNumber}</span>

							<div onClick={() => {
									setModalOpen(true);
									setSelectedOrder(order);
								}} 
								className="track-order"
							>
								<span>track order</span>
							</div>
						</div>
					))}
				</div>
			)}

			<AnimatePresence mode="wait">
				{modalOpen && (
					<TrackModal setModalOpen={setModalOpen} order={selectedOrder}/>
				)}
			</AnimatePresence>
		</motion.div>
	)
}

export default PlacedOrders;