const express = require('express');
const cors = require('cors');
const fs = require('fs');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 3000;
const SECRET_KEY = 'twoj_super_tajny_klucz_jwt';

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

// Pliki bazy danych
const USERS_FILE = './users.json';
const LOGS_FILE = './logs.json';

// Inicjalizacja plików jeśli nie istnieją
if (!fs.existsSync(USERS_FILE)) fs.writeFileSync(USERS_FILE, JSON.stringify([]));
if (!fs.existsSync(LOGS_FILE)) fs.writeFileSync(LOGS_FILE, JSON.stringify([]));

// Pomocnicze funkcje do odczytu/zapisu
const readData = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const writeData = (file, data) => fs.writeFileSync(file, JSON.stringify(data, null, 2));

// Funkcja obliczająca czas trwania sesji
const calculateSessionDuration = (loginTimeIso, logoutTimeIso) => {
    const loginTime = new Date(loginTimeIso);
    const endTime = logoutTimeIso ? new Date(logoutTimeIso) : new Date();
    const diffMs = endTime - loginTime;

    if (diffMs < 0) return "0s";

    const seconds = Math.floor((diffMs / 1000) % 60);
    const minutes = Math.floor((diffMs / (1000 * 60)) % 60);
    const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    let durationParts = [];
    if (days > 0) durationParts.push(`${days}d`);
    if (hours > 0) durationParts.push(`${hours}h`);
    if (minutes > 0) durationParts.push(`${minutes}m`);
    durationParts.push(`${seconds}s`);

    return durationParts.join(' ');
};

// Middleware do weryfikacji tokenu JWT
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'Brak dostępu' });

    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) return res.status(403).json({ message: 'Nieprawidłowy token' });
        req.user = user;
        next();
    });
};

// ==========================================
// ENDPOINT: STRONA GŁÓWNA (PANEL PODGLĄDU)
// ==========================================
app.get('/', (req, res) => {
    const users = readData(USERS_FILE);
    const logs = readData(LOGS_FILE);

    // 1. Mapowanie i formatowanie logów do tabeli HTML
    const logRowsHtml = logs.slice().reverse().map(log => {
        const isOnline = log.status === 'SUCCESS' && !log.logoutTime;
        const statusBadge = isOnline 
            ? '<span style="color: #2ecc71;">🟢 Aktywny</span>' 
            : '<span style="color: #e74c3c;">🔴 Wylogowany</span>';

        const duration = log.status === 'SUCCESS' 
            ? calculateSessionDuration(log.loginTime, log.logoutTime) 
            : '—';

        const formattedLogin = new Date(log.loginTime).toLocaleString('pl-PL');
        const formattedLogout = log.logoutTime ? new Date(log.logoutTime).toLocaleString('pl-PL') : 'Nadal zalogowany';

        return `
            <tr>
                <td>${log.email}</td>
                <td>${statusBadge}</td>
                <td>${formattedLogin}</td>
                <td>${formattedLogout}</td>
                <td><strong>${duration}</strong></td>
            </tr>
        `;
    }).join('');

    // 2. Widok użytkowników do tabeli HTML (z dodanym licznikiem odwiedzin)
    const userRowsHtml = users.map(u => `
        <tr>
            <td>${u.email}</td>
            <td>${u.id}</td>
            <td>${u.vehicle.make || '—'} ${u.vehicle.model || ''} ${u.vehicle.vin ? `(${u.vin})` : ''}</td>
            <td><strong>${u.visitCount || 0}</strong></td>
        </tr>
    `).join('');

    // Zwracamy nowoczesny panel administratora w HTML
    const htmlView = `
        <!DOCTYPE html>
        <html lang="pl">
        <head>
            <meta charset="UTF-8">
            <title>Panel Podglądu Systemu</title>
            <style>
                body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #f4f7f6; padding: 40px; color: #333; }
                h1 { color: #2c3e50; margin-bottom: 25px; }
                .container { display: flex; flex-direction: column; gap: 30px; }
                .box { background: #fff; padding: 20px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); }
                h2 { border-bottom: 2px solid #eee; padding-bottom: 10px; color: #2c3e50; }
                table { width: 100%; border-collapse: collapse; margin-top: 15px; background: white; }
                th, td { padding: 12px 15px; text-align: left; border-bottom: 1px solid #ddd; }
                th { background-color: #f8f9fa; color: #555; font-weight: 600; }
                tr:hover { background-color: #f1f1f1; }
            </style>
        </head>
        <body>
            <h1>Panel Podglądu Backend'u </h1>
            
            <div class="container">
                <div class="box">
                    <h2>Zarejestrowani Użytkownicy (users.json)</h2>
                    <table>
                        <thead>
                            <tr>
                                <th>E-mail</th>
                                <th>ID użytkownika</th>
                                <th>Pojazd</th>
                                <th>Ilość logowań (odwiedzin)</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${userRowsHtml || '<tr><td colspan="4" style="text-align:center;">Brak użytkowników</td></tr>'}
                        </tbody>
                    </table>
                </div>
                
                <div class="box">
                    <h2>Historia i Status Logowania (logs.json)</h2>
                    <table>
                        <thead>
                            <tr>
                                <th>Użytkownik</th>
                                <th>Status</th>
                                <th>Data zalogowania</th>
                                <th>Data wylogowania</th>
                                <th>Czas trwania sesji</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${logRowsHtml || '<tr><td colspan="5" style="text-align:center;">Brak logów</td></tr>'}
                        </tbody>
                    </table>
                </div>
            </div>
        </body>
        </html>
    `;

    res.send(htmlView);
});

