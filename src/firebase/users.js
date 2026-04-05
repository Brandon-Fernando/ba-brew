import { getDoc, doc, setDoc} from "firebase/firestore"
import { db } from "../../utils/firebase";

export const saveUser = async (userId, name) => {
  await setDoc(doc(db, "users", userId), {
    name,
  });
};

export const getUser = async (userId) => {
	const docRef = doc(db, "users", userId);

	const docSnap = await getDoc(docRef);

	if(docSnap.exists()){
		return docSnap.data().name;
	}

	return null;
}