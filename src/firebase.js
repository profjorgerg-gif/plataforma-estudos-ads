import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { firebaseConfig } from "./firebaseConfig";

// Sem a configuração preenchida, a plataforma funciona em "modo local" (progresso só neste navegador).
export const firebaseConfigurado = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

export const app = firebaseConfigurado ? initializeApp(firebaseConfig) : null;
export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;
auth && auth.useDeviceLanguage();
export const provedorGoogle = new GoogleAuthProvider();
