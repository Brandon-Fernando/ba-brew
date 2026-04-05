import { useState } from "react";
import EditModal from "../../../components/Modal/EditModal"
// import useAddOrder from "../../../data/useAddOrder";
import useDeleteOrder from "../../../data/useDeleteOrder";
import LoadingSuccess from "../../../components/Loading/LoadingSuccess";

const EditOrderModal = ({setModal, selectedOrder, setEditOrder}) => {
	const [isDelete, setIsDelete] = useState(false);
	const { 
		isLoading, 
		isSaving, 
		handleDeleteOrder
	} = useDeleteOrder(setModal);

	if(isSaving){
		return(
			<EditModal handleClick={() => setModal(false)}>
				<div className="modal-load">
					<LoadingSuccess isLoading={isLoading} dark/>
				</div>
			</EditModal>
			
		)
	}

	if(isDelete){
		return(
			<EditModal handleClick={() => setModal(false)}>
				<div className="edit-modal-container">
					<i className="fa-solid fa-triangle-exclamation exc"></i>

					<div className="edit-modal-title-subtitle">
						<span className="edit-modal-title">delete drink</span>
						<span className="edit-modal-subtitle">Are you sure you want to delete this drink?</span>
					</div>

					<div className="edit-modal-buttons">
						<div onClick={() => setIsDelete(false)} className="edit-button">
							<span>Cancel</span>
						</div>

						<div onClick={() => handleDeleteOrder(selectedOrder.id)} className="delete-button">
							<span>Delete</span>
						</div>
					</div>
				</div>
			</EditModal>
		)
	}

	return(
		<EditModal handleClick={() => setModal(false)}>
			<div className="edit-modal-container">
				<div className="edit-modal-title-subtitle">
					<span className="edit-modal-title">make changes</span>

					<span className="edit-modal-subtitle">Would you like to edit or delete this meal?</span>
				</div>
				

				<div className="edit-modal-buttons">
					<div onClick={() => {
							setEditOrder(true), 
							setModal(false)
						}} className="edit-button">
						<span>Edit</span>
					</div>

					<div onClick={() => setIsDelete(true)} className="delete-button">
						<span>Delete</span>
					</div>
				</div>
			</div>
		</EditModal>
	)
}

export default EditOrderModal;