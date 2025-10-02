// Variáveis globais
let leads = [];
let editingLeadId = null;
let currentLeadHistory = [];
let appointments = [];
let editingAppointmentId = null;
let allAppointments = [];
let filteredAppointments = [];

// Elementos DOM
const addLeadBtn = document.getElementById('addLeadBtn');
const leadModal = document.getElementById('leadModal');
const closeModal = document.getElementById('closeModal');
const cancelBtn = document.getElementById('cancelBtn');
const leadForm = document.getElementById('leadForm');
const loadingOverlay = document.getElementById('loadingOverlay');
const modalTitle = document.getElementById("modalTitle");

// Elementos do menu lateral
const dashboardLink = document.getElementById("dashboardLink");
const leadsListLink = document.getElementById("leadsListLink");

// Elementos do modal de importação em massa
const addBulkLeadsBtn = document.getElementById('addBulkLeadsBtn');
const bulkLeadsModal = document.getElementById('bulkLeadsModal');
const closeBulkModal = document.getElementById('closeBulkModal');
const cancelBulkBtn = document.getElementById('cancelBulkBtn');
const bulkLeadsForm = document.getElementById('bulkLeadsForm');
const previewBulkBtn = document.getElementById('previewBulkBtn');
const bulkLeadsText = document.getElementById('bulkLeadsText');
const bulkPreview = document.getElementById('bulkPreview');
const previewList = document.getElementById('previewList');
const previewCount = document.getElementById('previewCount');

// Elementos das abas
const tabButtons = document.querySelectorAll('.tab-button');
const tabContents = document.querySelectorAll('.tab-content');
const historyTab = document.getElementById('historyTab');

// Elementos do histórico
const addHistoryBtn = document.getElementById('addHistoryBtn');
const historyForm = document.getElementById('historyForm');
const historyList = document.getElementById('historyList');
const historyText = document.getElementById('historyText');
const saveHistoryBtn = document.getElementById('saveHistoryBtn');
const cancelHistoryBtn = document.getElementById('cancelHistoryBtn');

// Elementos dos agendamentos
const appointmentsTab = document.getElementById('appointmentsTab');
const addAppointmentBtn = document.getElementById('addAppointmentBtn');
const appointmentForm = document.getElementById('appointmentForm');
const appointmentsList = document.getElementById('appointmentsList');
const appointmentTitle = document.getElementById('appointmentTitle');
const appointmentDescription = document.getElementById('appointmentDescription');
const appointmentDateTime = document.getElementById('appointmentDateTime');
const saveAppointmentBtn = document.getElementById('saveAppointmentBtn');
const cancelAppointmentBtn = document.getElementById('cancelAppointmentBtn');

// Elementos da página de agendamentos
const appointmentsPageLink = document.getElementById('appointmentsPageLink');
const appointmentsPage = document.getElementById('appointmentsPage');
const backToKanbanFromAppointments = document.getElementById('backToKanbanFromAppointments');
const addGlobalAppointmentBtn = document.getElementById('addGlobalAppointmentBtn');
const appointmentsGrid = document.getElementById('appointmentsGrid');
const emptyAppointmentsState = document.getElementById('emptyAppointmentsState');
const appointmentStatusFilter = document.getElementById('appointmentStatusFilter');
const appointmentDateFilter = document.getElementById('appointmentDateFilter');
const appointmentSearchInput = document.getElementById('appointmentSearchInput');

// Elementos da pesquisa
const searchInput = document.getElementById('searchInput');
const searchClear = document.getElementById('searchClear');
const statusFilterKanban = document.getElementById('statusFilterKanban');
const mediaFilterKanban = document.getElementById('mediaFilterKanban');
const searchResultsInfo = document.getElementById('searchResultsInfo');
const searchResultsCount = document.getElementById('searchResultsCount');
const clearSearchBtn = document.getElementById('clearSearchBtn');

// Status das colunas
const statusColumns = ['prospeccao', 'contato', 'agendamento', 'negociacao', 'fechou', 'nao-fechou'];

// Variáveis globais para pesquisa
let originalLeads = [];
let filteredLeads = [];
let searchActive = false;

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    loadLeads();
});

// Configurar event listeners
function setupEventListeners() {
    // Eventos principais
    if (addLeadBtn) addLeadBtn.addEventListener('click', openAddLeadModal);
    if (closeModal) closeModal.addEventListener('click', closeLeadModal);
    if (cancelBtn) cancelBtn.addEventListener('click', closeLeadModal);
    if (leadForm) leadForm.addEventListener('submit', handleFormSubmit);
    
    // Evento do menu lateral
    const sidebarToggles = document.querySelectorAll('.sidebar-toggle');
    sidebarToggles.forEach(toggle => {
        toggle.addEventListener('click', toggleSidebar);
    });
    
    // Eventos do modal de importação em massa
    if (addBulkLeadsBtn) addBulkLeadsBtn.addEventListener('click', openBulkLeadsModal);
    if (closeBulkModal) closeBulkModal.addEventListener('click', closeBulkLeadsModal);
    if (cancelBulkBtn) cancelBulkBtn.addEventListener('click', closeBulkLeadsModal);
    if (previewBulkBtn) previewBulkBtn.addEventListener('click', previewBulkLeads);
    if (bulkLeadsForm) bulkLeadsForm.addEventListener('submit', handleBulkLeadsSubmit);
    
    // Eventos das abas
    tabButtons.forEach(button => {
        button.addEventListener('click', () => switchTab(button.dataset.tab));
    });
    
    // Eventos do histórico
    if (addHistoryBtn) addHistoryBtn.addEventListener('click', showHistoryForm);
    if (saveHistoryBtn) saveHistoryBtn.addEventListener('click', saveHistory);
    if (cancelHistoryBtn) cancelHistoryBtn.addEventListener('click', hideHistoryForm);
    
    // Eventos dos agendamentos
    if (addAppointmentBtn) addAppointmentBtn.addEventListener('click', showAppointmentForm);
    if (saveAppointmentBtn) saveAppointmentBtn.addEventListener('click', saveAppointment);
    if (cancelAppointmentBtn) cancelAppointmentBtn.addEventListener('click', hideAppointmentForm);
    
    // Eventos da página de agendamentos
    if (appointmentsPageLink) appointmentsPageLink.addEventListener("click", showAppointmentsPage);

    // Eventos dos links do menu lateral
    if (dashboardLink) dashboardLink.addEventListener("click", showKanbanPage);
    if (leadsListLink) leadsListLink.addEventListener("click", showLeadsListPage);
    if (backToKanbanFromAppointments) backToKanbanFromAppointments.addEventListener('click', showKanbanPage);
    if (addGlobalAppointmentBtn) addGlobalAppointmentBtn.addEventListener('click', showGlobalAppointmentModal);
    
    // Eventos dos filtros de agendamentos
    if (appointmentStatusFilter) appointmentStatusFilter.addEventListener('change', filterAppointments);
    if (appointmentDateFilter) appointmentDateFilter.addEventListener('change', filterAppointments);
    if (appointmentSearchInput) appointmentSearchInput.addEventListener('input', filterAppointments);
    
    // Eventos da pesquisa
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
        searchInput.addEventListener('keydown', handleSearchKeydown);
    }
    
    if (searchClear) {
        searchClear.addEventListener('click', clearSearch);
    }
    
    if (statusFilterKanban) {
        statusFilterKanban.addEventListener('change', handleSearch);
    }
    
    if (mediaFilterKanban) {
        mediaFilterKanban.addEventListener('change', handleSearch);
    }
    
    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', clearSearch);
    }
    
    // Fechar modal clicando fora
    if (leadModal) {
        leadModal.addEventListener('click', function(e) {
            if (e.target === leadModal) {
                closeLeadModal();
            }
        });
    }
    
    // Fechar modal de importação em massa clicando fora
    if (bulkLeadsModal) {
        bulkLeadsModal.addEventListener('click', function(e) {
            if (e.target === bulkLeadsModal) {
                closeBulkLeadsModal();
            }
        });
    }
    
    // Fechar modal com ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            if (leadModal && leadModal.classList.contains('active')) {
                closeLeadModal();
            } else if (bulkLeadsModal && bulkLeadsModal.classList.contains('active')) {
                closeBulkLeadsModal();
            }
        }
    });
}

