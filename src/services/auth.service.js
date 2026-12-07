import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import jwt from "jsonwebtoken";
import { auth, db } from "../config/firebase.js";

const createAuthError = (message, status) => {
  const error = new Error(message);
  error.status = status;
  return error;
};

export const login = async (email, password) => {
  if (
    typeof email !== "string" ||
    email.trim() === "" ||
    typeof password !== "string" ||
    password.trim() === ""
  ) {
    throw createAuthError("Email y contraseña son obligatorios", 400);
  }

  const cleanEmail = email.trim().toLowerCase();

  let credential;
  try {
    credential = await signInWithEmailAndPassword(auth, cleanEmail, password);
  } catch (err) {
    throw createAuthError("Credenciales inválidas", 401);
  }

  const uid = credential.user.uid;
  const userSnap = await getDoc(doc(db, "usuarios", uid));
  const rol = userSnap.exists() && userSnap.data()?.rol ? userSnap.data().rol : "user";

  const token = jwt.sign(
    { uid, email: credential.user.email, rol },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  return {
    token,
    user: {
      uid,
      email: credential.user.email,
      rol,
    },
  };
};