const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

const PORT = 3001;

// Serwowanie plików statycznych
app.use(express.static(path.join(__dirname, 'public')));

// Główna strona - zwykły czat
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Strona admina
app.get('/admin.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

// Przechowywanie wiadomości w pamięci serwera
let messages = [];

// Socket.io - obsługa połączeń
io.on('connection', (socket) => {
    console.log('Użytkownik połączony:', socket.id);

    // Wysyłanie historii wiadomości po połączeniu
    socket.emit('message_history', messages);

    // Odbieranie wiadomości od zwykłego użytkownika
    socket.on('user_message', (data) => {
        const message = {
            id: Date.now(),
            text: data.text,
            sender: 'user',
            timestamp: new Date().toLocaleTimeString()
        };
        messages.push(message);
        
        // Wysyłanie do wszystkich (admin i użytkownicy)
        io.emit('new_message', message);
    });

    // Odbieranie wiadomości od admina
    socket.on('admin_message', (data) => {
        const message = {
            id: Date.now(),
            text: data.text,
            sender: 'admin',
            timestamp: new Date().toLocaleTimeString()
        };
        messages.push(message);
        
        // Wysyłanie do wszystkich
        io.emit('new_message', message);
    });

    socket.on('disconnect', () => {
        console.log('Użytkownik rozłączony:', socket.id);
    });
});

server.listen(PORT, () => {
    console.log(`Serwer działa na http://localhost:${PORT}`);
    console.log(`Czat użytkowników: http://localhost:${PORT}`);
    console.log(`Panel admina: http://localhost:${PORT}/admin.html`);
});
