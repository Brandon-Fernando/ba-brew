import { useState } from "react"
import { addOrderItem, deleteOrderItem } from "../firebase/orders";
// import axios from "axios";


export default function useAddOrder(drink, selectedOptions, setModalOpen){
  const [isSaving, setIsSaving] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const userId = localStorage.getItem("userId");
	const type = drink.type;

	const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

	const handleAddOrder = async () => {
		const filteredOptions = Object.fromEntries(
			Object.entries(selectedOptions).filter(([key]) => key in (drink.options || {}))
		);

		setIsSaving(true);
		setIsLoading(true);

		try{
			await Promise.all([
				addOrderItem({userId, drink, filteredOptions, type}),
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
		handleAddOrder
	}

}