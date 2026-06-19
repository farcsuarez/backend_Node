import { db } from '../data/data.js';
import { collection, getDocs, getDoc, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';

const productsCollection = collection(db, 'products');

//get product by id
export const getProductById = async (id) => {
  const docRef = doc(productsCollection, id);
  const docSnap = await getDoc(docRef);
  if (!docSnap.exists()) return null;
    return docSnap.data();
};

//get all products
export const getAllProducts = async () => {
  const querySnapshot = await getDocs(productsCollection);
  const products = [];
  querySnapshot.forEach((doc) => {
    products.push(doc.data());
  });
  return products;
};

//create new product
export const createProduct = async (product) => {
  const docRef = await addDoc(productsCollection, product);
  return docRef.id;
};

//update product
export const updateProduct = async (id, product) => {
  const docRef = doc(productsCollection, id);
  await updateDoc(docRef, product);
  return id;
};

//delete product
export const deleteProduct = async (id) => {
  const docRef = doc(productsCollection, id);
  await deleteDoc(docRef);
  return id;
};