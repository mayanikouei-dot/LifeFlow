import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../firebase";

export function listenToTasks(userId, callback) {
  const tasksRef = collection(db, "users", userId, "tasks");
  const q = query(tasksRef, orderBy("createdAt", "desc"));

  return onSnapshot(q, (snapshot) => {
    const tasks = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    callback(tasks);
  });
}

export function addTask(userId, text) {
  const tasksRef = collection(db, "users", userId, "tasks");

  return addDoc(tasksRef, {
    text,
    done: false,
    createdAt: serverTimestamp(),
  });
}

export function toggleTask(userId, taskId, done) {
  const taskRef = doc(db, "users", userId, "tasks", taskId);

  return updateDoc(taskRef, {
    done: !done,
  });
}

export function deleteTask(userId, taskId) {
  const taskRef = doc(db, "users", userId, "tasks", taskId);

  return deleteDoc(taskRef);
}