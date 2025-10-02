# Sistema de Agendamento CRM

Este projeto implementa um sistema completo de agendamento e notificações em tempo real para o CRM de gestão de leads, utilizando Firebase Firestore, Cloud Functions e Firebase Cloud Messaging (FCM).

## 🚀 Funcionalidades

### ✅ Implementadas
- **Interface de Agendamento**: Nova aba "Agendamentos" no modal de leads
- **CRUD de Agendamentos**: Criar, editar, visualizar e excluir agendamentos
- **Notificações do Navegador**: Notificações nativas quando agendamentos estão próximos
- **Notificações In-App**: Sistema de notificações visuais dentro da aplicação
- **Formatação de Data/Hora**: Formatação brasileira para datas e horários
- **Status de Agendamentos**: Pendente, Concluído, Cancelado, Perdido
- **Histórico Automático**: Registro automático de ações relacionadas a agendamentos

### 🔄 Sistema de Notificações
- **Verificação Periódica**: Verifica agendamentos próximos a cada 5 minutos
- **Notificação Prévia**: Alerta 15 minutos antes do horário agendado
- **Firebase Cloud Messaging**: Suporte para notificações push (requer configuração)
- **Cloud Functions**: Processamento automático de notificações agendadas

## 📋 Pré-requisitos

- Projeto Firebase configurado
- Firebase Firestore habilitado
- Firebase Authentication habilitado
- Firebase Cloud Functions habilitado (opcional, para notificações avançadas)
- Firebase Cloud Messaging habilitado (opcional, para push notifications)

## 🛠️ Instalação

### 1. Configuração do Firebase

1. **Configure o Firebase** no arquivo `firebase-config.js`:
```javascript
const firebaseConfig = {
    apiKey: "sua-api-key",
    authDomain: "seu-projeto.firebaseapp.com",
    projectId: "seu-projeto-id",
    storageBucket: "seu-projeto.appspot.com",
    messagingSenderId: "123456789",
    appId: "seu-app-id"
};
```

2. **Configure as regras do Firestore** para permitir acesso às novas coleções:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Regras existentes para leads e history...
    
    // Regras para agendamentos
    match /appointments/{appointmentId} {
      allow read, write: if request.auth != null;
    }
    
    // Regras para notificações agendadas
    match /scheduledNotifications/{notificationId} {
      allow read, write: if request.auth != null;
    }
    
    // Regras para tokens FCM
    match /fcmTokens/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### 2. Configuração das Cloud Functions (Opcional)

Se desejar usar notificações push avançadas:

1. **Instale o Firebase CLI**:
```bash
npm install -g firebase-tools
```

2. **Inicialize as Functions**:
```bash
cd cloud-functions
npm install
```

3. **Configure as variáveis de ambiente**:
```bash
firebase functions:config:set app.vapid_key="sua-vapid-key"
```

4. **Deploy das Functions**:
```bash
firebase deploy --only functions
```

### 3. Configuração do Service Worker (Para FCM)

1. **Atualize o arquivo `firebase-messaging-sw.js`** com sua configuração do Firebase
2. **Coloque o arquivo na raiz do seu domínio** para que funcione corretamente
3. **Obtenha uma VAPID Key** no console do Firebase (Project Settings > Cloud Messaging)

## 📁 Estrutura de Arquivos

```
crm-project/
├── index.html                 # Página principal com nova aba de agendamentos
├── appointments.css           # Estilos específicos para agendamentos
├── notifications.js           # Sistema de notificações FCM
├── script.js                 # Lógica principal (atualizada com agendamentos)
├── firebase-messaging-sw.js   # Service Worker para FCM
├── test.html                 # Página de testes do sistema
├── cloud-functions/          # Cloud Functions (opcional)
│   ├── index.js             # Funções para notificações automáticas
│   └── package.json         # Dependências das functions
└── README.md                # Este arquivo
```