// Inicializar aplicação
function initializeApp() {
    console.log('Inicializando aplicação CRM...');
    setupDragAndDrop();
}

// Alternar entre abas
function switchTab(tabId) {
    // Atualizar botões das abas
    tabButtons.forEach(button => {
        button.classList.remove('active');
        if (button.dataset.tab === tabId) {
            button.classList.add('active');
        }
    });
    
    // Atualizar conteúdo das abas
    tabContents.forEach(content => {
        content.classList.remove('active');
        if (content.id === tabId) {
            content.classList.add('active');
        }
    });
    
    // Se mudou para a aba de histórico, carregar histórico do lead
    if (tabId === 'history' && editingLeadId) {
        loadLeadHistory(editingLeadId);
    }
    
    // Se mudou para a aba de agendamentos, carregar agendamentos do lead
    if (tabId === 'appointments' && editingLeadId) {
        loadLeadAppointments(editingLeadId);
    }
}

// Carregar leads do Firebase
async function loadLeads() {
    showLoading(true);
    try {
        if (!window.db) {
            console.error('Firebase não inicializado');
            showNotification('Erro: Firebase não inicializado', 'error');
            return;
        }
        
        const snapshot = await window.db.collection('leads').orderBy('createdAt', 'desc').get();
        
        leads = [];
        snapshot.forEach((doc) => {
            leads.push({
                id: doc.id,
                ...doc.data()
            });
        });
        
        renderLeads();
        updateCounts();
        console.log('Leads carregados:', leads.length);
    } catch (error) {
        console.error('Erro ao carregar leads:', error);
        showNotification('Erro ao carregar leads', 'error');
    } finally {
        showLoading(false);
    }
}

// Renderizar leads no kanban
function renderLeads() {
    // Limpar todas as colunas
    statusColumns.forEach(status => {
        const column = document.getElementById(status);
        if (column) {
            column.innerHTML = '';
        }
    });
    
    // Renderizar leads em suas respectivas colunas
    leads.forEach(lead => {
        const leadCard = createLeadCard(lead);
        const column = document.getElementById(lead.status);
        if (column) {
            column.appendChild(leadCard);
        }
    });
    
    // Se há uma pesquisa ativa, reaplicar filtros
    if (searchActive) {
        setTimeout(() => {
            applySearchResults();
        }, 100);
    }
}

// Criar card de lead
function createLeadCard(lead) {
    const card = document.createElement('div');
    card.className = 'lead-card';
    card.draggable = true;
    card.dataset.leadId = lead.id;
    
    const mediaIcons = {
        facebook: 'fab fa-facebook',
        instagram: 'fab fa-instagram',
        google: 'fab fa-google',
        whatsapp: 'fab fa-whatsapp',
        indicacao: 'fas fa-user-friends',
        site: 'fas fa-globe',
        linkedin: 'fab fa-linkedin',
        email: 'fas fa-envelope',
        outros: 'fas fa-question-circle'
    };
    
    const mediaIcon = mediaIcons[lead.media] || 'fas fa-question-circle';
    
    // Formatear data de criação
    const createdDate = lead.createdAt ? formatDate(lead.createdAt.toDate()) : 'Data não disponível';
    
    card.innerHTML = `
        <div class="actions">
            <button class="action-btn" onclick="editLead('${lead.id}')" title="Editar Lead">
                <i class="fas fa-edit"></i>
            </button>
            <button class="action-btn delete" onclick="deleteLead('${lead.id}')" title="Excluir Lead">
                <i class="fas fa-trash"></i>
            </button>
            <a href="https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}" target="_blank" class="action-btn whatsapp" title="Chamar no WhatsApp">
                <i class="fab fa-whatsapp"></i>
            </a>
        </div>
        <h4><i class="fas fa-user"></i> ${lead.name}</h4>
        <p><i class="fas fa-phone"></i> ${lead.phone}</p>
        <p><i class="${mediaIcon}"></i> ${getMediaLabel(lead.media)}</p>
        <p><i class="fas fa-calendar"></i> ${createdDate}</p>
        ${lead.notes ? `<p><i class="fas fa-sticky-note"></i> ${truncateText(lead.notes, 50)}</p>` : ''}
        <span class="media-tag">${getMediaLabel(lead.media)}</span>
    `;
    
    // Event listeners para drag and drop
    card.addEventListener('dragstart', handleDragStart);
    card.addEventListener('dragend', handleDragEnd);
    
    // Adicionar evento de clique para abrir modal de edição
    card.addEventListener('click', function(e) {
        // Não abrir se clicou nos botões de ação
        if (!e.target.closest('.actions')) {
            editLead(lead.id);
        }
    });
    
    return card;
}

