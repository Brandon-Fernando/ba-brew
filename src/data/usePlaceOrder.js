import { useState, useEffect } from "react"
import { placeOrder } from "../firebase/orders";
import { getUser } from "../firebase/users";


export default function usePlaceOrder(orders){
  const [isSaving, setIsSaving] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const userId = localStorage.getItem("userId");
	const [name, setName] = useState("");
	const [orderNumber, setOrderNumber] = useState(null);
	const [openModal, setOpenModal] = useState(false);

	const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

	useEffect(() => {
    const fetchName = async () => {
      if (!userId) {
        return;
      }

      try {
        const userName = await getUser(userId);
        if (userName) {
          setName(userName);
        }
      } catch (error) {
        console.error("Error fetching user:", error);
      }
    };

    fetchName();
  }, [userId]);

	const handlePlaceOrder = async () => {
		setIsSaving(true);
		setIsLoading(true);

		try{
			const [result] = await Promise.all([
        placeOrder({ userId, name, orders }),
        wait(1000),
      ]);

			setOrderNumber(result.orderNumber);

			setIsLoading(false);

			setTimeout(() => {
				setOpenModal(true);
			}, 800)

			setTimeout(() => {
				setIsSaving(false)
			}, 1000)
		} catch(error) {
			console.error(error)
		}
	}

	return {
		isSaving, 
		isLoading, 
		orderNumber,
		openModal,
		setOpenModal,
		handlePlaceOrder
	}

}