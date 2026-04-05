import useAdminOrders from "../../data/useAdminOrders";
import "./Admin.css"
import { updatePlacedOrderStatus } from "../../firebase/orders";

const Admin = () => {
	const { adminOrders } = useAdminOrders();

	const handleCompleteOrder = async (order) => {
    try {
      await updatePlacedOrderStatus({
        orderId: order.id,
        status: "completed",
        userId: order.userId
      });
    } catch (error) {
      console.error(error);
    }
  };

  return(
		<div className="admin-page">
			
			<div className="admin-title">
				<div className="title-line"/>
				<span>admin</span>
				<div className="title-line"/>
			</div>


			<div className="admin-orders">
				{adminOrders.map((order) => (
					<div key={order.id} className="admin-order">
						<span className="user-name-title">{order.userName}</span>

						{/* DRINKS  */}
						{order.drinks.map((drink) => (
							<div className="admin-drink">
								<div className="admin-drink-titles">
									<span className="admin-drink-title">{drink.drinkName}</span>
									<span className="admin-drink-subtitle">{drink.type}</span>
								</div>
								
								{/* OPTIONS  */}
								<div className="options-map">
								{Object.entries(drink.options)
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
						))}

						<div onClick={() => handleCompleteOrder(order)} className="order-complete">
							<span>Complete Order</span>
						</div>
					</div>
				))}
			</div>


		</div>
	)
}

export default Admin;