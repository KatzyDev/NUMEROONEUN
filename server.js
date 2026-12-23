
const WebSocket = require('ws');

const PORT = 3000;

const server = new WebSocket.Server({
    port: PORT
});

console.log(`Serveur WebSocket lancé sur le port ${PORT}`);

server.on('connection', (ws, req) => {
    console.log('Nouvelle connexion WebSocket !');
    console.log('IP :', req.socket.remoteAddress);

    // Message envoyé automatiquement au client
    ws.send('Bienvenue ! Vous êtes connecté au serveur WebSocket.');

    ws.on('message', (message) => {
        console.log('Message reçu :', message.toString());
    });

    ws.on('close', () => {
        console.log('Client déconnecté.');
    });

    ws.on('error', (error) => {
        console.error('Erreur WebSocket :', error.message);
    });
});
