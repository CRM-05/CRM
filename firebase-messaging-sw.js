// Firebase Messaging Service Worker
// Este arquivo deve estar na raiz do projeto para funcionar corretamente

importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-messaging-compat.js');

// Configuração do Firebase (deve ser a mesma do firebase-config.js)
// Este arquivo é opcional - apenas para notificações push avançadas
const firebaseConfig = {
    // Substitua pela sua configuração do Firebase se quiser usar FCM
    apiKey: "your-api-key",
    authDomain: "your-project.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-project.appspot.com",
    messagingSenderId: "123456789",
    appId: "your-app-id"
};

// Inicializar Firebase
firebase.initializeApp(firebaseConfig);

// Inicializar Firebase Messaging
const messaging = firebase.messaging();

// Manipular mensagens em background (quando a aplicação não está aberta)
messaging.onBackgroundMessage((payload) => {
    console.log('Mensagem recebida em background:', payload);
    
    const notificationTitle = payload.notification.title || 'Agendamento CRM';
    const notificationOptions = {
        body: payload.notification.body || 'Você tem um agendamento próximo',
        icon: '/favicon.ico',
        badge: '/favicon.ico',
        tag: payload.data?.appointmentId || 'appointment-notification',
        requireInteraction: true,
        actions: [
            {
                action: 'view',
                title: 'Ver Agendamento'
            },
            {
                action: 'dismiss',
                title: 'Dispensar'
            }
        ],
        data: payload.data
    };

    return self.registration.showNotification(notificationTitle, notificationOptions);
});

// Manipular cliques na notificação
self.addEventListener('notificationclick', (event) => {
    console.log('Clique na notificação:', event);
    
    event.notification.close();
    
    if (event.action === 'view') {
        // Abrir a aplicação e focar no agendamento
        event.waitUntil(
            clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
                // Se já há uma janela aberta, focar nela
                for (const client of clientList) {
                    if (client.url.includes(self.location.origin) && 'focus' in client) {
                        return client.focus();
                    }
                }
                // Caso contrário, abrir nova janela
                if (clients.openWindow) {
                    return clients.openWindow('/');
                }
            })
        );
    }
});
