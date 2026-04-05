import { useState } from "react"
import { updateOrderItem } from "../firebase/orders";


export default function useUpdateOrder(orderId, selectedOptions, setModalOpen){
  const [isSaving, setIsSaving] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const userId = localStorage.getItem("userId");

	const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

	const handleUpdateOrder = async () => {
		setIsSaving(true);
		setIsLoading(true);

		try{
			await Promise.all([
				updateOrderItem({userId, orderId, selectedOptions }),
				wait(1000)
			]);

			setIsLoading(false);

			setTimeout(() => {
				setModalOpen(false)
			}, 800);
		} catch (error) {
			console.error(error);
		}
	}

	return {
		isSaving, 
		isLoading, 
		handleUpdateOrder
	}

}