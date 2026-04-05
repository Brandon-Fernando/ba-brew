import BaseModal from "../../../components/Modal/BaseModal";
import useOrderQueue from "../../../data/useOrderQueue";
import OrderPlacedInfo from "./OrderPlacedInfo";
import Queue from "./Queue";


const TrackModal = ({setModalOpen, order}) => {
	const userId = localStorage.getItem("userId");

	const {peopleAheadCount, currentOrder, peopleAhead} = useOrderQueue(userId)
	


  return(
		<BaseModal
			handleClick={() => setModalOpen(false)}
			icon={"/Edit.png"}
			title={`order no. ${order.orderNumber}`}
		>
			<div className="track-modal-container">
				{order.status === "completed" ? (
					<div className="next-order">
						<span>your order is complete!</span>
					</div>
				) : (
					<>
					{peopleAheadCount === 0 ? (
						<div className="next-order">
							<span>your order is up next!</span>
						</div>
					) : (
						<Queue count={peopleAheadCount} peopleAhead={peopleAhead} currentOrder={currentOrder}/>
					)}
					</>
				)}
				

				<OrderPlacedInfo drinks={order.drinks}/>
			</div>
		</BaseModal>
	)
}

export default TrackModal;