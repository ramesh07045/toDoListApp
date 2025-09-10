import auth from "@react-native-firebase/auth";

// Sign Up
export const signUp = (email: string, password: string) => {
    return auth().createUserWithEmailAndPassword(email, password);
};

// Sign In
export const signIn = (email: string, password: string) => {
    return auth().signInWithEmailAndPassword(email, password);
};

// Sign Out
export const logout = () => {
    return auth().signOut();
};

// Auth State Listener
export const onAuthStateChangedListener = (callback: (user: any) => void) => {
    return auth().onAuthStateChanged(callback);
};
