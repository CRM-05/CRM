// Verificação de autenticação pós-login
let currentUser = null;
let userProfile = null;

// Inicializar verificação de autenticação
function initializeAuthCheck() {
    // Verificar se estamos na página de login
    if (window.location.pathname.includes('login.html')) {
        console.log('Já na página de login, não verificar autenticação');
        return;
    }

    if (!firebase.auth) {
        console.error('Firebase Auth não está disponível');
        setTimeout(() => {
            if (!firebase.auth) {
                redirectToLogin();
            } else {
                initializeAuthCheck();
            }
        }, 1000);
        return;
    }

    // Verificar estado de autenticação
    firebase.auth().onAuthStateChanged(function(user) {
        if (user) {
            currentUser = user;
            console.log('Usuário autenticado:', user.email);
            loadUserProfile(user);
            updateUserInterface(user);
        } else {
            console.log('Usuário não autenticado, redirecionando...');
            redirectToLogin();
        }
    });
}

// Carregar perfil do usuário
async function loadUserProfile(user) {
    try {
        userProfile = {
            uid: user.uid,
            email: user.email,
            displayName: user.displayName || 'Usuário',
            photoURL: user.photoURL || null,
            emailVerified: user.emailVerified,
            creationTime: user.metadata.creationTime,
            lastSignInTime: user.metadata.lastSignInTime,
            phoneNumber: user.phoneNumber || null
        };

        // Tentar carregar dados adicionais do Firestore
        if (window.db) {
            try {
                const userDoc = await window.db.collection('users').doc(user.uid).get();
                if (userDoc.exists) {
                    const userData = userDoc.data();
                    userProfile = { ...userProfile, ...userData };
                }
            } catch (error) {
                console.log('Dados adicionais do usuário não encontrados:', error);
            }
        }

        console.log('Perfil do usuário carregado:', userProfile);
        updateProfileDisplay();
    } catch (error) {
        console.error('Erro ao carregar perfil do usuário:', error);
    }
}

// Atualizar interface do usuário
function updateUserInterface(user) {
    // Atualizar informações do usuário na navbar
    updateNavbarUserInfo(user);
    
    // Mostrar conteúdo principal
    showMainContent();
    
    // Esconder loading se estiver visível
    hideLoading();
}

// Atualizar informações do usuário na navbar
function updateNavbarUserInfo(user) {
    // Criar ou atualizar área do usuário na navbar
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    // Remover área do usuário existente se houver
    const existingUserArea = navbar.querySelector('.user-area');
    if (existingUserArea) {
        existingUserArea.remove();
    }

    // Criar nova área do usuário
    const userArea = document.createElement('div');
    userArea.className = 'user-area';
    userArea.innerHTML = `
        <div class="user-info">
            <div class="user-avatar" id="userAvatar">
                ${user.photoURL ? 
                    `<img src="${user.photoURL}" alt="Avatar" class="avatar-img">` : 
                    `<i class="fas fa-user-circle"></i>`
                }
            </div>
            <div class="user-details">
                <span class="user-name">${user.displayName || 'Usuário'}</span>
                <span class="user-email">${user.email}</span>
            </div>
            <div class="user-actions">
                <button class="user-menu-btn" id="userMenuBtn" title="Menu do usuário">
                    <i class="fas fa-chevron-down"></i>
                </button>
            </div>
        </div>
        <div class="user-dropdown" id="userDropdown">
            <div class="dropdown-item" id="profileBtn">
                <i class="fas fa-user"></i>
                <span>Meu Perfil</span>
            </div>
            <div class="dropdown-item" id="settingsBtn">
                <i class="fas fa-cog"></i>
                <span>Configurações</span>
            </div>
            <div class="dropdown-divider"></div>
            <div class="dropdown-item logout-item" id="logoutBtn">
                <i class="fas fa-sign-out-alt"></i>
                <span>Sair</span>
            </div>
        </div>
    `;

    // Inserir área do usuário na navbar
    const navbarActions = navbar.querySelector('.navbar-actions');
    if (navbarActions) {
        navbar.insertBefore(userArea, navbarActions);
    } else {
        navbar.appendChild(userArea);
    }

    // Configurar event listeners
    setupUserAreaEvents();
}

