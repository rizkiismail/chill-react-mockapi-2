import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

import { db } from "./firebase";

const COLLECTION = "movies";

export const getMovies = async () => {
  const snapshot = await getDocs(collection(db, COLLECTION));

  return snapshot.docs.map((item) => ({
    firestoreId: item.id,
    ...item.data(),
  }));
};

export const addMovie = async (movie) => {
  return await addDoc(collection(db, COLLECTION), movie);
};

export const updateMovie = async (id, movie) => {
  return await updateDoc(doc(db, COLLECTION, id), movie);
};

export const deleteMovie = async (id) => {
  return await deleteDoc(doc(db, COLLECTION, id));
};
