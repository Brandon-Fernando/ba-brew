import { useEffect, useState } from "react";
import { collection, onSnapshot, orderBy, query, where } from "firebase/firestore";
import { db } from "../../utils/firebase";

export default function useAdminOrders() {
    const [adminOrders, setAdminOrders] = useState([]);
  
    useEffect(() => {
      const ordersRef = collection(db, "placedOrders");
      const q = query(
        ordersRef,
        where("status", "==", "inProgress")
      );
  
      const unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          const mappedOrders = snapshot.docs
            .map((docItem) => ({
              id: docItem.id,
              ...docItem.data()
            }))
            .sort((a, b) => {
              const aTime = a.orderedAt?.seconds ?? 0;
              const bTime = b.orderedAt?.seconds ?? 0;
              return aTime - bTime;
            });
  
          setAdminOrders(mappedOrders);
        },
        (error) => {
          console.error("Error fetching admin orders:", error);
        }
      );
  
      return () => unsubscribe();
    }, []);
  
    return {
      adminOrders
    }
}