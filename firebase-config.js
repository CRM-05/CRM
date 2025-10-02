// Configuração do Firebase usando compat
const firebaseConfig = {
    apiKey: "AIzaSyD2wrG5phpsi87IaJQCaWy9a6nT3Mc7Rpk",
    authDomain: "crm111.firebaseapp.com",
    projectId: "crm111",
    storageBucket: "crm111.firebasestorage.app",
    messagingSenderId: "821317744429",
    appId: "1:821317744429:web:4d12c221ffbccd2b5185a4"
};

// Inicializar Firebase
firebase.initializeApp(firebaseConfig);

// Inicializar Firestore
const db = firebase.firestore();

// Tornar disponível globalmente
window.db = db;
window.firebase = firebase;

console.log('Firebase configurado com sucesso!');
