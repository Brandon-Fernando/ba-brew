import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  orderBy,
  query
} from "firebase/firestore";
import { db } from "../../utils/firebase";

export default function useOrderQueue(userId) {
  const [queue, setQueue] = useState([]);
  const [currentOrder, setCurrentOrder] = useState(null);
  const [peopleAhead, setPeopleAhead] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;

    const q = query(
      collection(db, "placedOrders"),
      orderBy("orderNumber", "asc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const orders = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));

      // only active queue orders
      const activeOrders = orders.filter(
        (order) => order.status === "inProgress"
      );

      setQueue(activeOrders);

      // current user's first active order
      const userOrder = activeOrders.find((order) => order.userId === userId);
      setCurrentOrder(userOrder || null);

      if (userOrder) {
        const ahead = activeOrders.filter(
          (order) => order.orderNumber < userOrder.orderNumber
        );
        setPeopleAhead(ahead);
      } else {
        setPeopleAhead([]);
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, [userId]);

  return {
    queue,
    currentOrder,
    peopleAhead,
    peopleAheadCount: peopleAhead.length,
    loading
  };
}