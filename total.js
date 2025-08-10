import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js";
import { getAuth, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyCYYd22xrde2XXB7AcrBYKqwSyt06e5GUk",
    authDomain: "aissamx-30995.firebaseapp.com",
    databaseURL: "https://aissamx-30995-default-rtdb.firebaseio.com",
    projectId: "aissamx-30995",
    storageBucket: "aissamx-30995.appspot.com",
    messagingSenderId: "330149202494",
    appId: "1:330149202494:web:e37437dc611971a819df6f"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        signOut(auth).then(() => {
            window.location.href = "login.html";
        }).catch(err => alert("خطأ: " + err.message));
    });
}

onAuthStateChanged(auth, (user) => {
    if (!user) {
        window.location.href = "login.html";
    } else {
        const emailElement = document.getElementById("userEmail");
        if (emailElement) emailElement.textContent = user.email;
    }
});