// Sistema de Notificações FCM
class NotificationManager {
    constructor() {
        this.messaging = null;
        this.currentToken = null;
        this.isSupported = false;
        this.init();
    }

    async init() {
        try {
            // Verificar se o Firebase Messaging é suportado
            if (!firebase.messaging.isSupported()) {
                console.log('Firebase Messaging não é suportado neste navegador');
                return;
            }

            this.messaging = firebase.messaging();
            this.isSupported = true;

            // Configurar manipulador de mensagens em foreground
            this.messaging.onMessage((payload) => {
                console.log('Mensagem recebida em foreground:', payload);
                this.showForegroundNotification(payload);
            });

            // Solicitar permissão e obter token
            await this.requestPermissionAndGetToken();

        } catch (error) {
            console.error('Erro ao inicializar NotificationManager:', error);
        }
    }

    async requestPermissionAndGetToken() {
        try {
            // Solicitar permissão para notificações
            const permission = await Notification.requestPermission();
            
            if (permission === 'granted') {
                console.log('Permissão para notificações concedida');
                
                // Obter token de registro
                const token = await this.messaging.getToken({
                    vapidKey: 'your-vapid-key' // Substitua pela sua VAPID key
                });
                
                if (token) {
                    console.log('Token FCM obtido:', token);
                    this.currentToken = token;
                    await this.saveTokenToDatabase(token);
                } else {
                    console.log('Não foi possível obter o token FCM');
                }
            } else {
                console.log('Permissão para notificações negada');
            }
        } catch (error) {
            console.error('Erro ao obter permissão/token:', error);
        }
    }

    async saveTokenToDatabase(token) {
        try {
            if (!window.db || !window.currentUser) return;

            // Salvar token no Firestore associado ao usuário atual
            await window.db.collection('fcmTokens').doc(window.currentUser.uid).set({
                token: token,
                userId: window.currentUser.uid,
                updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
                userAgent: navigator.userAgent
            }, { merge: true });

            console.log('Token FCM salvo no banco de dados');
        } catch (error) {
            console.error('Erro ao salvar token no banco:', error);
        }
    }

    showForegroundNotification(payload) {
        const title = payload.notification?.title || 'Agendamento CRM';
        const options = {
            body: payload.notification?.body || 'Você tem um agendamento próximo',
            icon: '/favicon.ico',
            badge: '/favicon.ico',
            tag: payload.data?.appointmentId || 'appointment-notification',
            requireInteraction: true,
            data: payload.data
        };

        // Mostrar notificação nativa do browser
        if ('Notification' in window && Notification.permission === 'granted') {
            const notification = new Notification(title, options);
            
            notification.onclick = () => {
                window.focus();
                notification.close();
                
                // Se há dados do agendamento, abrir o modal do lead
                if (payload.data?.leadId) {
                    this.openLeadModal(payload.data.leadId);
                }
            };

            // Auto-fechar após 10 segundos
            setTimeout(() => notification.close(), 10000);
        }

        // Também mostrar notificação in-app
        this.showInAppNotification(title, options.body);
    }

    showInAppNotification(title, body) {
        // Criar elemento de notificação in-app
        const notification = document.createElement('div');
        notification.className = 'in-app-notification';
        notification.innerHTML = `
            <div class="notification-content">
                <div class="notification-icon">
                    <i class="fas fa-bell"></i>
                </div>
                <div class="notification-text">
                    <div class="notification-title">${title}</div>
                    <div class="notification-body">${body}</div>
                </div>
                <button class="notification-close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;

        // Adicionar estilos se não existirem
        if (!document.getElementById('notification-styles')) {
            const styles = document.createElement('style');
            styles.id = 'notification-styles';
            styles.textContent = `
                .in-app-notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: white;
                    border: 1px solid #ddd;
                    border-radius: 8px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                    z-index: 10000;
                    max-width: 350px;
                    animation: slideInFromRight 0.3s ease-out;
                }
                
                .notification-content {
                    display: flex;
                    align-items: flex-start;
                    padding: 15px;
                    gap: 12px;
                }
                
                .notification-icon {
                    color: #4CAF50;
                    font-size: 1.2rem;
                    margin-top: 2px;
                }
                
                .notification-text {
                    flex: 1;
                }
                
                .notification-title {
                    font-weight: 600;
                    color: #333;
                    margin-bottom: 4px;
                }
                
                .notification-body {
                    color: #666;
                    font-size: 0.9rem;
                    line-height: 1.4;
                }
                
                .notification-close {
                    background: none;
                    border: none;
                    color: #999;
                    cursor: pointer;
                    padding: 0;
                    width: 20px;
                    height: 20px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                
                .notification-close:hover {
                    color: #666;
                }
                
                @keyframes slideInFromRight {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
            `;
            document.head.appendChild(styles);
        }

        // Adicionar ao DOM
        document.body.appendChild(notification);

        // Configurar botão de fechar
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.remove();
        });

        // Auto-remover após 8 segundos
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 8000);
    }

    openLeadModal(leadId) {
        // Tentar abrir o modal do lead se a função existir
        if (typeof editLead === 'function') {
            editLead(leadId);
        }
    }

    async scheduleAppointmentNotification(appointment) {
        try {
            console.log('Agendamento de notificação registrado localmente:', appointment.title);
            // As notificações serão verificadas periodicamente pelo checkUpcomingAppointments
            // Não precisamos de Cloud Functions para isso
        } catch (error) {
            console.error('Erro ao agendar notificação:', error);
        }
    }

    // Método para testar notificações
    testNotification() {
        const testPayload = {
            notification: {
                title: 'Teste de Notificação',
                body: 'Esta é uma notificação de teste do CRM'
            },
            data: {
                type: 'test'
            }
        };

        this.showForegroundNotification(testPayload);
    }
}

// Instância global do gerenciador de notificações
let notificationManager = null;

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    // Aguardar Firebase estar inicializado
    setTimeout(() => {
        if (window.firebase) {
            notificationManager = new NotificationManager();
            window.notificationManager = notificationManager; // Disponibilizar globalmente
        }
    }, 1000);
});

// Exportar para uso em outros arquivos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = NotificationManager;
}
