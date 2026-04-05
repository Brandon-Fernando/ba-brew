import { useState } from "react"
import { deleteOrderItem } from "../firebase/orders";
// import axios from "axios";


export default function useDeleteOrder(setModalOpen){
  const [isSaving, setIsSaving] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const userId = localStorage.getItem("userId");

	const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

	const handleDeleteOrder = async (orderId) => {
		setIsSaving(true);
		setIsLoading(true);

		try{
			await Promise.all([
				deleteOrderItem(userId, orderId), 
				wait(1000)
			]);

			setIsLoading(false)

			setTimeout(() => {
				setModalOpen(false)
			}, 800);
		} catch (error) {
			console.error(error)
		}
	}

	return {
		isSaving, 
		isLoading, 
		handleDeleteOrder
	}

}