import { initializeApp } from "@react-native-firebase/app";

const firebaseConfig = {
    apiKey: "AIzaSyBnsBu5iDgnjdy5WJIPtdSzJgdmGD3NymM",
    authDomain: "todolist-0704.firebaseapp.com",
    projectId: "todolist-0704",
    storageBucket: "todolist-0704.firebasestorage.app",
    messagingSenderId: "924020025074",
    appId: "1:924020025074:web:2291e7a1ecce70d2ead26b",
    measurementId: "G-3ZBV887B27"
};

export const app = initializeApp(firebaseConfig)