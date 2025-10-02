// Variáveis globais
let auth;

// Elementos DOM
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const registerModal = document.getElementById('registerModal');
const registerLink = document.getElementById('registerLink');
const closeRegisterModal = document.getElementById('closeRegisterModal');
const loadingOverlay = document.getElementById('loadingOverlay');
const togglePassword = document.getElementById('togglePassword');
const toggleRegisterPassword = document.getElementById('toggleRegisterPassword');

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    initializeAuth();
    setupEventListeners();
    checkAuthState();
});

// Inicializar Firebase Auth
function initializeAuth() {
    try {
        auth = firebase.auth();
        console.log('Firebase Auth inicializado com sucesso!');
    } catch (error) {
        console.error('Erro ao inicializar Firebase Auth:', error);
        showNotification('Erro ao inicializar sistema de autenticação', 'error');
    }
}

// Configurar event listeners
function setupEventListeners() {
    // Formulário de login
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Formulário de registro
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    

    
    // Modal de registro
    if (registerLink) {
        registerLink.addEventListener('click', openRegisterModal);
    }
    
    if (closeRegisterModal) {
        closeRegisterModal.addEventListener('click', closeRegisterModalFunc);
    }
    
    // Fechar modal clicando fora
    if (registerModal) {
        registerModal.addEventListener('click', function(e) {
            if (e.target === registerModal) {
                closeRegisterModalFunc();
            }
        });
    }
    
    // Toggle de senha
    if (togglePassword) {
        togglePassword.addEventListener('click', function() {
            togglePasswordVisibility('password', 'togglePassword');
        });
    }
    
    if (toggleRegisterPassword) {
        toggleRegisterPassword.addEventListener('click', function() {
            togglePasswordVisibility('registerPassword', 'toggleRegisterPassword');
        });
    }
    
    // Fechar modal com ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && registerModal && registerModal.classList.contains('active')) {
            closeRegisterModalFunc();
        }
    });
}

// Verificar estado de autenticação
function checkAuthState() {
    if (!auth) return;
    
    auth.onAuthStateChanged(function(user) {
        if (user) {
            // Usuário está logado, redirecionar para o CRM
            console.log('Usuário autenticado:', user.displayName || user.email);
            redirectToCRM();
        } else {
            // Usuário não está logado, permanecer na página de login
            console.log('Usuário não autenticado');
            hideLoading();
        }
    });
}

// Manipular login
async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    
    // Validação básica
    if (!email || !password) {
        showNotification('Por favor, preencha todos os campos', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Por favor, digite um e-mail válido', 'error');
        return;
    }
    
    showLoading('Fazendo login...');
    setButtonLoading(loginBtn, true);
    
    try {
        const userCredential = await auth.signInWithEmailAndPassword(email, password);
        const user = userCredential.user;
        
        console.log('Login realizado com sucesso:', user.email);
        showNotification('Login realizado com sucesso!', 'success');
        
        // O redirecionamento será feito automaticamente pelo onAuthStateChanged
    } catch (error) {
        console.error('Erro no login:', error);
        handleAuthError(error);
    } finally {
        hideLoading();
        setButtonLoading(loginBtn, false);
    }
}

// Manipular registro
async function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Validação
    if (!name || !email || !password || !confirmPassword) {
        showNotification('Por favor, preencha todos os campos', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Por favor, digite um e-mail válido', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('A senha deve ter pelo menos 6 caracteres', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('As senhas não coincidem', 'error');
        return;
    }
    
    showLoading('Criando conta...');
    setButtonLoading(registerBtn, true);
    
    try {
        const userCredential = await auth.createUserWithEmailAndPassword(email, password);
        const user = userCredential.user;
        
        // Atualizar perfil do usuário com o nome
        await user.updateProfile({
            displayName: name
        });
        
        console.log('Registro realizado com sucesso:', user.email);
        showNotification('Conta criada com sucesso!', 'success');
        
        closeRegisterModalFunc();
        
        // O redirecionamento será feito automaticamente pelo onAuthStateChanged
    } catch (error) {
        console.error('Erro no registro:', error);
        handleAuthError(error);
    } finally {
        hideLoading();
        setButtonLoading(registerBtn, false);
    }
}



// Abrir modal de registro
function openRegisterModal(e) {
    e.preventDefault();
    if (registerModal) {
        registerModal.classList.add('active');
        document.getElementById('registerName').focus();
    }
}

// Fechar modal de registro
function closeRegisterModalFunc() {
    if (registerModal) {
        registerModal.classList.remove('active');
        if (registerForm) {
            registerForm.reset();
        }
    }
}

// Toggle visibilidade da senha
function togglePasswordVisibility(inputId, buttonId) {
    const input = document.getElementById(inputId);
    const button = document.getElementById(buttonId);
    
    if (input && button) {
        const icon = button.querySelector('i');
        
        if (input.type === 'password') {
            input.type = 'text';
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        } else {
            input.type = 'password';
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        }
    }
}

// Redirecionar para o CRM
function redirectToCRM() {
    showLoading('Redirecionando para o sistema...');
    
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}

// Validar e-mail
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Manipular erros de autenticação
function handleAuthError(error) {
    let message = 'Erro desconhecido';
    
    switch (error.code) {
        case 'auth/user-not-found':
            message = 'Usuário não encontrado. Verifique o e-mail ou crie uma nova conta.';
            break;
        case 'auth/wrong-password':
            message = 'Senha incorreta. Tente novamente.';
            break;
        case 'auth/email-already-in-use':
            message = 'Este e-mail já está sendo usado por outra conta.';
            break;
        case 'auth/weak-password':
            message = 'A senha é muito fraca. Use pelo menos 6 caracteres.';
            break;
        case 'auth/invalid-email':
            message = 'E-mail inválido. Verifique o formato.';
            break;
        case 'auth/too-many-requests':
            message = 'Muitas tentativas de login. Tente novamente mais tarde.';
            break;
        case 'auth/network-request-failed':
            message = 'Erro de conexão. Verifique sua internet.';
            break;
        case 'auth/popup-blocked':
            message = 'Pop-up bloqueado. Permita pop-ups para fazer login com Google.';
            break;
        default:
            message = error.message || 'Erro na autenticação. Tente novamente.';
    }
    
    showNotification(message, 'error');
}

// Mostrar loading
function showLoading(message = 'Carregando...') {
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
    if (loadingOverlay) {
        loadingOverlay.classList.remove('active');
    }
}

// Definir estado de loading do botão
function setButtonLoading(button, loading) {
    if (!button) return;
    
    const btnText = button.querySelector('.btn-text');
    const btnLoader = button.querySelector('.btn-loader');
    
    if (loading) {
        button.disabled = true;
        if (btnText) btnText.style.display = 'none';
        if (btnLoader) btnLoader.style.display = 'block';
    } else {
        button.disabled = false;
        if (btnText) btnText.style.display = 'block';
        if (btnLoader) btnLoader.style.display = 'none';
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

// Função para logout (será usada no CRM)
function logout() {
    if (!auth) return;
    
    showLoading('Fazendo logout...');
    
    auth.signOut().then(() => {
        console.log('Logout realizado com sucesso');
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

// Tornar função de logout disponível globalmente
window.logout = logout;
