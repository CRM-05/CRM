// Funcionalidade de perfil do usuário
let profileModal = null;
let profileForm = null;
let isEditingProfile = false;

// Inicializar funcionalidade de perfil
function initializeProfile() {
    createProfileModal();
    setupProfileEventListeners();
}

// Criar modal de perfil
function createProfileModal() {
    // Verificar se o modal já existe
    if (document.getElementById('profileModal')) {
        return;
    }

    const modalHTML = `
        <div class="modal" id="profileModal">
            <div class="modal-content profile-modal-content">
                <div class="modal-header">
                    <h2><i class="fas fa-user"></i> Meu Perfil</h2>
                    <button class="close-btn" id="closeProfileModal">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                
                <div class="profile-tabs">
                    <button class="profile-tab-button active" data-tab="profile-info">
                        <i class="fas fa-user"></i> Informações Pessoais
                    </button>
                    <button class="profile-tab-button" data-tab="profile-security">
                        <i class="fas fa-shield-alt"></i> Segurança
                    </button>
                    <button class="profile-tab-button" data-tab="profile-activity">
                        <i class="fas fa-history"></i> Atividade Recente
                    </button>
                </div>

                <!-- Aba: Informações Pessoais -->
                <div class="profile-tab-content active" id="profile-info">
                    <div class="profile-section">
                        <div class="profile-avatar-section">
                            <div class="profile-avatar-container">
                                <div class="profile-avatar-display" id="profileAvatarDisplay">
                                    <i class="fas fa-user-circle"></i>
                                </div>
                                <button class="profile-avatar-change" id="changeAvatarBtn" title="Alterar foto">
                                    <i class="fas fa-camera"></i>
                                </button>
                                <input type="file" id="avatarInput" accept="image/*" style="display: none;">
                            </div>
                            <div class="profile-avatar-info">
                                <h3 id="profileDisplayName">Carregando...</h3>
                                <p id="profileEmail">Carregando...</p>
                                <span class="profile-status" id="profileStatus">
                                    <i class="fas fa-circle"></i> Online
                                </span>
                            </div>
                        </div>

                        <form id="profileForm" class="profile-form">
                            <div class="form-row">
                                <div class="form-group">
                                    <label for="profileName">Nome Completo</label>
                                    <input type="text" id="profileName" name="displayName" readonly>
                                </div>
                                <div class="form-group">
                                    <label for="profileEmailField">E-mail</label>
                                    <input type="email" id="profileEmailField" name="email" readonly>
                                    <span class="field-status" id="emailVerificationStatus"></span>
                                </div>
                            </div>

                            <div class="form-row">
                                <div class="form-group">
                                    <label for="profilePhone">Telefone</label>
                                    <input type="tel" id="profilePhone" name="phoneNumber" readonly placeholder="Não informado">
                                </div>
                                <div class="form-group">
                                    <label for="profileCompany">Empresa</label>
                                    <input type="text" id="profileCompany" name="company" readonly placeholder="Não informado">
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="profileBio">Biografia</label>
                                <textarea id="profileBio" name="bio" rows="3" readonly placeholder="Conte um pouco sobre você..."></textarea>
                            </div>

                            <div class="profile-actions">
                                <button type="button" class="btn-secondary" id="editProfileBtn">
                                    <i class="fas fa-edit"></i> Editar Perfil
                                </button>
                                <button type="button" class="btn-primary" id="saveProfileBtn" style="display: none;">
                                    <i class="fas fa-save"></i> Salvar Alterações
                                </button>
                                <button type="button" class="btn-secondary" id="cancelEditBtn" style="display: none;">
                                    <i class="fas fa-times"></i> Cancelar
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                <!-- Aba: Segurança -->
                <div class="profile-tab-content" id="profile-security">
                    <div class="profile-section">
                        <h3><i class="fas fa-key"></i> Alterar Senha</h3>
                        <form id="passwordForm" class="profile-form">
                            <div class="form-group">
                                <label for="currentPassword">Senha Atual</label>
                                <div class="password-input-group">
                                    <input type="password" id="currentPassword" name="currentPassword" required>
                                    <button type="button" class="password-toggle" data-target="currentPassword">
                                        <i class="fas fa-eye"></i>
                                    </button>
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="newPassword">Nova Senha</label>
                                <div class="password-input-group">
                                    <input type="password" id="newPassword" name="newPassword" required minlength="6">
                                    <button type="button" class="password-toggle" data-target="newPassword">
                                        <i class="fas fa-eye"></i>
                                    </button>
                                </div>
                                <small class="form-help">Mínimo de 6 caracteres</small>
                            </div>
                            <div class="form-group">
                                <label for="confirmNewPassword">Confirmar Nova Senha</label>
                                <div class="password-input-group">
                                    <input type="password" id="confirmNewPassword" name="confirmNewPassword" required minlength="6">
                                    <button type="button" class="password-toggle" data-target="confirmNewPassword">
                                        <i class="fas fa-eye"></i>
                                    </button>
                                </div>
                            </div>
                            <button type="submit" class="btn-primary">
                                <i class="fas fa-key"></i> Alterar Senha
                            </button>
                        </form>

                        <div class="security-info">
                            <h3><i class="fas fa-info-circle"></i> Informações de Segurança</h3>
                            <div class="security-item">
                                <div class="security-label">Conta criada em:</div>
                                <div class="security-value" id="accountCreationDate">Carregando...</div>
                            </div>
                            <div class="security-item">
                                <div class="security-label">Último acesso:</div>
                                <div class="security-value" id="lastSignInDate">Carregando...</div>
                            </div>
                            <div class="security-item">
                                <div class="security-label">E-mail verificado:</div>
                                <div class="security-value" id="emailVerificationInfo">Carregando...</div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Aba: Atividade Recente -->
                <div class="profile-tab-content" id="profile-activity">
                    <div class="profile-section">
                        <h3><i class="fas fa-chart-line"></i> Estatísticas de Uso</h3>
                        <div class="activity-stats">
                            <div class="stat-card">
                                <div class="stat-icon">
                                    <i class="fas fa-users"></i>
                                </div>
                                <div class="stat-info">
                                    <div class="stat-value" id="totalLeadsCreated">0</div>
                                    <div class="stat-label">Leads Criados</div>
                                </div>
                            </div>
                            <div class="stat-card">
                                <div class="stat-icon">
                                    <i class="fas fa-check-circle"></i>
                                </div>
                                <div class="stat-info">
                                    <div class="stat-value" id="totalLeadsClosed">0</div>
                                    <div class="stat-label">Leads Fechados</div>
                                </div>
                            </div>
                            <div class="stat-card">
                                <div class="stat-icon">
                                    <i class="fas fa-calendar"></i>
                                </div>
                                <div class="stat-info">
                                    <div class="stat-value" id="daysActive">0</div>
                                    <div class="stat-label">Dias Ativo</div>
                                </div>
                            </div>
                        </div>

                        <h3><i class="fas fa-history"></i> Atividade Recente</h3>
                        <div class="activity-list" id="activityList">
                            <div class="activity-loading">
                                <i class="fas fa-spinner fa-spin"></i>
                                Carregando atividades...
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Adicionar modal ao DOM
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Obter referências dos elementos
    profileModal = document.getElementById('profileModal');
    profileForm = document.getElementById('profileForm');
}

// Configurar event listeners do perfil
function setupProfileEventListeners() {
    // Botão fechar modal
    const closeProfileModal = document.getElementById('closeProfileModal');
    if (closeProfileModal) {
        closeProfileModal.addEventListener('click', closeProfileModal);
    }

    // Abas do perfil
    const profileTabButtons = document.querySelectorAll('.profile-tab-button');
    profileTabButtons.forEach(button => {
        button.addEventListener('click', () => switchProfileTab(button.dataset.tab));
    });

    // Botões de ação do perfil
    const editProfileBtn = document.getElementById('editProfileBtn');
    const saveProfileBtn = document.getElementById('saveProfileBtn');
    const cancelEditBtn = document.getElementById('cancelEditBtn');

    if (editProfileBtn) {
        editProfileBtn.addEventListener('click', enableProfileEditing);
    }

    if (saveProfileBtn) {
        saveProfileBtn.addEventListener('click', saveProfileChanges);
    }

    if (cancelEditBtn) {
        cancelEditBtn.addEventListener('click', cancelProfileEditing);
    }

    // Alterar avatar
    const changeAvatarBtn = document.getElementById('changeAvatarBtn');
    const avatarInput = document.getElementById('avatarInput');

    if (changeAvatarBtn && avatarInput) {
        changeAvatarBtn.addEventListener('click', () => avatarInput.click());
        avatarInput.addEventListener('change', handleAvatarChange);
    }

    // Formulário de senha
    const passwordForm = document.getElementById('passwordForm');
    if (passwordForm) {
        passwordForm.addEventListener('submit', handlePasswordChange);
    }

    // Toggle de senha
    const passwordToggles = document.querySelectorAll('.password-toggle');
    passwordToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            const targetId = this.dataset.target;
            const targetInput = document.getElementById(targetId);
            const icon = this.querySelector('i');

            if (targetInput.type === 'password') {
                targetInput.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                targetInput.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });

    // Fechar modal clicando fora
    if (profileModal) {
        profileModal.addEventListener('click', function(e) {
            if (e.target === profileModal) {
                closeProfileModal();
            }
        });
    }
}

// Abrir modal de perfil
function openProfileModal() {
    if (!profileModal) {
        initializeProfile();
    }

    populateProfileModal();
    profileModal.classList.add('active');
    switchProfileTab('profile-info');
}

// Fechar modal de perfil
function closeProfileModal() {
    if (profileModal) {
        profileModal.classList.remove('active');
        if (isEditingProfile) {
            cancelProfileEditing();
        }
    }
}

// Alternar entre abas do perfil
function switchProfileTab(tabId) {
    // Atualizar botões das abas
    const tabButtons = document.querySelectorAll('.profile-tab-button');
    tabButtons.forEach(button => {
        button.classList.remove('active');
        if (button.dataset.tab === tabId) {
            button.classList.add('active');
        }
    });

    // Atualizar conteúdo das abas
    const tabContents = document.querySelectorAll('.profile-tab-content');
    tabContents.forEach(content => {
        content.classList.remove('active');
        if (content.id === tabId) {
            content.classList.add('active');
        }
    });

    // Carregar dados específicos da aba
    if (tabId === 'profile-activity') {
        loadActivityData();
    }
}

// Preencher modal com dados do perfil
function populateProfileModal() {
    const user = getCurrentUser();
    const profile = getUserProfile();

    if (!user || !profile) return;

    // Informações básicas
    const profileDisplayName = document.getElementById('profileDisplayName');
    const profileEmail = document.getElementById('profileEmail');
    const profileName = document.getElementById('profileName');
    const profileEmailField = document.getElementById('profileEmailField');
    const profilePhone = document.getElementById('profilePhone');
    const profileCompany = document.getElementById('profileCompany');
    const profileBio = document.getElementById('profileBio');

    if (profileDisplayName) profileDisplayName.textContent = profile.displayName || 'Usuário';
    if (profileEmail) profileEmail.textContent = profile.email;
    if (profileName) profileName.value = profile.displayName || '';
    if (profileEmailField) profileEmailField.value = profile.email;
    if (profilePhone) profilePhone.value = profile.phoneNumber || '';
    if (profileCompany) profileCompany.value = profile.company || '';
    if (profileBio) profileBio.value = profile.bio || '';

    // Avatar
    updateAvatarDisplay(profile.photoURL);

    // Status de verificação de e-mail
    updateEmailVerificationStatus(profile.emailVerified);

    // Informações de segurança
    updateSecurityInfo(profile);
}

// Atualizar display do avatar
function updateAvatarDisplay(photoURL) {
    const profileAvatarDisplay = document.getElementById('profileAvatarDisplay');
    if (profileAvatarDisplay) {
        if (photoURL) {
            profileAvatarDisplay.innerHTML = `<img src="${photoURL}" alt="Avatar" class="avatar-img">`;
        } else {
            profileAvatarDisplay.innerHTML = '<i class="fas fa-user-circle"></i>';
        }
    }
}

// Atualizar status de verificação de e-mail
function updateEmailVerificationStatus(emailVerified) {
    const emailVerificationStatus = document.getElementById('emailVerificationStatus');
    const emailVerificationInfo = document.getElementById('emailVerificationInfo');

    const statusHTML = emailVerified ? 
        '<i class="fas fa-check-circle text-success"></i> Verificado' :
        '<i class="fas fa-exclamation-triangle text-warning"></i> Não verificado';

    if (emailVerificationStatus) {
        emailVerificationStatus.innerHTML = statusHTML;
    }

    if (emailVerificationInfo) {
        emailVerificationInfo.innerHTML = statusHTML;
    }
}

// Atualizar informações de segurança
function updateSecurityInfo(profile) {
    const accountCreationDate = document.getElementById('accountCreationDate');
    const lastSignInDate = document.getElementById('lastSignInDate');

    if (accountCreationDate && profile.creationTime) {
        accountCreationDate.textContent = formatDateTime(new Date(profile.creationTime));
    }

    if (lastSignInDate && profile.lastSignInTime) {
        lastSignInDate.textContent = formatDateTime(new Date(profile.lastSignInTime));
    }
}

// Habilitar edição do perfil
function enableProfileEditing() {
    isEditingProfile = true;

    // Habilitar campos editáveis
    const editableFields = ['profileName', 'profilePhone', 'profileCompany', 'profileBio'];
    editableFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
            field.removeAttribute('readonly');
            field.classList.add('editing');
        }
    });

    // Mostrar/esconder botões
    const editProfileBtn = document.getElementById('editProfileBtn');
    const saveProfileBtn = document.getElementById('saveProfileBtn');
    const cancelEditBtn = document.getElementById('cancelEditBtn');

    if (editProfileBtn) editProfileBtn.style.display = 'none';
    if (saveProfileBtn) saveProfileBtn.style.display = 'inline-flex';
    if (cancelEditBtn) cancelEditBtn.style.display = 'inline-flex';
}

// Salvar alterações do perfil
async function saveProfileChanges() {
    const user = getCurrentUser();
    if (!user) return;

    const profileName = document.getElementById('profileName').value.trim();
    const profilePhone = document.getElementById('profilePhone').value.trim();
    const profileCompany = document.getElementById('profileCompany').value.trim();
    const profileBio = document.getElementById('profileBio').value.trim();

    try {
        showLoading('Salvando alterações...');

        // Atualizar perfil do Firebase Auth
        if (profileName !== user.displayName) {
            await user.updateProfile({
                displayName: profileName
            });
        }

        // Salvar dados adicionais no Firestore
        if (window.db) {
            await window.db.collection('users').doc(user.uid).set({
                displayName: profileName,
                phoneNumber: profilePhone,
                company: profileCompany,
                bio: profileBio,
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            }, { merge: true });
        }

        // Recarregar perfil
        await loadUserProfile(user);

        showNotification('Perfil atualizado com sucesso!', 'success');
        cancelProfileEditing();

    } catch (error) {
        console.error('Erro ao salvar perfil:', error);
        showNotification('Erro ao salvar alterações do perfil', 'error');
    } finally {
        hideLoading();
    }
}

// Cancelar edição do perfil
function cancelProfileEditing() {
    isEditingProfile = false;

    // Desabilitar campos editáveis
    const editableFields = ['profileName', 'profilePhone', 'profileCompany', 'profileBio'];
    editableFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
            field.setAttribute('readonly', true);
            field.classList.remove('editing');
        }
    });

    // Mostrar/esconder botões
    const editProfileBtn = document.getElementById('editProfileBtn');
    const saveProfileBtn = document.getElementById('saveProfileBtn');
    const cancelEditBtn = document.getElementById('cancelEditBtn');

    if (editProfileBtn) editProfileBtn.style.display = 'inline-flex';
    if (saveProfileBtn) saveProfileBtn.style.display = 'none';
    if (cancelEditBtn) cancelEditBtn.style.display = 'none';

    // Restaurar valores originais
    populateProfileModal();
}

// Manipular mudança de avatar
function handleAvatarChange(event) {
    const file = event.target.files[0];
    if (!file) return;

    // Validar tipo de arquivo
    if (!file.type.startsWith('image/')) {
        showNotification('Por favor, selecione um arquivo de imagem válido', 'error');
        return;
    }

    // Validar tamanho (máximo 2MB)
    if (file.size > 2 * 1024 * 1024) {
        showNotification('A imagem deve ter no máximo 2MB', 'error');
        return;
    }

    // Mostrar preview
    const reader = new FileReader();
    reader.onload = function(e) {
        updateAvatarDisplay(e.target.result);
    };
    reader.readAsDataURL(file);

    // TODO: Implementar upload para Firebase Storage
    showNotification('Upload de avatar será implementado em breve', 'info');
}

// Manipular mudança de senha
async function handlePasswordChange(event) {
    event.preventDefault();

    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmNewPassword = document.getElementById('confirmNewPassword').value;

    // Validações
    if (newPassword !== confirmNewPassword) {
        showNotification('As senhas não coincidem', 'error');
        return;
    }

    if (newPassword.length < 6) {
        showNotification('A nova senha deve ter pelo menos 6 caracteres', 'error');
        return;
    }

    const user = getCurrentUser();
    if (!user) return;

    try {
        showLoading('Alterando senha...');

        // Reautenticar usuário
        const credential = firebase.auth.EmailAuthProvider.credential(user.email, currentPassword);
        await user.reauthenticateWithCredential(credential);

        // Alterar senha
        await user.updatePassword(newPassword);

        showNotification('Senha alterada com sucesso!', 'success');
        
        // Limpar formulário
        document.getElementById('passwordForm').reset();

    } catch (error) {
        console.error('Erro ao alterar senha:', error);
        
        let message = 'Erro ao alterar senha';
        if (error.code === 'auth/wrong-password') {
            message = 'Senha atual incorreta';
        } else if (error.code === 'auth/weak-password') {
            message = 'A nova senha é muito fraca';
        }
        
        showNotification(message, 'error');
    } finally {
        hideLoading();
    }
}

// Carregar dados de atividade
async function loadActivityData() {
    const activityList = document.getElementById('activityList');
    const totalLeadsCreated = document.getElementById('totalLeadsCreated');
    const totalLeadsClosed = document.getElementById('totalLeadsClosed');
    const daysActive = document.getElementById('daysActive');

    if (!window.db) {
        if (activityList) {
            activityList.innerHTML = '<div class="no-activity">Dados de atividade não disponíveis</div>';
        }
        return;
    }

    try {
        // Carregar estatísticas de leads
        const leadsSnapshot = await window.db.collection('leads').get();
        const leads = leadsSnapshot.docs.map(doc => doc.data());

        const createdCount = leads.length;
        const closedCount = leads.filter(lead => lead.status === 'fechou').length;

        if (totalLeadsCreated) totalLeadsCreated.textContent = createdCount;
        if (totalLeadsClosed) totalLeadsClosed.textContent = closedCount;

        // Calcular dias ativos (desde a criação da conta)
        const user = getCurrentUser();
        if (user && user.metadata.creationTime && daysActive) {
            const creationDate = new Date(user.metadata.creationTime);
            const today = new Date();
            const diffTime = Math.abs(today - creationDate);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            daysActive.textContent = diffDays;
        }

        // Carregar atividades recentes (histórico)
        const historySnapshot = await window.db.collection('history')
            .orderBy('createdAt', 'desc')
            .limit(10)
            .get();

        if (activityList) {
            if (historySnapshot.empty) {
                activityList.innerHTML = '<div class="no-activity">Nenhuma atividade recente</div>';
            } else {
                const activitiesHTML = historySnapshot.docs.map(doc => {
                    const activity = doc.data();
                    const date = activity.createdAt ? formatDateTime(activity.createdAt.toDate()) : 'Data não disponível';
                    
                    return `
                        <div class="activity-item">
                            <div class="activity-icon">
                                <i class="fas fa-history"></i>
                            </div>
                            <div class="activity-content">
                                <div class="activity-text">${activity.text}</div>
                                <div class="activity-date">${date}</div>
                            </div>
                        </div>
                    `;
                }).join('');

                activityList.innerHTML = activitiesHTML;
            }
        }

    } catch (error) {
        console.error('Erro ao carregar dados de atividade:', error);
        if (activityList) {
            activityList.innerHTML = '<div class="activity-error">Erro ao carregar atividades</div>';
        }
    }
}

// Formatar data e hora
function formatDateTime(date) {
    const options = {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return date.toLocaleDateString('pt-BR', options);
}

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    // Aguardar um pouco para garantir que outros scripts carregaram
    setTimeout(() => {
        if (typeof getCurrentUser === 'function') {
            initializeProfile();
        }
    }, 1000);
});

// Tornar função disponível globalmente
window.openProfileModal = openProfileModal;
