import { useState } from "react";
import LoadingSuccess from "../../../components/Loading/LoadingSuccess";
import BaseModal from "../../../components/Modal/BaseModal";
import useAddOrder from "../../../data/useAddOrder";
import Customize from "./Customize";

const initiaCustomizeFormState = {
	espresso: "2 shots",
	type: "iced", 
	coldFoam: "None", 
	milk: "oat"
};

const SpecialtyModal = ({setOpenModal, drink, icon}) => {
	const [selectedOptions, setSelectedOptions] = useState(initiaCustomizeFormState)

	const { 
		isSaving, 
		isLoading, 
		handleAddOrder
	} = useAddOrder(drink, selectedOptions, setOpenModal)



	return(
		<BaseModal 
			handleClick={() => setOpenModal(false)}
			title={drink.label}
			icon={icon}
			
		>
			{!isSaving && (
				<div className="specialty-modal-container">
					<span className="ingredients">{drink.ingredients}</span>

					<Customize drink={drink} selectedOptions={selectedOptions} setSelectedOptions={setSelectedOptions}/>

					<div className="modal-footer">
						<div onClick={() => handleAddOrder()} className="footer-button">
							<span>add to order</span>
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

export default SpecialtyModal;