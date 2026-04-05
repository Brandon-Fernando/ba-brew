import BaseModal from "../../../components/Modal/BaseModal";
import Customize from "../../Menu/Specialty/Customize";
import { ALL_DRINKS } from "../../../data/menuData";
import { useState } from "react";
import useUpdateOrder from "../../../data/useUpdateOrder";
import LoadingSuccess from "../../../components/Loading/LoadingSuccess";

const EditOrder = ({setEditOrder, selectedOrder}) => {

	const fullDrink = ALL_DRINKS.find(
    (drink) => drink.label === selectedOrder.drinkName
  );

	const [selectedOptions, setSelectedOptions] = useState(selectedOrder.options || {});
	// console.log("NUM", selectedOrder.id)

	const {
		isSaving, 
		isLoading, 
		handleUpdateOrder
	} = useUpdateOrder(selectedOrder.id, selectedOptions, setEditOrder)

	return(
		<BaseModal 
			handleClick={() => setEditOrder(false)}
			title={selectedOrder.drinkName}
			icon={"Edit.png"}
		>
			{!isSaving && (
				<div className="specialty-modal-container">
					<span className="ingredients">{fullDrink.ingredients}</span>

					<Customize drink={fullDrink} selectedOptions={selectedOptions} setSelectedOptions={setSelectedOptions}/>

					<div className="modal-footer">
						<div onClick={() => handleUpdateOrder()} className="footer-button">
							<span>Update Order</span>
						</div>
					</div>
				</div>
			)}

			{isSaving && (
				<div className="modal-load">
					<LoadingSuccess isLoading={isLoading}/>
				</div>
			)}
			
		</BaseModal>
	)
}

export default EditOrder;