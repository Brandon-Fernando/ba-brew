import {
  addDoc,
  collection,
  serverTimestamp,
  deleteDoc,
  doc,
  updateDoc,
  getDocs,
  runTransaction,
  setDoc
} from "firebase/firestore";
import { db } from "../../utils/firebase";

export const addOrderItem = async ({ userId, drink, filteredOptions, type }) => {
  try {
    const docRef = await addDoc(collection(db, "users", userId, "orders"), {
      userId,
      drinkName: drink.label,
			ingredients: drink.ingredients,
      options: filteredOptions,
      createdAt: serverTimestamp(),
			type: type
    });

    return docRef.id;
  } catch (error) {
    console.error("Error adding order item:", error);
    throw error;
  }
};


export const deleteOrderItem = async (userId, orderId) => {
  try {
    await deleteDoc(doc(db, "users", userId, "orders", orderId));
  } catch (error) {
    console.error("Error deleting order item:", error);
    throw error;
  }
};

export const updateOrderItem = async ({userId, orderId, selectedOptions}) => {
	try{
		await updateDoc(doc(db, "users", userId, "orders", orderId), {
			options: selectedOptions
		});
	} catch (error) {
		console.error("Error updating order item: ", error)
	}
}
export const placeOrder = async ({ userId, name, orders }) => {
  try {
    const counterRef = doc(db, "metadata", "orderCounter");

    const orderNumber = await runTransaction(db, async (transaction) => {
      const counterSnap = await transaction.get(counterRef);

      if (!counterSnap.exists()) {
        transaction.set(counterRef, { currentNumber: 1 });
        return 1;
      }

      const currentNumber = counterSnap.data().currentNumber || 0;
      const nextNumber = currentNumber + 1;

      transaction.update(counterRef, {
        currentNumber: nextNumber
      });

      return nextNumber;
    });

    const orderData = {
      userId,
      userName: name,
      drinks: orders,
      status: "inProgress",
      orderNumber,
      orderedAt: serverTimestamp()
    };

    // global queue
    const globalOrderRef = await addDoc(collection(db, "placedOrders"), orderData);

    // optional: save under user history too
    await setDoc(doc(db, "users", userId, "placedOrders", globalOrderRef.id), {
      ...orderData,
      id: globalOrderRef.id
    });

    // clear cart
    const ordersRef = collection(db, "users", userId, "orders");
    const snapshot = await getDocs(ordersRef);

    const deletePromises = snapshot.docs.map((docItem) =>
      deleteDoc(doc(db, "users", userId, "orders", docItem.id))
    );

    await Promise.all(deletePromises);

    return {
      id: globalOrderRef.id,
      orderNumber
    };
  } catch (error) {
    console.error("Error placing order", error);
    throw error;
  }
};


export const updatePlacedOrderStatus = async ({ orderId, status, userId }) => {
  try {
    await updateDoc(doc(db, "placedOrders", orderId), {
      status
    });

    if (userId) {
      await updateDoc(doc(db, "users", userId, "placedOrders", orderId), {
        status
      });
    }
  } catch (error) {
    console.error("Error updating placed order status:", error);
    throw error;
  }
};