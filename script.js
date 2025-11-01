const usernames = [
    'quietbreeze87', 'Sleepdih232', 'stoneharbor', 'morningshadow', 'windvalleeyy',
    'duskraider24', 'ashentide', 'grayfox67', 'watermelonicetea2', 'darkbrook'
];

function createCard() {
    const card = document.createElement('div');
    card.className = 'card';

    const userInfo = document.createElement('div');
    userInfo.className = 'user-info';

    const avatar = document.createElement('div');
    avatar.className = 'user-avatar';
    avatar.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>';

    const username = document.createElement('div');
    username.className = 'username';
    username.textContent = usernames[Math.floor(Math.random() * usernames.length)];

    const status = document.createElement('div');
    status.className = 'status';
    
    const statusDot = document.createElement('div');
    statusDot.className = 'status-dot operational';
    
    const statusText = document.createElement('span');
    statusText.textContent = 'OPERATIONAL';

    const selfDestruct = document.createElement('div');
    selfDestruct.className = 'self-destruct';
    selfDestruct.textContent = 'SELF-DESTRUCT';

    status.appendChild(statusDot);
    status.appendChild(statusText);
    userInfo.appendChild(avatar);
    userInfo.appendChild(username);
    card.appendChild(userInfo);
    card.appendChild(status);
    card.appendChild(selfDestruct);

    return card;
}

function initializeServer(serverId) {
    const container = document.getElementById(`${serverId}-cards`);
    for (let i = 0; i < 10; i++) {
        container.appendChild(createCard());
    }
}

// Initialize all servers
document.addEventListener('DOMContentLoaded', () => {
    initializeServer('server1');
    initializeServer('server2');
    initializeServer('server3');
});