// ==========================================
// API: REJESTRACJA
// ==========================================
app.post('/api/register', (req, res) => {
    const { email, password } = req.body;
    const users = readData(USERS_FILE);

    if (users.find(u => u.email === email)) {
        return res.status(400).json({ message: 'Użytkownik z tym e-mailem już istnieje.' });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);
    const newUser = {
        id: Date.now().toString(),
        email,
        password: hashedPassword,
        vehicle: { vin: '', make: '', model: '' },
        visitCount: 0 // Inicjalizacja licznika wartością 0
    };

    users.push(newUser);
    writeData(USERS_FILE, users);
    res.status(201).json({ message: 'Rejestracja zakończona sukcesem!' });
});

// ==========================================
// API: LOGOWANIE
// ==========================================
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    const users = readData(USERS_FILE);
    const user = users.find(u => u.email === email);

    if (!user || !bcrypt.compareSync(password, user.password)) {
        return res.status(401).json({ message: 'Nieprawidłowy e-mail lub hasło.' });
    }

    // Zwiększanie licznika odwiedzin konkretnego użytkownika
    user.visitCount = (user.visitCount || 0) + 1;
    writeData(USERS_FILE, users);

    const token = jwt.sign({ id: user.id, email: user.email }, SECRET_KEY, { expiresIn: '24h' });
    
    const logs = readData(LOGS_FILE);
    logs.push({
        userId: user.id,
        email: user.email,
        loginTime: new Date().toISOString(),
        logoutTime: null,
        status: 'SUCCESS'
    });
    writeData(LOGS_FILE, logs);

    res.json({ token, user: { email: user.email, vehicle: user.vehicle, visitCount: user.visitCount } });
});

// ==========================================
// API: WYLOGOWANIE
// ==========================================
app.post('/api/logout', authenticateToken, (req, res) => {
    const logs = readData(LOGS_FILE);
    
    const activeLog = logs.slice().reverse().find(log => log.userId === req.user.id && log.status === 'SUCCESS' && !log.logoutTime);
    
    if (activeLog) {
        activeLog.logoutTime = new Date().toISOString();
        writeData(LOGS_FILE, logs);
        return res.json({ message: 'Wylogowano pomyślnie na serwerze' });
    }

    res.status(400).json({ message: 'Nie znaleziono aktywnej sesji do zamknięcia' });
});

// ==========================================
// API: AKTUALIZACJA POJAZDU
// ==========================================
app.post('/api/vehicle', authenticateToken, (req, res) => {
    const { vin, make, model } = req.body;
    const users = readData(USERS_FILE);
    const userIndex = users.findIndex(u => u.id === req.user.id);

    if (userIndex === -1) return res.status(404).json({ message: 'Nie znaleziono użytkownika' });

    users[userIndex].vehicle = { vin, make, model };
    writeData(USERS_FILE, users);

    res.json({ message: 'Dane pojazdu zostały zapisane!', vehicle: users[userIndex].vehicle });
});

// ==========================================
// API: POBIERANIE DANYCH PROFILU
// ==========================================
app.get('/api/me', authenticateToken, (req, res) => {
    const users = readData(USERS_FILE);
    const user = users.find(u => u.id === req.user.id);
    if (!user) return res.status(404).json({ message: 'Nie znaleziono użytkownika' });
    
    res.json({ email: user.email, vehicle: user.vehicle, visitCount: user.visitCount || 0 });
});

app.listen(PORT, () => console.log(`Backend działa na http://localhost:${PORT}`));