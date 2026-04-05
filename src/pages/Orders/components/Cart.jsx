import { AnimatePresence, motion } from "framer-motion";
import { containerVariants, itemVariants } from "../../../animations/motionVariants";
import OrderCard from "./OrderCard";
import usePlaceOrder from "../../../data/usePlaceOrder";
import LoadingSuccess from "../../../components/Loading/LoadingSuccess";
import EditModal from "../../../components/Modal/EditModal";

const Cart = ({ orders, setSelectedOrder, setEditModal}) => {

	const { isSaving, isLoading, handlePlaceOrder, openModal, setOpenModal, orderNumber} = usePlaceOrder(orders);
  
	return(
		<motion.div variants={containerVariants} initial="hidden" animate="visible">
			{orders.length === 0 && !isSaving && (
				<div className="empty-state">
					<motion.img variants={itemVariants} src="/Empty/EmptyOrder.png" alt="Empty" />

					<motion.span variants={itemVariants} className="empty-title">empty cart</motion.span>
					<motion.span variants={itemVariants} className="empty-subtitle">Your drinks will show up here once you add to cart.</motion.span>
				</div>
			)}

			{orders.length > 0 && !isSaving && (
				<div className="order-list-container">
					{orders.map((order) => (
						<motion.div variants={itemVariants} className="ord-card" key={order.id}>
							<OrderCard key={order.id} setSelectedOrder={setSelectedOrder} order={order} setEditModal={setEditModal}/>
						</motion.div>
					))}

					<div className="place-order-container">
						<motion.div 
							variants={itemVariants} 
							className="place-order"
							onClick={() => handlePlaceOrder(orders)}
						>
							<span>Place Order</span>
						</motion.div>
					</div>
				</div>
			)}
			
			
			{isSaving && (
				<div className="modal-load cart-load">
					<LoadingSuccess isLoading={isLoading} dark/>
				</div>
			)}

			<AnimatePresence>
				{openModal && (
					<EditModal handleClick={() => setOpenModal(false)}>
						<motion.div variants={containerVariants} initial="hidden" animate="visible" className="order-number-modal">
							<motion.span variants={itemVariants} className="order-no">order no. {orderNumber}</motion.span>

							<motion.img variants={itemVariants} src="/Logo/Logo.png" alt="Logo" />

							<motion.span variants={itemVariants} className="thanks">Thanks for ordering!</motion.span>
						</motion.div>
					</EditModal>
				)}
			</AnimatePresence>
		</motion.div>
	)
}

export default Cart;