## 🎯 Como Usar

### 1. Criar um Agendamento

1. Abra o modal de um lead existente
2. Clique na aba "Agendamentos"
3. Clique em "Novo Agendamento"
4. Preencha o título, descrição e data/hora
5. Clique em "Salvar Agendamento"

### 2. Gerenciar Agendamentos

- **Editar**: Clique no botão "Editar" do agendamento
- **Concluir**: Marque como concluído após a reunião
- **Cancelar**: Cancele agendamentos que não acontecerão
- **Excluir**: Remove permanentemente o agendamento

### 3. Receber Notificações

1. **Permita notificações** quando solicitado pelo navegador
2. **Mantenha a aba aberta** para receber notificações em tempo real
3. **Notificações chegam 15 minutos antes** do horário agendado

## 🧪 Testes

Acesse `test.html` para testar as funcionalidades:

- **Teste de Notificações**: Verificar se as notificações funcionam
- **Simulação de Agendamentos**: Criar agendamentos de exemplo
- **Formatação de Datas**: Verificar formatação brasileira
- **Status do Sistema**: Verificar se todos os componentes estão funcionando

## 🔧 Configurações Avançadas

### Personalizar Intervalo de Notificação

No arquivo `script.js`, altere a linha:
```javascript
const in15Minutes = new Date(now.getTime() + 15 * 60 * 1000);
```

### Personalizar Frequência de Verificação

No arquivo `script.js`, altere:
```javascript
setInterval(checkUpcomingAppointments, 5 * 60 * 1000); // 5 minutos
```

### Adicionar Novos Status

1. Atualize o array de status em `appointments.css`
2. Adicione as cores correspondentes
3. Atualize as funções de renderização em `script.js`

## 📊 Estrutura do Banco de Dados

### Coleção `appointments`
```javascript
{
  leadId: "string",           // ID do lead associado
  title: "string",            // Título do compromisso
  description: "string",      // Descrição detalhada
  dateTime: "timestamp",      // Data e hora do agendamento
  status: "string",           // pending, completed, cancelled, missed
  notificationSent: "boolean", // Se a notificação foi enviada
  createdAt: "timestamp",     // Data de criação
  updatedAt: "timestamp"      // Última atualização
}
```

### Coleção `scheduledNotifications` (Cloud Functions)
```javascript
{
  appointmentId: "string",    // ID do agendamento
  leadId: "string",          // ID do lead
  title: "string",           // Título para a notificação
  scheduledTime: "timestamp", // Quando enviar a notificação
  userToken: "string",       // Token FCM do usuário
  sent: "boolean",           // Se foi enviada
  createdAt: "timestamp"     // Data de criação
}
```

## 🐛 Solução de Problemas

### Notificações não aparecem
1. Verifique se as permissões foram concedidas
2. Confirme se o Service Worker está registrado
3. Verifique o console do navegador para erros

### Agendamentos não salvam
1. Verifique a conexão com o Firebase
2. Confirme as regras do Firestore
3. Verifique se o usuário está autenticado

### Cloud Functions não funcionam
1. Verifique se as functions foram deployadas
2. Confirme a configuração das variáveis de ambiente
3. Verifique os logs das functions no console do Firebase

## 📝 Próximos Passos

- [ ] Integração com Google Calendar
- [ ] Notificações por email
- [ ] Agendamentos recorrentes
- [ ] Sincronização com outros calendários
- [ ] Relatórios de agendamentos

## 🤝 Contribuição

Para contribuir com o projeto:

1. Faça um fork do repositório
2. Crie uma branch para sua feature
3. Implemente as mudanças
4. Teste thoroughly
5. Submeta um pull request

## 📞 Suporte

Para dúvidas ou problemas:

1. Verifique a documentação do Firebase
2. Consulte os logs do console do navegador
3. Teste usando a página `test.html`
4. Verifique as configurações do projeto Firebase
