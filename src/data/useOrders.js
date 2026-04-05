import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
} from "firebase/firestore";
import { db } from "../../utils/firebase";

export default function useOrders() {
  const [orders, setOrders] = useState([]);
	const [placedOrders, setPlacedOrders] = useState([]);

  const userId = localStorage.getItem("userId");

	useEffect(() => {
		if(!userId) return;

		const ordersRef = collection(
			db, 
			"users", 
			userId, 
			"orders"
		);

		const unsubscribeOrders = onSnapshot(ordersRef, (snapshot) => {
			setOrders(
				snapshot.docs.map(doc => ({
					id: doc.id, 
					...doc.data()
				}))
			)
		});

		const placedOrdersRef = collection(
			db, 
			"users", 
			userId, 
			"placedOrders"
		)

		const unsubscribePlacedOrders = onSnapshot(placedOrdersRef, (snapshot) => {
			setPlacedOrders(
				snapshot.docs.map(doc => ({
					id: doc.id, 
					...doc.data()
				}))
			)
		})

		return () => {
			unsubscribeOrders();
			unsubscribePlacedOrders();
		}
	}, [userId])

	return{
		orders, 
		placedOrders
	}

}