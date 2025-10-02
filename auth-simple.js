// Verificação simples de autenticação
let currentUser = null;

// Função para verificar se usuário está logado
function checkUserAuth() {
    // Não verificar se estamos na página de login
    if (window.location.pathname.includes('login.html')) {
        return;
    }

    // Aguardar Firebase estar disponível
    if (!firebase || !firebase.auth) {
        console.log('Firebase Auth ainda não carregado, aguardando...');
        setTimeout(checkUserAuth, 500);
        return;
    }

    // Verificar estado de autenticação
    firebase.auth().onAuthStateChanged(function(user) {
        if (user) {
            // Usuário está logado
            currentUser = user;
            console.log('Usuário autenticado:', user.email);
            
            // Mostrar interface do usuário
            showUserInterface(user);
            
            // Mostrar conteúdo principal
            const appContainer = document.querySelector('.app-container');
            if (appContainer) {
                appContainer.style.display = 'flex';
            }
            
            // Esconder loading
            hideLoading();
            
        } else {
            // Usuário não está logado
            console.log('Usuário não autenticado');
            
            // Redirecionar para login se não estiver lá
            if (!window.location.pathname.includes('login.html')) {
                console.log('Redirecionando para login...');
                window.location.replace('login.html');
            }
        }
    });
}

// Mostrar interface do usuário na navbar
function showUserInterface(user) {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    // Remover área do usuário existente
    const existingUserArea = navbar.querySelector('.user-area');
    if (existingUserArea) {
        existingUserArea.remove();
    }

    // Criar área do usuário
    const userArea = document.createElement('div');
    userArea.className = 'user-area';
    userArea.innerHTML = `
        <div class="user-info">
            <div class="user-avatar">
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
                <button class="user-menu-btn" onclick="toggleUserMenu()">
                    <i class="fas fa-chevron-down"></i>
                </button>
            </div>
        </div>
        <div class="user-dropdown" id="userDropdown">
            <div class="dropdown-item" onclick="openProfile()">
                <i class="fas fa-user"></i>
                <span>Meu Perfil</span>
            </div>
            <div class="dropdown-item" onclick="showSettings()">
                <i class="fas fa-cog"></i>
                <span>Configurações</span>
            </div>
            <div class="dropdown-divider"></div>
            <div class="dropdown-item logout-item" onclick="doLogout()">
                <i class="fas fa-sign-out-alt"></i>
                <span>Sair</span>
            </div>
        </div>
    `;

    // Adicionar à navbar
    const navbarActions = navbar.querySelector('.navbar-actions');
    if (navbarActions) {
        navbar.insertBefore(userArea, navbarActions);
    } else {
        navbar.appendChild(userArea);
    }
}

// Toggle do menu do usuário
function toggleUserMenu() {
    const dropdown = document.getElementById('userDropdown');
    if (dropdown) {
        dropdown.classList.toggle('active');
    }
}

// Fechar menu ao clicar fora
document.addEventListener('click', function(e) {
    if (!e.target.closest('.user-area')) {
        const dropdown = document.getElementById('userDropdown');
        if (dropdown) {
            dropdown.classList.remove('active');
        }
    }
});

// Abrir perfil
function openProfile() {
    if (typeof openProfileModal === 'function') {
        openProfileModal();
    } else {
        alert('Funcionalidade de perfil em desenvolvimento');
    }
    toggleUserMenu();
}

// Configurações
function showSettings() {
    alert('Configurações em desenvolvimento');
    toggleUserMenu();
}

// Logout
function doLogout() {
    if (confirm('Tem certeza que deseja sair?')) {
        firebase.auth().signOut().then(() => {
            console.log('Logout realizado');
            window.location.replace('login.html');
        }).catch((error) => {
            console.error('Erro no logout:', error);
        });
    }
    toggleUserMenu();
}

// Funções de loading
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

function hideLoading() {
    const loadingOverlay = document.getElementById('loadingOverlay');
    if (loadingOverlay) {
        loadingOverlay.classList.remove('active');
    }
}

// Obter usuário atual
function getCurrentUser() {
    return currentUser;
}

// Inicializar quando DOM carregar
document.addEventListener('DOMContentLoaded', function() {
    // Aguardar um pouco para scripts carregarem
    setTimeout(checkUserAuth, 1000);
});

// Tornar funções disponíveis globalmente
window.getCurrentUser = getCurrentUser;
window.toggleUserMenu = toggleUserMenu;
window.openProfile = openProfile;
window.showSettings = showSettings;
window.doLogout = doLogout;
