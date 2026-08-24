import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot,
  getDocs,
  writeBatch
} from "firebase/firestore";
import firebaseConfigJson from "../../firebase-applet-config.json";
import { PortfolioItem } from "../types";
import { INITIAL_PORTFOLIO_ITEMS } from "../data";

// Initialize Firebase app
const firebaseConfig = {
  apiKey: firebaseConfigJson.apiKey,
  authDomain: firebaseConfigJson.authDomain,
  projectId: firebaseConfigJson.projectId,
  storageBucket: firebaseConfigJson.storageBucket,
  messagingSenderId: firebaseConfigJson.messagingSenderId,
  appId: firebaseConfigJson.appId,
};

const app = initializeApp(firebaseConfig);

// Initialize Firestore with custom database ID specified in config
const databaseId = firebaseConfigJson.firestoreDatabaseId || "(default)";
export const db = getFirestore(app, databaseId);

const ITEMS_COLLECTION = "items";

/**
 * Real-time listener for portfolio items.
 * If Firestore collection is empty, automatically seeds initial data.
 */
export function subscribeToPortfolioItems(
  onData: (items: PortfolioItem[]) => void,
  onError?: (err: Error) => void
) {
  const itemsRef = collection(db, ITEMS_COLLECTION);

  return onSnapshot(
    itemsRef,
    async (snapshot) => {
      if (snapshot.empty) {
        console.log("Firestore items collection is empty. Seeding initial portfolio items...");
        await seedInitialItems();
        return;
      }

      const items: PortfolioItem[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data() as PortfolioItem;
        items.push({
          ...data,
          id: docSnap.id || data.id,
        });
      });

      // Sort: user created/custom items (non-numeric id or newly added) first, then numeric IDs
      items.sort((a, b) => {
        const aIsNumeric = !isNaN(Number(a.id));
        const bIsNumeric = !isNaN(Number(b.id));
        if (aIsNumeric && !bIsNumeric) return 1;
        if (!aIsNumeric && bIsNumeric) return -1;
        return (Number(b.year) || 0) - (Number(a.year) || 0);
      });

      onData(items);
    },
    (error) => {
      console.error("Firestore subscription error:", error);
      if (onError) onError(error);
    }
  );
}

/**
 * Seed initial portfolio items to Firestore if collection is empty
 */
export async function seedInitialItems() {
  try {
    const batch = writeBatch(db);
    INITIAL_PORTFOLIO_ITEMS.forEach((item) => {
      const itemRef = doc(db, ITEMS_COLLECTION, item.id);
      batch.set(itemRef, item);
    });
    await batch.commit();
    console.log("Successfully seeded initial portfolio items to Firestore.");
  } catch (err) {
    console.error("Failed to seed initial items:", err);
  }
}

/**
 * Save or update a single item in Firestore
 */
export async function savePortfolioItemToFirestore(item: PortfolioItem) {
  try {
    const itemRef = doc(db, ITEMS_COLLECTION, item.id);
    await setDoc(itemRef, item, { merge: true });
  } catch (err) {
    console.error(`Failed to save item ${item.id} to Firestore:`, err);
    throw err;
  }
}

/**
 * Delete an item from Firestore
 */
export async function deletePortfolioItemFromFirestore(id: string) {
  try {
    const itemRef = doc(db, ITEMS_COLLECTION, id);
    await deleteDoc(itemRef);
  } catch (err) {
    console.error(`Failed to delete item ${id} from Firestore:`, err);
    throw err;
  }
}

/**
 * Reset Firestore collection to default portfolio items
 */
export async function resetPortfolioItemsInFirestore() {
  try {
    const snapshot = await getDocs(collection(db, ITEMS_COLLECTION));
    const batch = writeBatch(db);
    snapshot.forEach((docSnap) => {
      batch.delete(docSnap.ref);
    });
    INITIAL_PORTFOLIO_ITEMS.forEach((item) => {
      const itemRef = doc(db, ITEMS_COLLECTION, item.id);
      batch.set(itemRef, item);
    });
    await batch.commit();
  } catch (err) {
    console.error("Failed to reset items in Firestore:", err);
    throw err;
  }
}

/**
 * Bulk sync items to Firestore (used after batch updates/optimization)
 */
export async function bulkSyncItemsToFirestore(items: PortfolioItem[]) {
  try {
    const batch = writeBatch(db);
    items.forEach((item) => {
      const itemRef = doc(db, ITEMS_COLLECTION, item.id);
      batch.set(itemRef, item, { merge: true });
    });
    await batch.commit();
  } catch (err) {
    console.error("Failed to bulk sync items to Firestore:", err);
    throw err;
  }
}
