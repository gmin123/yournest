// src/firebase.js

// ✅ Firebase SDK에서 필요한 기능들 임포트
import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage ,ref, getDownloadURL} from "firebase/storage";

// ✅ Firebase 설정 (프로젝트 콘솔에서 복사한 값)
const firebaseConfig = {
   apiKey: "AIzaSyC-0EjTX2fnIMnmapiqzCmp7eOCJsPpebs",
  authDomain: "yournest.firebaseapp.com",
  projectId: "yournest",
  storageBucket: "yournest.firebasestorage.app",
  messagingSenderId: "245428541395",
  appId: "1:245428541395:web:affa612b9ae88889a54126",
  measurementId: "G-RQPJBVPN2X"
};

// ✅ Firebase 앱 초기화
const app = initializeApp(firebaseConfig);

// ✅ Firestore, Auth, Storage 초기화
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

// ✅ Analytics (브라우저 환경에서만 작동)
if (typeof window !== "undefined") {
  isSupported().then((yes) => {
    if (yes) getAnalytics(app);
  });
}
