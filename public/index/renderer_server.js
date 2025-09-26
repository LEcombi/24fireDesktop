// Hilfsfunktionen für Formatierung
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('de-DE', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    });
}

function formatPrice(price) {
    return `${price.toFixed(2)} €`;
}

function getServiceIcon(type) {
    const icons = {
        'WEBSPACE': 'webspace',
        'KVM': 'kvm',
        'DOMAIN': 'domain'
    };
    return icons[type] || 'webspace';
}

function getServiceDisplayName(type) {
    const names = {
        'WEBSPACE': 'Webspace',
        'KVM': 'KVM Server',
        'DOMAIN': 'Domain'
    };
    return names[type] || type;
}

function createServerCard(server, type) {
    const card = document.createElement('div');
    card.className = `server-card ${type.toLowerCase()}`;
    
    let additionalDetails = '';
    
    // Zusätzliche Details je nach Service-Typ
    if (server.username || server.email) {
        if (server.username) {
            additionalDetails += `
                <div class="detail-row">
                    <span class="detail-label">Benutzername:</span>
                    <span class="detail-value username">${server.username}</span>
                </div>`;
        }
        if (server.email) {
            additionalDetails += `
                <div class="detail-row">
                    <span class="detail-label">E-Mail:</span>
                    <span class="detail-value email">${server.email}</span>
                </div>`;
        }
    }
    
    if (server.target) {
        additionalDetails += `
            <div class="detail-row">
                <span class="detail-label">Ziel:</span>
                <span class="detail-value target">${server.target}</span>
            </div>`;
    }
    
    card.innerHTML = `
        <div class="server-header">
            <h3 class="server-name">${server.name}</h3>
            <span class="server-type">${getServiceDisplayName(type)}</span>
        </div>
        <div class="server-details">
            <div class="detail-row">
                <span class="detail-label">Kaufdatum:</span>
                <span class="detail-value">${formatDate(server.accounting.buy_date)}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Kaufpreis:</span>
                <span class="detail-value price">${formatPrice(server.accounting.buy_price)}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Verlängerung:</span>
                <span class="detail-value renew-date">${formatDate(server.accounting.renew_date)}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Verlängerungspreis:</span>
                <span class="detail-value price">${formatPrice(server.accounting.renew_price)}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Intervall:</span>
                <span class="detail-value">${server.accounting.renew_interval} Tage</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Auto-Verlängerung:</span>
                <span class="detail-value">
                    <span class="auto-renew ${server.accounting.auto_renew ? 'enabled' : 'disabled'}">
                        ${server.accounting.auto_renew ? '✓ Aktiviert' : '✗ Deaktiviert'}
                    </span>
                </span>
            </div>
            ${additionalDetails}
        </div>
    `;
    
    return card;
}

function renderServers(services) {
    const container = document.getElementById('servers-container');
    const loadingIndicator = document.getElementById('loading-indicator');
    
    if (!container) return;
    
    // Loading-Indikator ausblenden
    if (loadingIndicator) {
        loadingIndicator.style.display = 'none';
    }
    
    // Container leeren
    container.innerHTML = '';
    
    if (!services || Object.keys(services).length === 0) {
        container.innerHTML = `
            <div class="loading-indicator">
                Keine Server-Daten verfügbar.
            </div>
        `;
        return;
    }
    
    // Alle Server in einem Grid nebeneinander anzeigen
    const allServersContainer = document.createElement('div');
    allServersContainer.className = 'all-servers-container';
    
    // Alle Server aus allen Service-Typen sammeln
    Object.entries(services).forEach(([serviceType, serverList]) => {
        if (serverList && serverList.length > 0) {
            serverList.forEach(server => {
                const card = createServerCard(server, serviceType);
                allServersContainer.appendChild(card);
            });
        }
    });
    
    container.appendChild(allServersContainer);
}

// use the api to get the user server data
window.api.getServerData(data => {
    // extract the services from the data
    const servicesObj = data?.data?.services;
    const services = servicesObj && typeof servicesObj === 'object'
        ? Object.values(servicesObj).flat()
        : [];
    // count the total services
    const totalServices = services.length;
    // display the total services
    const totalServicesElem = document.getElementById('total-services-additions');
    if (totalServicesElem) {
        totalServicesElem.textContent = `Total Services: ${totalServices}`;
    }
    const KvmServer = data?.data?.services?.KVM || [];
    const Webspace = data?.data?.services?.WEBSPACE || [];
    const Domains = data?.data?.services?.DOMAIN || [];
    // display the KVM Server count
    const kvmServerElem = document.getElementById('kvm-server');
    if (kvmServerElem) {
        kvmServerElem.textContent = `KVM Server: ${KvmServer.length}`;
    }
    // display the Webspace count
    const webspaceElem = document.getElementById('webspace');
    if (webspaceElem) {
        webspaceElem.textContent = `Webspace: ${Webspace.length}`;
    }
    // display the Domains count
    const domainsElem = document.getElementById('domains');
    if (domainsElem) {
        domainsElem.textContent = `Domains: ${Domains.length}`;
    }
    
    // Server im main-content anzeigen
    renderServers(data?.data?.services);
});