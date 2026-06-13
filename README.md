# Prosty Czat z Backendem

Prosta aplikacja czatu z komunikacją w czasie rzeczywistym. Wszystkie mechaniki są po stronie serwera dla bezpieczeństwa.

## Struktura projektu

```
testy/
├── server.js          # Backend serwera z Socket.io
├── package.json       # Zależności projektu
├── public/
│   ├── index.html     # Czat dla zwykłych użytkowników
│   └── admin.html     # Panel admina
└── README.md          # Ten plik
```

## Jak uruchomić

### 1. Zainstaluj Node.js

Pobierz i zainstaluj Node.js z: https://nodejs.org/

### 2. Zainstaluj zależności

Otwórz terminal w folderze projektu i uruchom:

```bash
npm install
```

### 3. Uruchom serwer

```bash
npm start
```

Serwer uruchomi się na porcie 3001.

### 4. Otwórz przeglądarkę

- **Dla zwykłych użytkowników:** http://localhost:3001
- **Dla admina:** http://localhost:3001/admin.html

## Bezpieczeństwo

- Wszystkie wiadomości są przechowywane i przetwarzane na serwerze
- Frontend tylko wyświetla wiadomości - nie ma możliwości manipulacji logiki
- Zabezpieczenie przed XSS atakami (escape HTML)
- Użytkownicy nie mogą bezpośrednio modyfikować danych na serwerze przez HTML

## Jak to działa

1. Użytkownik łączy się przez WebSocket (Socket.io)
2. Wysyła wiadomość do serwera
3. Serwer zapisuje wiadomość w pamięci
4. Serwer rozsyła wiadomość do wszystkich połączonych użytkowników
5. Admin i zwykli użytkownicy widzą te same wiadomości w czasie rzeczywistym

## Funkcje

- Komunikacja w czasie rzeczywistym
- Historia wiadomości (ładowana przy połączeniu)
- Rozróżnienie między wiadomościami admina i użytkownika
- Znaczniki czasu dla każdej wiadomości
- Responsywny design
