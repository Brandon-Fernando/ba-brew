

const OrderCard = ({order, setEditModal, setSelectedOrder}) => {
	const options = order.options;

  return(
		<div className="order-card-container">
			{/* TITLE  */}
			<div className="order-title-edit">
				<div className="order-title-subtitle">
					<span>{order.drinkName}</span>

					<span className="order-subtitle">{order.type}</span>
				</div>
				

				<i onClick={() => {
					setEditModal(true), 
					setSelectedOrder(order)
					}}
					className="fa-solid fa-ellipsis-vertical edit"></i>
				
			</div>

			{/* OPTIONS  */}
			<div className="options-map">
			{Object.entries(options)
				.filter(([_, value]) => value !== null && value !== undefined)
				.map(([key, value]) => (
					<div key={key} className="options">
						<span>
							{key === "coldFoam"
								? value === "None"
									? "No Coldfoam"
									: `${value} Coldfoam`
								: value}
						</span>
					</div>
			))}
			</div>
		</div>
	)
}

export default OrderCard;