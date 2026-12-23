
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
    ws.send("Félicitation, tu es arrivé jusqu'ici, profite de ce code : '! }:{ +% #o-[;% ;"(;;%{, %; !;;%=$ := =o:'%!: [o};");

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