// Configurar eventos da área do usuário
function setupUserAreaEvents() {
    const userMenuBtn = document.getElementById('userMenuBtn');
    const userDropdown = document.getElementById('userDropdown');
    const profileBtn = document.getElementById('profileBtn');
    const settingsBtn = document.getElementById('settingsBtn');
    const logoutBtn = document.getElementById('logoutBtn');

    // Toggle do menu dropdown
    if (userMenuBtn && userDropdown) {
        userMenuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            userDropdown.classList.toggle('active');
        });

        // Fechar dropdown ao clicar fora
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.user-area')) {
                userDropdown.classList.remove('active');
            }
        });
    }

    // Abrir modal de perfil
    if (profileBtn) {
        profileBtn.addEventListener('click', function() {
            openProfileModal();
            userDropdown.classList.remove('active');
        });
    }

    // Configurações (placeholder)
    if (settingsBtn) {
        settingsBtn.addEventListener('click', function() {
            showNotification('Funcionalidade em desenvolvimento', 'info');
            userDropdown.classList.remove('active');
        });
    }

    // Logout
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            handleLogout();
            userDropdown.classList.remove('active');
        });
    }
}

// Mostrar conteúdo principal
function showMainContent() {
    const appContainer = document.querySelector('.app-container');
    if (appContainer) {
        appContainer.style.display = 'flex';
    }
}

// Redirecionar para login
function redirectToLogin() {
    // Verificar se já está na página de login
    if (window.location.pathname.includes('login.html') || window.location.pathname.includes('loading.html')) {
        return;
    }
    
    console.log('Redirecionando para login...');
    showLoading('Redirecionando para login...');
    setTimeout(() => {
        window.location.replace('login.html');
    }, 500);
}

// Manipular logout
function handleLogout() {
    if (!firebase.auth) return;
    
    if (confirm('Tem certeza que deseja sair do sistema?')) {
        showLoading('Fazendo logout...');
        
        firebase.auth().signOut().then(() => {
            console.log('Logout realizado com sucesso');
            currentUser = null;
            userProfile = null;
            
            // Limpar dados locais se necessário
            localStorage.removeItem('userPreferences');
            
            showNotification('Logout realizado com sucesso!', 'success');
            
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1000);
        }).catch((error) => {
            console.error('Erro no logout:', error);
            showNotification('Erro ao fazer logout', 'error');
            hideLoading();
        });
    }
}

// Obter usuário atual
function getCurrentUser() {
    return currentUser;
}

// Obter perfil do usuário
function getUserProfile() {
    return userProfile;
}

// Verificar se usuário está autenticado
function isUserAuthenticated() {
    return currentUser !== null;
}

// Atualizar display do perfil
function updateProfileDisplay() {
    // Esta função será chamada quando o modal de perfil estiver aberto
    const profileModal = document.getElementById('profileModal');
    if (profileModal && profileModal.classList.contains('active')) {
        populateProfileModal();
    }
}

// Mostrar loading
function showLoading(message = 'Carregando...') {
    const loadingOverlay = document.getElementById('loadingOverlay');
    if (loadingOverlay) {
        const loadingText = loadingOverlay.querySelector('p');
        if (loadingText) {
            loadingText.textContent = message;
        }
        loadingOverlay.classList.add('active');
    }
}

// Esconder loading
function hideLoading() {
    const loadingOverlay = document.getElementById('loadingOverlay');
    if (loadingOverlay) {
        loadingOverlay.classList.remove('active');
    }
}

// Mostrar notificação
function showNotification(message, type = 'info') {
    // Remover notificações existentes
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => {
        notification.remove();
    });
    
    // Criar nova notificação
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Adicionar ao DOM
    document.body.appendChild(notification);
    
    // Mostrar notificação
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Remover notificação após 4 segundos
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    // Aguardar um pouco para garantir que todos os scripts carregaram
    setTimeout(() => {
        // Aguardar Firebase estar disponível
        if (typeof firebase !== 'undefined' && firebase.auth) {
            initializeAuthCheck();
        } else {
            // Aguardar Firebase carregar
            let attempts = 0;
            const maxAttempts = 50; // 5 segundos
            
            const checkFirebase = setInterval(() => {
                attempts++;
                
                if (typeof firebase !== 'undefined' && firebase.auth) {
                    clearInterval(checkFirebase);
                    initializeAuthCheck();
                } else if (attempts >= maxAttempts) {
                    clearInterval(checkFirebase);
                    console.error('Firebase não carregou a tempo');
                    redirectToLogin();
                }
            }, 100);
        }
    }, 500);
});

// Tornar funções disponíveis globalmente
window.getCurrentUser = getCurrentUser;
window.getUserProfile = getUserProfile;
window.isUserAuthenticated = isUserAuthenticated;
window.handleLogout = handleLogout;