// Truncar texto
function truncateText(text, maxLength) {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

// Formatar data
function formatDate(date) {
    const options = {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return date.toLocaleDateString('pt-BR', options);
}

// Obter label da mídia
function getMediaLabel(media) {
    const labels = {
        facebook: 'Facebook',
        instagram: 'Instagram',
        google: 'Google Ads',
        whatsapp: 'WhatsApp',
        indicacao: 'Indicação',
        site: 'Site',
        linkedin: 'LinkedIn',
        email: 'E-mail Marketing',
        outros: 'Outros'
    };
    return labels[media] || 'Não informado';
}

// Atualizar contadores
function updateCounts() {
    statusColumns.forEach(status => {
        const count = searchActive ? 
            filteredLeads.filter(lead => lead.status === status).length :
            leads.filter(lead => lead.status === status).length;
        const countElement = document.getElementById(`count-${status}`);
        if (countElement) {
            countElement.textContent = count;
            // Adicionar animação de pulse quando o contador muda
            countElement.classList.add('pulse');
            setTimeout(() => countElement.classList.remove('pulse'), 600);
        }
    });
}

// Abrir modal para adicionar lead
function openAddLeadModal() {
    editingLeadId = null;
    if (modalTitle) modalTitle.textContent = 'Adicionar Novo Lead';
    if (leadForm) leadForm.reset();
    
    // Esconder aba de histórico para novos leads
    if (historyTab) historyTab.style.display = 'none';
    switchTab('lead-info');
    
    if (leadModal) leadModal.classList.add('active');
    const leadNameInput = document.getElementById('leadName');
    if (leadNameInput) leadNameInput.focus();
}

// Abrir modal para editar lead
function editLead(leadId) {
    const lead = leads.find(l => l.id === leadId);
    if (!lead) return;
    
    editingLeadId = leadId;
    if (modalTitle) modalTitle.textContent = `Editar Lead: ${lead.name}`;
    
    // Preencher formulário
    const leadNameInput = document.getElementById('leadName');
    const leadPhoneInput = document.getElementById('leadPhone');
    const leadMediaInput = document.getElementById('leadMedia');
    const leadNotesInput = document.getElementById('leadNotes');
    
    if (leadNameInput) leadNameInput.value = lead.name;
    if (leadPhoneInput) leadPhoneInput.value = lead.phone;
    if (leadMediaInput) leadMediaInput.value = lead.media;
    if (leadNotesInput) leadNotesInput.value = lead.notes || '';
    
    // Mostrar abas de histórico e agendamentos para leads existentes
    if (historyTab) historyTab.style.display = 'flex';
    if (appointmentsTab) appointmentsTab.style.display = 'flex';
    switchTab('lead-info');
    
    if (leadModal) leadModal.classList.add('active');
    if (leadNameInput) leadNameInput.focus();
}

// Fechar modal
function closeLeadModal() {
    if (leadModal) leadModal.classList.remove('active');
    if (leadForm) leadForm.reset();
    editingLeadId = null;
    currentLeadHistory = [];
    appointments = [];
    editingAppointmentId = null;
    hideHistoryForm();
    hideAppointmentForm();
    
    // Resetar abas
    switchTab('lead-info');
    if (historyTab) historyTab.style.display = 'none';
    if (appointmentsTab) appointmentsTab.style.display = 'none';
}

// Manipular envio do formulário
async function handleFormSubmit(e) {
    e.preventDefault();
    
    if (!window.db) {
        showNotification('Erro: Firebase não inicializado', 'error');
        return;
    }
    
    const formData = new FormData(leadForm);
    const leadData = {
        name: formData.get('name').trim(),
        phone: formData.get('phone').trim(),
        media: formData.get('media'),
        notes: formData.get('notes').trim(),
        status: editingLeadId ? leads.find(l => l.id === editingLeadId).status : 'prospeccao',
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    
    // Validação
    if (!leadData.name || !leadData.phone || !leadData.media) {
        showNotification('Por favor, preencha todos os campos obrigatórios', 'error');
        return;
    }
    
    showLoading(true);
    
    try {
        if (editingLeadId) {
            // Atualizar lead existente
            await window.db.collection('leads').doc(editingLeadId).update(leadData);
            showNotification('Lead atualizado com sucesso!', 'success');
        } else {
            // Criar novo lead
            leadData.createdAt = firebase.firestore.FieldValue.serverTimestamp();
            const docRef = await window.db.collection('leads').add(leadData);
            
            // Adicionar histórico inicial
            await addInitialHistory(docRef.id, leadData);
            
            showNotification('Lead adicionado com sucesso!', 'success');
        }
        
        closeLeadModal();
        loadLeads();
    } catch (error) {
        console.error('Erro ao salvar lead:', error);
        showNotification('Erro ao salvar lead', 'error');
    } finally {
        showLoading(false);
    }
}

// Adicionar histórico inicial
async function addInitialHistory(leadId, leadData) {
    if (!window.db) return;
    
    const initialHistory = {
        leadId: leadId,
        text: `Lead criado via ${getMediaLabel(leadData.media)}. ${leadData.notes ? 'Observações: ' + leadData.notes : ''}`,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        type: 'creation'
    };
    
    await window.db.collection('history').add(initialHistory);
}

// Excluir lead
async function deleteLead(leadId) {
    const lead = leads.find(l => l.id === leadId);
    if (!lead) return;
    
    if (!confirm(`Tem certeza que deseja excluir o lead "${lead.name}"?\n\nEsta ação não pode ser desfeita e também excluirá todo o histórico de interações.`)) {
        return;
    }
    
    if (!window.db) {
        showNotification('Erro: Firebase não inicializado', 'error');
        return;
    }
    
    showLoading(true);
    
    try {
        // Excluir histórico do lead
        const historySnapshot = await window.db.collection('history').where('leadId', '==', leadId).get();
        const batch = window.db.batch();
        
        historySnapshot.forEach(doc => {
            batch.delete(doc.ref);
        });
        
        // Excluir o lead
        batch.delete(window.db.collection('leads').doc(leadId));
        
        await batch.commit();
        
        showNotification('Lead e histórico excluídos com sucesso!', 'success');
        loadLeads();
    } catch (error) {
        console.error('Erro ao excluir lead:', error);
        showNotification('Erro ao excluir lead', 'error');
    } finally {
        showLoading(false);
    }
}

// Carregar histórico do lead
async function loadLeadHistory(leadId) {
    if (!window.db) return;
    
    try {
        const snapshot = await window.db.collection('history')
            .where('leadId', '==', leadId)
            .orderBy('createdAt', 'desc')
            .get();
        
        currentLeadHistory = [];
        snapshot.forEach(doc => {
            currentLeadHistory.push({
                id: doc.id,
                ...doc.data()
            });
        });
        
        renderHistory();
    } catch (error) {
        console.error('Erro ao carregar histórico:', error);
        showNotification('Erro ao carregar histórico', 'error');
    }
}

// Renderizar histórico
function renderHistory() {
    if (!historyList) return;
    
    if (currentLeadHistory.length === 0) {
        historyList.innerHTML = `
            <div class="history-item" style="text-align: center; color: #6b7280; padding: 40px 20px;">
                <i class="fas fa-history" style="font-size: 2rem; margin-bottom: 12px; opacity: 0.5;"></i>
                <p>Nenhuma interação registrada ainda.</p>
                <p style="font-size: 0.85rem; margin-top: 4px;">Clique em "Nova Interação" para adicionar o primeiro registro.</p>
            </div>
        `;
        return;
    }
    
    historyList.innerHTML = currentLeadHistory.map(item => {
        const date = item.createdAt ? formatDate(item.createdAt.toDate()) : 'Data não disponível';
        const typeIcon = item.type === 'creation' ? 'fas fa-plus-circle' : 'fas fa-comment';
        
        return `
            <div class="history-item">
                <div class="history-date">
                    <i class="${typeIcon}"></i> ${date}
                </div>
                <div class="history-text">${item.text}</div>
            </div>
        `;
    }).join('');
}

// Mostrar formulário de histórico
function showHistoryForm() {
    if (historyForm) historyForm.style.display = 'block';
    if (historyText) historyText.focus();
}

// Esconder formulário de histórico
function hideHistoryForm() {
    if (historyForm) historyForm.style.display = 'none';
    if (historyText) historyText.value = '';
}

// Salvar histórico
async function saveHistory() {
    if (!historyText) return;
    
    const text = historyText.value.trim();
    
    if (!text) {
        showNotification('Por favor, digite uma descrição para a interação', 'error');
        return;
    }
    
    if (!editingLeadId || !window.db) {
        showNotification('Erro ao salvar histórico', 'error');
        return;
    }
    
    try {
        const historyData = {
            leadId: editingLeadId,
            text: text,
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            type: 'interaction'
        };
        
        await window.db.collection('history').add(historyData);
        
        showNotification('Interação registrada com sucesso!', 'success');
        hideHistoryForm();
        loadLeadHistory(editingLeadId);
    } catch (error) {
        console.error('Erro ao salvar histórico:', error);
        showNotification('Erro ao salvar histórico', 'error');
    }
}

// ===== FUNCIONALIDADE DE PESQUISA =====

// Manipular pesquisa
function handleSearch() {
    if (!searchInput) return;
    
    const searchTerm = searchInput.value.trim().toLowerCase();
    const statusFilter = statusFilterKanban ? statusFilterKanban.value : '';
    const mediaFilter = mediaFilterKanban ? mediaFilterKanban.value : '';
    
    // Mostrar/esconder botão de limpar
    if (searchClear) {
        searchClear.style.display = searchTerm ? 'flex' : 'none';
    }
    
    // Se não há filtros ativos, mostrar todos os leads
    if (!searchTerm && !statusFilter && !mediaFilter) {
        clearSearchResults();
        return;
    }
    
    // Aplicar filtros
    filteredLeads = leads.filter(lead => {
        let matchesSearch = true;
        let matchesStatus = true;
        let matchesMedia = true;
        
        // Filtro de pesquisa por texto
        if (searchTerm) {
            const searchableText = [
                lead.name,
                lead.phone,
                extractDDD(lead.phone)
            ].join(' ').toLowerCase();
            
            matchesSearch = searchableText.includes(searchTerm);
        }
        
        // Filtro por status
        if (statusFilter) {
            matchesStatus = lead.status === statusFilter;
        }
        
        // Filtro por mídia
        if (mediaFilter) {
            matchesMedia = lead.media === mediaFilter;
        }
        
        return matchesSearch && matchesStatus && matchesMedia;
    });
    
    // Aplicar resultados da pesquisa
    applySearchResults();
}

// Manipular teclas na pesquisa
function handleSearchKeydown(e) {
    if (e.key === 'Escape') {
        clearSearch();
    } else if (e.key === 'Enter') {
        e.preventDefault();
        handleSearch();
    }
}

// Extrair DDD do telefone
function extractDDD(phone) {
    if (!phone) return '';
    
    // Remove todos os caracteres não numéricos
    const numbers = phone.replace(/\D/g, '');
    
    // Extrai os primeiros 2 dígitos como DDD (assumindo formato brasileiro)
    if (numbers.length >= 10) {
        return numbers.substring(0, 2);
    }
    
    return '';
}

// Aplicar resultados da pesquisa
function applySearchResults() {
    searchActive = true;
    
    // Esconder todos os cards primeiro
    const allCards = document.querySelectorAll('.lead-card');
    allCards.forEach(card => {
        card.classList.add('search-hidden');
        card.classList.remove('search-highlight');
    });
    
    // Mostrar e destacar cards que correspondem à pesquisa
    filteredLeads.forEach(lead => {
        const card = document.querySelector(`[data-lead-id="${lead.id}"]`);
        if (card) {
            card.classList.remove('search-hidden');
            card.classList.add('search-highlight');
        }
    });
    
    // Atualizar contadores das colunas
    updateCounts();
    
    // Mostrar informações dos resultados
    showSearchResults();
    
    // Adicionar efeito visual na barra de pesquisa
    if (searchInput) {
        searchInput.classList.add('searching');
        setTimeout(() => {
            searchInput.classList.remove('searching');
        }, 1500);
    }
}

// Mostrar informações dos resultados
function showSearchResults() {
    if (searchResultsInfo && searchResultsCount) {
        searchResultsCount.textContent = filteredLeads.length;
        searchResultsInfo.style.display = 'flex';
    }
}

// Limpar pesquisa
function clearSearch() {
    // Limpar campos
    if (searchInput) {
        searchInput.value = '';
    }
    
    if (statusFilterKanban) {
        statusFilterKanban.value = '';
    }
    
    if (mediaFilterKanban) {
        mediaFilterKanban.value = '';
    }
    
    // Limpar resultados
    clearSearchResults();
}

// Limpar resultados da pesquisa
function clearSearchResults() {
    searchActive = false;
    filteredLeads = [];
    
    // Mostrar todos os cards
    const allCards = document.querySelectorAll('.lead-card');
    allCards.forEach(card => {
        card.classList.remove('search-hidden', 'search-highlight');
    });
    
    // Restaurar contadores originais
    updateCounts();
    
    // Esconder informações dos resultados
    if (searchResultsInfo) {
        searchResultsInfo.style.display = 'none';
    }
    
    // Esconder botão de limpar
    if (searchClear) {
        searchClear.style.display = 'none';
    }
}

// ===== FUNCIONALIDADES AUXILIARES =====

// Alternar sidebar
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.querySelector('.main-content-wrapper');
    
    if (sidebar) {
        sidebar.classList.toggle('collapsed');
    }
    
    if (mainContent) {
        mainContent.classList.toggle('sidebar-collapsed');
    }
}

// Configurar drag and drop
function setupDragAndDrop() {
    const columns = document.querySelectorAll(".column-content");
    columns.forEach(column => {
        column.addEventListener("dragover", handleDragOver);
        column.addEventListener("dragleave", handleDragLeave);
        column.addEventListener("drop", handleDrop);
    });
    console.log("Drag and drop configurado");
}

// Manipular início do drag
function handleDragStart(e) {
    e.dataTransfer.setData('text/plain', e.target.dataset.leadId);
    e.target.classList.add('dragging');
}

// Manipular fim do drag
function handleDragEnd(e) {
    e.target.classList.remove('dragging');
}

// Mostrar notificação
function showNotification(message, type = 'info') {
    // Criar elemento de notificação
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Adicionar estilos inline
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        border-radius: 8px;
        color: white;
        font-weight: 600;
        z-index: 9999;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    // Definir cor baseada no tipo
    switch (type) {
        case 'success':
            notification.style.backgroundColor = '#059669';
            break;
        case 'error':
            notification.style.backgroundColor = '#dc2626';
            break;
        default:
            notification.style.backgroundColor = '#3b82f6';
    }
    
    // Adicionar ao DOM
    document.body.appendChild(notification);
    
    // Mostrar notificação
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remover notificação após 3 segundos
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Mostrar/esconder overlay de carregamento
function showLoading(show) {
    const loadingOverlay = document.getElementById('loadingOverlay');
    if (loadingOverlay) {
        if (show) {
            loadingOverlay.style.display = 'flex';
        } else {
            loadingOverlay.style.display = 'none';
        }
    }
}

// ===== FUNCIONALIDADES DE IMPORTAÇÃO EM MASSA =====

// Abrir modal de importação em massa
function openBulkLeadsModal() {
    if (bulkLeadsModal) {
        bulkLeadsModal.classList.add('active');
        
        // Limpar formulário
        if (bulkLeadsForm) {
            bulkLeadsForm.reset();
        }
        
        // Esconder preview
        if (bulkPreview) {
            bulkPreview.style.display = 'none';
        }
        
        // Focar no textarea
        if (bulkLeadsText) {
            bulkLeadsText.focus();
        }
    }
}

// Fechar modal de importação em massa
function closeBulkLeadsModal() {
    if (bulkLeadsModal) {
        bulkLeadsModal.classList.remove('active');
        
        // Limpar formulário
        if (bulkLeadsForm) {
            bulkLeadsForm.reset();
        }
        
        // Esconder preview
        if (bulkPreview) {
            bulkPreview.style.display = 'none';
        }
    }
}

// Fazer preview dos leads em massa
function previewBulkLeads() {
    const text = bulkLeadsText ? bulkLeadsText.value.trim() : '';
    
    if (!text) {
        showNotification('Por favor, insira a lista de leads', 'error');
        return;
    }
    
    // Processar texto e extrair leads
    const leads = parseBulkLeadsText(text);
    
    if (leads.length === 0) {
        showNotification('Nenhum lead válido encontrado. Verifique o formato.', 'error');
        return;
    }
    
    // Mostrar preview
    displayBulkPreview(leads);
}

// Processar texto e extrair leads
function parseBulkLeadsText(text) {
    const leads = [];
    
    // Dividir por vírgula ou quebra de linha
    const lines = text.split(/[,\n]/).map(line => line.trim()).filter(line => line);
    
    lines.forEach((line, index) => {
        // Tentar extrair nome e telefone
        const match = line.match(/^(.+?)\s+(\(?[\d\s\-\(\)]+\)?)$/);
        
        if (match) {
            const name = match[1].trim();
            const phone = match[2].trim();
            
            // Validar se tem pelo menos nome e telefone
            if (name && phone && phone.length >= 8) {
                leads.push({
                    name: name,
                    phone: phone,
                    originalLine: line,
                    lineNumber: index + 1
                });
            }
        }
    });
    
    return leads;
}

// Exibir preview dos leads
function displayBulkPreview(leads) {
    if (!previewList || !previewCount || !bulkPreview) return;
    
    // Atualizar contador
    previewCount.textContent = leads.length;
    
    // Gerar HTML da lista
    const previewHTML = leads.map((lead, index) => `
        <div class="preview-item">
            <div class="preview-number">${index + 1}</div>
            <div class="preview-info">
                <div class="preview-name"><strong>${lead.name}</strong></div>
                <div class="preview-phone">${lead.phone}</div>
            </div>
            <div class="preview-status">
                <i class="fas fa-check-circle text-success"></i>
            </div>
        </div>
    `).join('');
    
    previewList.innerHTML = previewHTML;
    
    // Mostrar preview
    bulkPreview.style.display = 'block';
    
    // Scroll para o preview
    bulkPreview.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Submeter leads em massa
async function handleBulkLeadsSubmit(e) {
    e.preventDefault();
    
    if (!window.db) {
        showNotification('Erro: Firebase não inicializado', 'error');
        return;
    }
    
    const text = bulkLeadsText ? bulkLeadsText.value.trim() : '';
    const media = document.getElementById('bulkLeadsMedia') ? document.getElementById('bulkLeadsMedia').value : '';
    const notes = document.getElementById('bulkLeadsNotes') ? document.getElementById('bulkLeadsNotes').value.trim() : '';
    
    // Validações
    if (!text) {
        showNotification('Por favor, insira a lista de leads', 'error');
        return;
    }
    
    if (!media) {
        showNotification('Por favor, selecione a mídia de origem', 'error');
        return;
    }
    
    // Processar leads
    const leads = parseBulkLeadsText(text);
    
    if (leads.length === 0) {
        showNotification('Nenhum lead válido encontrado', 'error');
        return;
    }
    
    // Confirmar importação
    if (!confirm(`Confirma a importação de ${leads.length} leads?`)) {
        return;
    }
    
    showLoading(`Importando ${leads.length} leads...`);
    
    try {
        let successCount = 0;
        let errorCount = 0;
        
        // Importar leads em lotes para melhor performance
        const batchSize = 10;
        for (let i = 0; i < leads.length; i += batchSize) {
            const batch = leads.slice(i, i + batchSize);
            
            const promises = batch.map(async (lead) => {
                try {
                    const leadData = {
                        name: lead.name,
                        phone: lead.phone,
                        media: media,
                        notes: notes || `Importado em massa - Linha ${lead.lineNumber}`,
                        status: 'prospeccao',
                        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                    };
                    
                    const docRef = await window.db.collection('leads').add(leadData);
                    
                    // Adicionar histórico inicial
                    await window.db.collection('history').add({
                        leadId: docRef.id,
                        text: `Lead importado em massa via ${getMediaLabel(media)}. ${leadData.notes}`,
                        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                        type: 'creation'
                    });
                    
                    successCount++;
                } catch (error) {
                    console.error('Erro ao importar lead:', lead.name, error);
                    errorCount++;
                }
            });
            
            await Promise.all(promises);
            
            // Atualizar progresso
            const progress = Math.round(((i + batch.length) / leads.length) * 100);
            showLoading(`Importando leads... ${progress}%`);
        }
        
        // Mostrar resultado
        if (successCount > 0) {
            showNotification(`${successCount} leads importados com sucesso!`, 'success');
            
            // Recarregar leads
            loadLeads();
            
            // Fechar modal
            closeBulkLeadsModal();
        }
        
        if (errorCount > 0) {
            showNotification(`${errorCount} leads falharam na importação`, 'warning');
        }
        
    } catch (error) {
        console.error('Erro na importação em massa:', error);
        showNotification('Erro na importação em massa', 'error');
    } finally {
        hideLoading();
    }
}

// Adicionar estilos para destaque de texto (será adicionado via CSS)
const searchHighlightStyle = `
    .search-highlight-text {
        background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
        color: #92400e;
        padding: 2px 4px;
        border-radius: 4px;
        font-weight: 600;
    }
`;

// Adicionar estilos dinamicamente
if (!document.getElementById('search-highlight-styles')) {
    const style = document.createElement('style');
    style.id = 'search-highlight-styles';
    style.textContent = searchHighlightStyle;
    document.head.appendChild(style);
}


// Manipular arrastar sobre a coluna
function handleDragOver(e) {
    e.preventDefault(); // Necessário para permitir o drop
    if (e.target.classList.contains("column-content")) {
        e.target.closest(".column").classList.add("drag-over");
    }
}

// Manipular saída do drag da coluna
function handleDragLeave(e) {
    if (e.target.classList.contains("column-content")) {
        e.target.closest(".column").classList.remove("drag-over");
    }
}

// Manipular soltar na coluna
async function handleDrop(e) {
    e.preventDefault();
    const leadId = e.dataTransfer.getData("text/plain");
    const droppedColumn = e.target.closest(".column");

    if (droppedColumn) {
        droppedColumn.classList.remove("drag-over");
        const newStatus = droppedColumn.dataset.status;
        
        // Encontrar o lead e atualizar seu status
        const leadIndex = leads.findIndex(lead => lead.id === leadId);
        if (leadIndex > -1 && leads[leadIndex].status !== newStatus) {
            const oldStatus = leads[leadIndex].status;
            leads[leadIndex].status = newStatus;
            
            // Atualizar no Firebase
            await updateLeadStatus(leadId, newStatus, oldStatus);
            
            // Re-renderizar leads para refletir a mudança
            renderLeads();
            updateCounts();
            showNotification(`Lead movido para ${newStatus}!`, 'success');
        } else if (leadIndex > -1 && leads[leadIndex].status === newStatus) {
            // Se o lead foi solto na mesma coluna, apenas re-renderizar para garantir a ordem
            renderLeads();
        }
    }
}

// Atualizar status do lead no Firebase
async function updateLeadStatus(leadId, newStatus, oldStatus) {
    if (!window.db) {
        showNotification('Erro: Firebase não inicializado', 'error');
        return;
    }

    try {
        await window.db.collection('leads').doc(leadId).update({
            status: newStatus,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        
        // Adicionar histórico de mudança de status
        await window.db.collection('history').add({
            leadId: leadId,
            text: `Status do lead alterado de '${oldStatus}' para '${newStatus}'.`,
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            type: 'status_change'
        });

    } catch (error) {
        console.error('Erro ao atualizar status do lead:', error);
        showNotification('Erro ao atualizar status do lead', 'error');
    }
}


// ==================== FUNÇÕES DE AGENDAMENTO ====================

// Carregar agendamentos do lead
async function loadLeadAppointments(leadId) {
    if (!window.db || !leadId) return;
    
    try {
        const snapshot = await window.db.collection('appointments')
            .where('leadId', '==', leadId)
            .orderBy('dateTime', 'asc')
            .get();
        
        appointments = [];
        snapshot.forEach((doc) => {
            appointments.push({
                id: doc.id,
                ...doc.data()
            });
        });
        
        renderAppointments();
        console.log('Agendamentos carregados:', appointments.length);
    } catch (error) {
        console.error('Erro ao carregar agendamentos:', error);
        showNotification('Erro ao carregar agendamentos', 'error');
    }
}

// Renderizar lista de agendamentos
function renderAppointments() {
    if (!appointmentsList) return;
    
    appointmentsList.innerHTML = '';
    
    if (appointments.length === 0) {
        appointmentsList.innerHTML = `
            <div class="empty-appointments">
                <i class="fas fa-calendar-times"></i>
                <p>Nenhum agendamento encontrado para este lead.</p>
            </div>
        `;
        return;
    }
    
    appointments.forEach(appointment => {
        const appointmentElement = createAppointmentElement(appointment);
        appointmentsList.appendChild(appointmentElement);
    });
}

// Criar elemento de agendamento
function createAppointmentElement(appointment) {
    const div = document.createElement('div');
    div.className = `appointment-item ${appointment.status}`;
    div.dataset.appointmentId = appointment.id;
    
    // Verificar se o agendamento está próximo (próximas 2 horas)
    const now = new Date();
    const appointmentDate = appointment.dateTime.toDate();
    const timeDiff = appointmentDate.getTime() - now.getTime();
    const hoursUntil = timeDiff / (1000 * 3600);
    
    if (hoursUntil > 0 && hoursUntil <= 2 && appointment.status === 'pending') {
        div.classList.add('upcoming');
    }
    
    const statusLabels = {
        pending: 'Pendente',
        completed: 'Concluído',
        cancelled: 'Cancelado',
        missed: 'Perdido'
    };
    
    div.innerHTML = `
        <div class="appointment-header">
            <h4 class="appointment-title">${appointment.title}</h4>
            <span class="appointment-status ${appointment.status}">${statusLabels[appointment.status]}</span>
        </div>
        <div class="appointment-datetime">
            <i class="fas fa-clock"></i>
            ${formatAppointmentDateTime(appointment.dateTime.toDate())}
        </div>
        ${appointment.description ? `<div class="appointment-description">${appointment.description}</div>` : ''}
        <div class="appointment-actions">
            <button class="appointment-action-btn edit" onclick="editAppointment('${appointment.id}')">
                <i class="fas fa-edit"></i> Editar
            </button>
            ${appointment.status === 'pending' ? `
                <button class="appointment-action-btn complete" onclick="markAppointmentCompleted('${appointment.id}')">
                    <i class="fas fa-check"></i> Concluir
                </button>
                <button class="appointment-action-btn cancel" onclick="markAppointmentCancelled('${appointment.id}')">
                    <i class="fas fa-times"></i> Cancelar
                </button>
            ` : ''}
            <button class="appointment-action-btn delete" onclick="deleteAppointment('${appointment.id}')">
                <i class="fas fa-trash"></i> Excluir
            </button>
        </div>
    `;
    
    return div;
}

// Formatar data e hora do agendamento
function formatAppointmentDateTime(date) {
    const options = {
        weekday: 'long',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return date.toLocaleDateString('pt-BR', options);
}

// Mostrar formulário de agendamento
function showAppointmentForm() {
    editingAppointmentId = null;
    if (appointmentForm) {
        appointmentForm.style.display = 'block';
        // Limpar formulário
        if (appointmentTitle) appointmentTitle.value = '';
        if (appointmentDescription) appointmentDescription.value = '';
        if (appointmentDateTime) appointmentDateTime.value = '';
        
        // Definir data mínima como agora
        const now = new Date();
        const minDateTime = now.toISOString().slice(0, 16);
        appointmentDateTime.min = minDateTime;
        
        appointmentTitle.focus();
    }
}

// Esconder formulário de agendamento
function hideAppointmentForm() {
    if (appointmentForm) {
        appointmentForm.style.display = 'none';
    }
    editingAppointmentId = null;
}

// Salvar agendamento
async function saveAppointment() {
    if (!window.db || !editingLeadId) {
        showNotification('Erro: Firebase não inicializado ou lead não selecionado', 'error');
        return;
    }
    
    const title = appointmentTitle?.value?.trim();
    const description = appointmentDescription?.value?.trim();
    const dateTimeValue = appointmentDateTime?.value;
    
    if (!title || !dateTimeValue) {
        showNotification('Por favor, preencha o título e a data/hora do agendamento', 'error');
        return;
    }
    
    const appointmentData = {
        leadId: editingLeadId,
        title: title,
        description: description || '',
        dateTime: firebase.firestore.Timestamp.fromDate(new Date(dateTimeValue)),
        status: 'pending',
        notificationSent: false,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    
    showLoading(true);
    
    try {
        if (editingAppointmentId) {
            // Atualizar agendamento existente
            await window.db.collection('appointments').doc(editingAppointmentId).update(appointmentData);
            showNotification('Agendamento atualizado com sucesso!', 'success');
        } else {
            // Criar novo agendamento
            appointmentData.createdAt = firebase.firestore.FieldValue.serverTimestamp();
            await window.db.collection('appointments').add(appointmentData);
            showNotification('Agendamento criado com sucesso!', 'success');
            
            // Adicionar histórico
            await window.db.collection('history').add({
                leadId: editingLeadId,
                text: `Agendamento criado: ${title} para ${formatDate(new Date(dateTimeValue))}`,
                createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                type: 'appointment_created'
            });
        }
        
        hideAppointmentForm();
        loadLeadAppointments(editingLeadId);
        
        // Sistema de notificações funcionará automaticamente via verificação periódica
        console.log('Agendamento salvo - notificações serão verificadas automaticamente');
    } catch (error) {
        console.error('Erro ao salvar agendamento:', error);
        showNotification('Erro ao salvar agendamento', 'error');
    } finally {
        showLoading(false);
    }
}

// Editar agendamento
function editAppointment(appointmentId) {
    const appointment = appointments.find(a => a.id === appointmentId);
    if (!appointment) return;
    
    editingAppointmentId = appointmentId;
    
    // Preencher formulário
    if (appointmentTitle) appointmentTitle.value = appointment.title;
    if (appointmentDescription) appointmentDescription.value = appointment.description || '';
    if (appointmentDateTime) {
        const dateTime = appointment.dateTime.toDate();
        appointmentDateTime.value = dateTime.toISOString().slice(0, 16);
    }
    
    // Mostrar formulário
    if (appointmentForm) {
        appointmentForm.style.display = 'block';
        appointmentTitle.focus();
    }
}

// Marcar agendamento como concluído
async function markAppointmentCompleted(appointmentId) {
    await updateAppointmentStatus(appointmentId, 'completed', 'Agendamento marcado como concluído');
}

// Marcar agendamento como cancelado
async function markAppointmentCancelled(appointmentId) {
    await updateAppointmentStatus(appointmentId, 'cancelled', 'Agendamento cancelado');
}

// Atualizar status do agendamento
async function updateAppointmentStatus(appointmentId, status, message) {
    if (!window.db) {
        showNotification('Erro: Firebase não inicializado', 'error');
        return;
    }
    
    showLoading(true);
    
    try {
        await window.db.collection('appointments').doc(appointmentId).update({
            status: status,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        
        // Adicionar histórico
        const appointment = appointments.find(a => a.id === appointmentId);
        if (appointment) {
            await window.db.collection('history').add({
                leadId: appointment.leadId,
                text: `${message}: ${appointment.title}`,
                createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                type: 'appointment_status_change'
            });
        }
        
        showNotification(message, 'success');
        loadLeadAppointments(editingLeadId);
    } catch (error) {
        console.error('Erro ao atualizar status do agendamento:', error);
        showNotification('Erro ao atualizar agendamento', 'error');
    } finally {
        showLoading(false);
    }
}

// Excluir agendamento
async function deleteAppointment(appointmentId) {
    const appointment = appointments.find(a => a.id === appointmentId);
    if (!appointment) return;
    
    if (!confirm(`Tem certeza que deseja excluir o agendamento "${appointment.title}"?\n\nEsta ação não pode ser desfeita.`)) {
        return;
    }
    
    if (!window.db) {
        showNotification('Erro: Firebase não inicializado', 'error');
        return;
    }
    
    showLoading(true);
    
    try {
        await window.db.collection('appointments').doc(appointmentId).delete();
        
        // Adicionar histórico
        await window.db.collection('history').add({
            leadId: appointment.leadId,
            text: `Agendamento excluído: ${appointment.title}`,
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            type: 'appointment_deleted'
        });
        
        showNotification('Agendamento excluído com sucesso!', 'success');
        loadLeadAppointments(editingLeadId);
    } catch (error) {
        console.error('Erro ao excluir agendamento:', error);
        showNotification('Erro ao excluir agendamento', 'error');
    } finally {
        showLoading(false);
    }
}

// Verificar agendamentos próximos (chamada periodicamente)
function checkUpcomingAppointments() {
    if (!window.db) return;
    
    const now = new Date();
    const in15Minutes = new Date(now.getTime() + 15 * 60 * 1000);
    
    window.db.collection('appointments')
        .where('status', '==', 'pending')
        .where('notificationSent', '==', false)
        .where('dateTime', '>=', firebase.firestore.Timestamp.fromDate(now))
        .where('dateTime', '<=', firebase.firestore.Timestamp.fromDate(in15Minutes))
        .get()
        .then(snapshot => {
            snapshot.forEach(doc => {
                const appointment = { id: doc.id, ...doc.data() };
                sendAppointmentNotification(appointment);
                
                // Marcar notificação como enviada
                window.db.collection('appointments').doc(appointment.id).update({
                    notificationSent: true
                });
            });
        })
        .catch(error => {
            console.error('Erro ao verificar agendamentos próximos:', error);
        });
}

// Enviar notificação de agendamento
function sendAppointmentNotification(appointment) {
    if ('Notification' in window && Notification.permission === 'granted') {
        const appointmentDate = appointment.dateTime.toDate();
        const timeString = appointmentDate.toLocaleTimeString('pt-BR', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
        
        new Notification('Agendamento Próximo!', {
            body: `${appointment.title} às ${timeString}`,
            icon: '/favicon.ico',
            tag: `appointment-${appointment.id}`
        });
    }
}

// Solicitar permissão para notificações
function requestNotificationPermission() {
    if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                console.log('Permissão para notificações concedida');
            }
        });
    }
}

// Inicializar sistema de notificações
function initializeNotifications() {
    requestNotificationPermission();
    
    // Verificar agendamentos próximos a cada 5 minutos
    setInterval(checkUpcomingAppointments, 5 * 60 * 1000);
    
    // Verificar imediatamente
    checkUpcomingAppointments();
}

// Chamar inicialização de notificações quando a aplicação carregar
document.addEventListener('DOMContentLoaded', function() {
    // Aguardar um pouco para garantir que o Firebase esteja inicializado
    setTimeout(initializeNotifications, 2000);
});


// ==================== FUNÇÕES DA PÁGINA DE AGENDAMENTOS ====================

// Mostrar página de agendamentos
function showAppointmentsPage(e) {
    if (e) e.preventDefault();
    
    // Esconder outras páginas
    const kanbanPage = document.getElementById('kanbanPage');
    const leadsListPage = document.getElementById('leadsListPage');
    
    if (kanbanPage) kanbanPage.style.display = 'none';
    if (leadsListPage) leadsListPage.style.display = 'none';
    if (appointmentsPage) appointmentsPage.style.display = 'block';
    
    // Atualizar navegação ativa
    updateActiveNavigation('appointmentsPageLink');
    
    // Carregar todos os agendamentos
    loadAllAppointments();
}

// Mostrar página do kanban
function showKanbanPage(e) {
    if (e) e.preventDefault();
    
    // Esconder outras páginas
    const leadsListPage = document.getElementById("leadsListPage");
    const appointmentsPage = document.getElementById("appointmentsPage");
    
    if (leadsListPage) leadsListPage.style.display = "none";
    if (appointmentsPage) appointmentsPage.style.display = "none";
    
    const kanbanPage = document.getElementById("kanbanPage");
    if (kanbanPage) kanbanPage.style.display = "block";
    
    // Atualizar navegação ativa
    updateActiveNavigation("dashboardLink");
}

// Atualizar navegação ativa
function updateActiveNavigation(activeId) {
    const navLinks = document.querySelectorAll('.sidebar-nav a');
    navLinks.forEach(link => link.classList.remove('active'));
    
    const activeLink = document.getElementById(activeId);
    if (activeLink) activeLink.classList.add('active');
}

// Carregar todos os agendamentos
async function loadAllAppointments() {
    if (!window.db) {
        console.error('Firebase não inicializado');
        return;
    }
    
    showLoading(true);
    
    try {
        const snapshot = await window.db.collection('appointments')
            .orderBy('dateTime', 'desc')
            .get();
        
        allAppointments = [];
        const leadPromises = [];
        
        snapshot.forEach((doc) => {
            const appointmentData = {
                id: doc.id,
                ...doc.data()
            };
            allAppointments.push(appointmentData);
            
            // Carregar dados do lead associado
            if (appointmentData.leadId) {
                leadPromises.push(
                    window.db.collection('leads').doc(appointmentData.leadId).get()
                        .then(leadDoc => {
                            if (leadDoc.exists) {
                                appointmentData.leadData = leadDoc.data();
                            }
                        })
                        .catch(error => {
                            console.error('Erro ao carregar lead:', error);
                        })
                );
            }
        });
        
        // Aguardar carregamento de todos os leads
        await Promise.all(leadPromises);
        
        filteredAppointments = [...allAppointments];
        renderAllAppointments();
        
        console.log('Todos os agendamentos carregados:', allAppointments.length);
        
    } catch (error) {
        console.error('Erro ao carregar agendamentos:', error);
        showNotification('Erro ao carregar agendamentos', 'error');
    } finally {
        showLoading(false);
    }
}

// Renderizar todos os agendamentos
function renderAllAppointments() {
    if (!appointmentsGrid) return;
    
    appointmentsGrid.innerHTML = '';
    
    if (filteredAppointments.length === 0) {
        if (emptyAppointmentsState) emptyAppointmentsState.style.display = 'block';
        return;
    }
    
    if (emptyAppointmentsState) emptyAppointmentsState.style.display = 'none';
    
    filteredAppointments.forEach(appointment => {
        const appointmentCard = createAppointmentCard(appointment);
        appointmentsGrid.appendChild(appointmentCard);
    });
}

// Criar card de agendamento para a página principal
function createAppointmentCard(appointment) {
    const card = document.createElement('div');
    card.className = `appointment-card ${appointment.status}`;
    card.dataset.appointmentId = appointment.id;
    
    // Verificar se o agendamento está próximo
    const now = new Date();
    const appointmentDate = appointment.dateTime.toDate();
    const timeDiff = appointmentDate.getTime() - now.getTime();
    const hoursUntil = timeDiff / (1000 * 3600);
    
    if (hoursUntil > 0 && hoursUntil <= 2 && appointment.status === 'pending') {
        card.classList.add('upcoming');
    }
    
    const statusLabels = {
        pending: 'Pendente',
        completed: 'Concluído',
        cancelled: 'Cancelado',
        missed: 'Perdido'
    };
    
    const statusIcons = {
        pending: 'fas fa-clock',
        completed: 'fas fa-check-circle',
        cancelled: 'fas fa-times-circle',
        missed: 'fas fa-exclamation-triangle'
    };
    
    const leadName = appointment.leadData ? appointment.leadData.name : 'Lead não encontrado';
    const leadPhone = appointment.leadData ? appointment.leadData.phone : '';
    
    card.innerHTML = `
        <div class="appointment-card-header">
            <div class="appointment-card-status">
                <i class="${statusIcons[appointment.status]}"></i>
                <span>${statusLabels[appointment.status]}</span>
            </div>
            <div class="appointment-card-actions">
                <button class="card-action-btn" onclick="editGlobalAppointment('${appointment.id}')" title="Editar">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="card-action-btn delete" onclick="deleteGlobalAppointment('${appointment.id}')" title="Excluir">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
        
        <div class="appointment-card-content">
            <h3 class="appointment-card-title">${appointment.title}</h3>
            
            <div class="appointment-card-lead">
                <i class="fas fa-user"></i>
                <span>${leadName}</span>
                ${leadPhone ? `<small>${leadPhone}</small>` : ''}
            </div>
            
            <div class="appointment-card-datetime">
                <i class="fas fa-calendar-alt"></i>
                <span>${formatAppointmentDateTime(appointmentDate)}</span>
            </div>
            
            ${appointment.description ? `
                <div class="appointment-card-description">
                    <i class="fas fa-sticky-note"></i>
                    <span>${truncateText(appointment.description, 100)}</span>
                </div>
            ` : ''}
        </div>
        
        <div class="appointment-card-footer">
            ${appointment.status === 'pending' ? `
                <button class="btn-small btn-success" onclick="markGlobalAppointmentCompleted('${appointment.id}')">
                    <i class="fas fa-check"></i> Concluir
                </button>
                <button class="btn-small btn-warning" onclick="markGlobalAppointmentCancelled('${appointment.id}')">
                    <i class="fas fa-times"></i> Cancelar
                </button>
            ` : ''}
            ${appointment.leadData ? `
                <button class="btn-small btn-secondary" onclick="openLeadFromAppointment('${appointment.leadId}')">
                    <i class="fas fa-external-link-alt"></i> Ver Lead
                </button>
            ` : ''}
        </div>
    `;
    
    return card;
}

// Filtrar agendamentos
function filterAppointments() {
    const statusFilter = appointmentStatusFilter ? appointmentStatusFilter.value : 'todos';
    const dateFilter = appointmentDateFilter ? appointmentDateFilter.value : 'todos';
    const searchTerm = appointmentSearchInput ? appointmentSearchInput.value.toLowerCase().trim() : '';
    
    filteredAppointments = allAppointments.filter(appointment => {
        // Filtro por status
        if (statusFilter !== 'todos' && appointment.status !== statusFilter) {
            return false;
        }
        
        // Filtro por data
        if (dateFilter !== 'todos') {
            const appointmentDate = appointment.dateTime.toDate();
            const now = new Date();
            const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
            const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000);
            const weekStart = new Date(today.getTime() - today.getDay() * 24 * 60 * 60 * 1000);
            const weekEnd = new Date(weekStart.getTime() + 7 * 24 * 60 * 60 * 1000);
            const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
            const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
            
            switch (dateFilter) {
                case 'hoje':
                    if (appointmentDate < today || appointmentDate >= tomorrow) return false;
                    break;
                case 'amanha':
                    const dayAfterTomorrow = new Date(tomorrow.getTime() + 24 * 60 * 60 * 1000);
                    if (appointmentDate < tomorrow || appointmentDate >= dayAfterTomorrow) return false;
                    break;
                case 'semana':
                    if (appointmentDate < weekStart || appointmentDate >= weekEnd) return false;
                    break;
                case 'mes':
                    if (appointmentDate < monthStart || appointmentDate > monthEnd) return false;
                    break;
            }
        }
        
        // Filtro por busca
        if (searchTerm) {
            const titleMatch = appointment.title.toLowerCase().includes(searchTerm);
            const leadNameMatch = appointment.leadData && 
                appointment.leadData.name.toLowerCase().includes(searchTerm);
            const descriptionMatch = appointment.description && 
                appointment.description.toLowerCase().includes(searchTerm);
            
            if (!titleMatch && !leadNameMatch && !descriptionMatch) {
                return false;
            }
        }
        
        return true;
    });
    
    renderAllAppointments();
}

// Mostrar modal de agendamento global
function showGlobalAppointmentModal() {
    // Usar o mesmo modal de lead, mas sem lead específico
    editingLeadId = null;
    editingAppointmentId = null;
    
    if (modalTitle) modalTitle.textContent = 'Novo Agendamento';
    
    // Esconder abas desnecessárias
    if (historyTab) historyTab.style.display = 'none';
    if (appointmentsTab) appointmentsTab.style.display = 'none';
    
    // Mostrar apenas a aba de agendamentos
    switchTab('appointments');
    showAppointmentForm();
    
    if (leadModal) leadModal.classList.add('active');
}

// Editar agendamento global
function editGlobalAppointment(appointmentId) {
    const appointment = allAppointments.find(a => a.id === appointmentId);
    if (!appointment) return;
    
    editingLeadId = appointment.leadId;
    editingAppointmentId = appointmentId;
    
    if (modalTitle) modalTitle.textContent = `Editar Agendamento: ${appointment.title}`;
    
    // Esconder abas desnecessárias
    if (historyTab) historyTab.style.display = 'none';
    if (appointmentsTab) appointmentsTab.style.display = 'none';
    
    // Preencher formulário
    if (appointmentTitle) appointmentTitle.value = appointment.title;
    if (appointmentDescription) appointmentDescription.value = appointment.description || '';
    if (appointmentDateTime) {
        const dateTime = appointment.dateTime.toDate();
        appointmentDateTime.value = dateTime.toISOString().slice(0, 16);
    }
    
    // Mostrar formulário
    switchTab('appointments');
    if (appointmentForm) {
        appointmentForm.style.display = 'block';
        appointmentTitle.focus();
    }
    
    if (leadModal) leadModal.classList.add('active');
}

// Marcar agendamento global como concluído
async function markGlobalAppointmentCompleted(appointmentId) {
    await updateGlobalAppointmentStatus(appointmentId, 'completed', 'Agendamento marcado como concluído');
    loadAllAppointments();
}

// Marcar agendamento global como cancelado
async function markGlobalAppointmentCancelled(appointmentId) {
    await updateGlobalAppointmentStatus(appointmentId, 'cancelled', 'Agendamento cancelado');
    loadAllAppointments();
}

// Atualizar status do agendamento global
async function updateGlobalAppointmentStatus(appointmentId, status, message) {
    if (!window.db) {
        showNotification('Erro: Firebase não inicializado', 'error');
        return;
    }
    
    showLoading(true);
    
    try {
        await window.db.collection('appointments').doc(appointmentId).update({
            status: status,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        
        // Adicionar histórico se houver lead associado
        const appointment = allAppointments.find(a => a.id === appointmentId);
        if (appointment && appointment.leadId) {
            await window.db.collection('history').add({
                leadId: appointment.leadId,
                text: `${message}: ${appointment.title}`,
                createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                type: 'appointment_status_change'
            });
        }
        
        showNotification(message, 'success');
    } catch (error) {
        console.error('Erro ao atualizar status do agendamento:', error);
        showNotification('Erro ao atualizar agendamento', 'error');
    } finally {
        showLoading(false);
    }
}

// Excluir agendamento global
async function deleteGlobalAppointment(appointmentId) {
    const appointment = allAppointments.find(a => a.id === appointmentId);
    if (!appointment) return;
    
    if (!confirm(`Tem certeza que deseja excluir o agendamento "${appointment.title}"?\n\nEsta ação não pode ser desfeita.`)) {
        return;
    }
    
    if (!window.db) {
        showNotification('Erro: Firebase não inicializado', 'error');
        return;
    }
    
    showLoading(true);
    
    try {
        await window.db.collection('appointments').doc(appointmentId).delete();
        
        // Adicionar histórico se houver lead associado
        if (appointment.leadId) {
            await window.db.collection('history').add({
                leadId: appointment.leadId,
                text: `Agendamento excluído: ${appointment.title}`,
                createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                type: 'appointment_deleted'
            });
        }
        
        showNotification('Agendamento excluído com sucesso!', 'success');
        loadAllAppointments();
    } catch (error) {
        console.error('Erro ao excluir agendamento:', error);
        showNotification('Erro ao excluir agendamento', 'error');
    } finally {
        showLoading(false);
    }
}

// Abrir lead a partir do agendamento
function openLeadFromAppointment(leadId) {
    // Fechar modal se estiver aberto
    if (leadModal) leadModal.classList.remove('active');
    
    // Voltar para o kanban
    showKanbanPage();
    
    // Abrir modal do lead
    setTimeout(() => {
        editLead(leadId);
    }, 300);
}


// Mostrar página de listagem de leads
function showLeadsListPage(e) {
    if (e) e.preventDefault();
    
    // Esconder outras páginas
    const kanbanPage = document.getElementById("kanbanPage");
    const appointmentsPage = document.getElementById("appointmentsPage");
    
    if (kanbanPage) kanbanPage.style.display = "none";
    if (appointmentsPage) appointmentsPage.style.display = "none";
    
    const leadsListPage = document.getElementById("leadsListPage");
    if (leadsListPage) leadsListPage.style.display = "block";
    
    // Atualizar navegação ativa
    updateActiveNavigation("leadsListLink");
    
    // Carregar leads para a lista
    loadLeadsList();
}

// Carregar leads para a lista (similar ao loadLeads, mas para a tabela)
async function loadLeadsList() {
    if (!window.db) {
        console.error("Firebase não inicializado");
        return;
    }
    
    showLoading(true);
    
    try {
        const snapshot = await window.db.collection("leads").orderBy("createdAt", "desc").get();
        
        const leadsList = [];
        snapshot.forEach((doc) => {
            leadsList.push({
                id: doc.id,
                ...doc.data()
            });
        });
        
        renderLeadsList(leadsList);
    } catch (error) {
        console.error("Erro ao carregar leads para a lista:", error);
        showNotification("Erro ao carregar leads para a lista", "error");
    } finally {
        showLoading(false);
    }
}

// Renderizar leads na tabela da página de listagem
function renderLeadsList(leadsToRender) {
    const leadsTableBody = document.getElementById("leadsTableBody");
    if (!leadsTableBody) return;
    
    leadsTableBody.innerHTML = "";
    
    if (leadsToRender.length === 0) {
        leadsTableBody.innerHTML = `<tr><td colspan="6" style="text-align: center;">Nenhum lead encontrado.</td></tr>`;
        return;
    }
    
    leadsToRender.forEach(lead => {
        const row = leadsTableBody.insertRow();
        row.innerHTML = `
            <td>${lead.name}</td>
            <td>${lead.phone}</td>
            <td>${getMediaLabel(lead.media)}</td>
            <td>${lead.status}</td>
            <td>${formatDate(lead.createdAt.toDate())}</td>
            <td>
                <button class="btn-small btn-primary" onclick="editLead(\'${lead.id}\')">
                    <i class="fas fa-edit"></i> Editar
                </button>
                <button class="btn-small btn-danger" onclick="deleteLead(\'${lead.id}\')">
                    <i class="fas fa-trash"></i> Excluir
                </button>
            </td>
        `;
    });
}

// Função para alternar a visibilidade da sidebar
function toggleSidebar() {
    const sidebar = document.getElementById("sidebar");
    if (sidebar) {
        sidebar.classList.toggle("collapsed");
    }
}

// Inicializar a página do Kanban por padrão
document.addEventListener("DOMContentLoaded", () => {
    showKanbanPage();
});

