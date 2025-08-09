const express = require('express');
const http = require('http');
const { Server } = require("socket.io");
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

const celebrityPairs = [
    // === MÜZİK DÜNYASI ===
    // Yeni Nesil & Gündemdeki Müzisyenler (Rap, Pop)
    ["Lvbel C5", "Çakal"],
    ["Uzi", "Reckol"],
    ["Sefo", "Murda"],
    ["Blok3", "Motive"],
    ["Heijan", "Muti"],
    ["Semincenk", "Can Koç"],
    ["Mero", "Ezhel"],
    ["Gazapizm", "Ceza"],
    ["Sagopa Kajmer", "Killa Hakan"],
    ["Norm Ender", "Ben Fero"],
    ["Güneş", "Lil Zey"],
    ["Mert Demir", "Mabel Matiz"],
    ["Köfn", "Madrigal"], // Gruplar
    ["Can Ozan", "Emir Can İğrek"],
    ["Irmak Arıcı", "Tuğçe Kandemir"],

    // Popüler Pop Müzik Sanatçıları
    ["Edis", "Buray"],
    ["Tarkan", "Murat Boz"],
    ["Mustafa Sandal", "Kenan Doğulu"],
    ["Serdar Ortaç", "Sinan Akçıl"],
    ["Yalın", "Gökhan Özen"],
    ["Oğuzhan Koç", "Murat Dalkılıç"],
    ["Aleyna Tilki", "Zeynep Bastık"],
    ["Gülşen", "Hande Yener"],
    ["Demet Akalın", "Bengü"],
    ["Sıla", "Göksel"],
    ["Melek Mosso", "Melike Şahin"],
    ["Simge Sağın", "Merve Özbey"],
    ["İrem Derici", "Aynur Aydın"],
    ["Hadise", "Ebru Yaşar"],

    // Arabesk ve Fantezi Müziğin Efsaneleri
    ["Müslüm Gürses", "Ferdi Tayfur"],
    ["İbrahim Tatlıses", "Orhan Gencebay"],
    ["Hakan Altun", "Serkan Kaya"],
    ["Ebru Gündeş", "Sibel Can"],
    ["Cengiz Kurtoğlu", "Ümit Besen"],
    ["Yıldız Tilbe", "Işın Karaca"],
    ["Mahsun Kırmızıgül", "Özcan Deniz"],
    ["Alişan", "Ceylan"],

    // Rock ve Alternatif Müzik
    ["Teoman", "Haluk Levent"],
    ["Duman", "Mor ve Ötesi"],
    ["Manga", "Athena"],
    ["Can Bonomo", "Hayko Cepkin"],
    ["Adamlar", "Büyük Ev Ablukada"],
    ["Yüzyüzeyken Konuşuruz", "Dolu Kadehi Ters Tut"],
    ["Erkin Koray", "Barış Akarsu"],
    
    // Müzik Dünyasının Duayenleri
    ["Sezen Aksu", "Sertab Erener"],
    ["Ajda Pekkan", "Nilüfer"],
    ["Barış Manço", "Cem Karaca"],
    ["MFÖ", "Yeni Türkü"],
    ["Kayahan", "Fikret Kızılok"],
    
    // === FUTBOL DÜNYASI ===
    // Güncel ve Popüler Futbolcular
    ["Arda Güler", "Can Uzun"],
    ["Hakan Çalhanoğlu", "Kerem Demirbay"],
    ["Kerem Aktürkoğlu", "Barış Alper Yılmaz"],
    ["İrfan Can Kahveci", "Yusuf Yazıcı"],
    ["Ferdi Kadıoğlu", "İsmail Yüksek"],
    ["Abdülkerim Bardakcı", "Kaan Ayhan"],
    ["Cenk Tosun", "Semih Kılıçsoy"],
    ["Cengiz Ünder", "Yunus Akgün"],
    ["Orkun Kökçü", "Salih Özcan"],
    ["Mert Hakan Yandaş", "Taylan Antalyalı"],

    // Süper Lig Popüler Yabancılar
    ["Fernando Muslera", "Uğurcan Çakır"],
    ["Mauro Icardi", "Edin Dzeko"],
    ["Dries Mertens", "Sebastian Szymanski"],
    ["Gedson Fernandes", "Fred"],
    ["Dusan Tadic", "Hakim Ziyech"],
    ["Altay Bayındır", "Dominik Livaković"],
    ["Vincent Aboubakar", "Michy Batshuayi"],

    // Efsane Futbolcular (Yerli)
    ["Sergen Yalçın", "Yusuf Şimşek"],
    ["Rüştü Reçber", "Volkan Demirel"],
    ["Hakan Şükür", "Burak Yılmaz"],
    ["Arda Turan", "Emre Belözoğlu"],
    ["Bülent Korkmaz", "Alpay Özalan"],
    ["Ümit Davala", "Hasan Şaş"],
    ["Tuncay Şanlı", "Nihat Kahveci"],
    ["İlhan Mansız", "Pascal Nouma"],
    ["Tugay Kerimoğlu", "Okan Buruk"],
    
    // Efsane Futbolcular (Yabancı)
    ["Alex de Souza", "Gheorghe Hagi"],
    ["Ricardo Quaresma", "Guti Hernández"],
    ["Didier Drogba", "Mario Jardel"],
    ["Roberto Carlos", "Gökhan Gönül"],
    ["Felipe Melo", "Selçuk İnan"],
    ["Atiba Hutchinson", "Josef de Souza"],
    ["Mario Gomez", "Demba Ba"],
    ["Pierre van Hooijdonk", "Dirk Kuyt"],

    // Teknik Direktörler ve Yorumcular
    ["Fatih Terim", "Mustafa Denizli"],
    ["Sergen Yalçın", "Yılmaz Vural"],
    ["Okan Buruk", "Abdullah Avcı"],
    ["Vincenzo Montella", "Şenol Güneş"],
    ["Rıdvan Dilmen", "Erman Toroğlu"],
    ["Güntekin Onay", "Murat Kosova"],

    // === SİNEMA & DİZİ DÜNYASI ===
    // Popüler Oyuncular (Kadın)
    ["Hande Erçel", "Demet Özdemir"],
    ["Serenay Sarıkaya", "Fahriye Evcen"],
    ["Afra Saraçoğlu", "Sıla Türkoğlu"],
    ["Beren Saat", "Tuba Büyüküstün"],
    ["Hazal Kaya", "Alina Boz"],
    ["Pınar Deniz", "Cemre Baysel"],
    ["Burcu Biricik", "Aslı Enver"],
    ["Özge Özpirinçci", "Gupse Özay"],
    ["Elçin Sangu", "Melisa Şenolsun"],
    ["Ayça Ayşin Turan", "Özge Gürel"],
    ["Miray Daner", "Su Burcu Yazgı Coşkun"],
    ["Mine Tugay", "Gökçe Bahadır"],
    ["Eda Ece", "Şevval Sam"],
    ["Melis Sezen", "Büşra Develi"],
    ["Hafsanur Sancaktutan", "Deniz Baysal"],
    ["Birce Akalay", "Nur Fettahoğlu"],
    ["Evrim Alasya", "Ceren Karakoç"],
    ["Damla Sönmez", "Aslıhan Gürbüz"],
    ["Ezgi Mola", "Aylin Kontente"],

    // Popüler Oyuncular (Erkek)
    ["Kıvanç Tatlıtuğ", "Çağatay Ulusoy"],
    ["Kenan İmirzalıoğlu", "Burak Özçivit"],
    ["Mert Ramazan Demir", "Kubilay Aka"],
    ["Aras Bulut İynemli", "Can Yaman"],
    ["Engin Akyürek", "İlker Kaleli"],
    ["Barış Arduç", "Alp Navruz"],
    ["Salih Bademci", "Metin Akdülger"],
    ["Uraz Kaygılaroğlu", "Onur Tuna"],
    ["Kerem Bürsin", "Serkan Çayoğlu"],
    ["Çağlar Ertuğrul", "Deniz Can Aktaş"],
    ["Doğukan Güngör", "Barış Kılıç"],
    ["Kaan Urgancıoğlu", "Yiğit Özşener"],
    ["Buğra Gülsoy", "Serhat Teoman"],

    // Usta Oyuncular ve Yeşilçam
    ["Türkan Şoray", "Filiz Akın"],
    ["Fatma Girik", "Hülya Koçyiğit"],
    ["Gülşen Bubikoğlu", "Necla Nazır"],
    ["Kadir İnanır", "Ediz Hun"],
    ["Cüneyt Arkın", "Kartal Tibet"],
    ["Kemal Sunal", "Halit Akçatepe"],
    ["Şener Şen", "Ayşen Gruda"],
    ["Sadri Alışık", "Çolpan İlhan"],
    ["Ahmet Mümtaz Taylan", "Haluk Bilginer"],

    // === EKRAN & İNTERNET DÜNYASI ===
    // Komedyenler
    ["Cem Yılmaz", "Ata Demirer"],
    ["Şahan Gökbakar", "Tolga Çevik"],
    ["Yılmaz Erdoğan", "Demet Akbağ"],
    ["Engin Günaydın", "Binnur Kaya"],
    
    // Sunucular ve TV Yüzleri
    ["Beyazıt Öztürk", "Acun Ilıcalı"],
    ["Müge Anlı", "Esra Erol"],
    ["İbrahim Selim", "Kaan Sekban"],
    
    // Twitch Yayıncıları
    ["Jahrein (Ahmet Sonuç)", "Elraenn (Tuğkan Gönültaş)"],
    ["Pqueen (Pelin Baynazoğlu)", "Kendine Müzisyen (Kemal Can Parlak)"],
    ["wtcN (Ferit Karakaya)", "Mithrain (Cem Karakoç)"],
    ["Levo (Mustafa Keloğlu)", "Elwind (Kaan Atıcı)"],
    ["Zade (Furkan Civan)", "Hype (Gökay Eser)"],
    ["Anna Deniz", "Miafitz (Gözde Demiral)"],
    ["Tuğkan 'Elraenn' Gönültaş", "Grimnax (Umut Atlı)"],
    
    // YouTuber'lar (Eğlence)
    ["Enes Batur", "Orkun Işıtmak"],
    ["Reynmen (Yusuf Aktaş)", "Berkcan Güven"],
    ["Kafalar (Atakan, Fatih, Bilal)", "Alper Rende"],
    ["Ali Biçim", "Mesut Can Tomay"],
    ["Deli Mi Ne? (Fester Abdü)", "Fırat Sobutay (OHA Diyorum)"],
    ["Meryem Can", "Başak Karahan"],
    ["Aykut Elmas", "Halil İbrahim Göker"],
    
    // YouTuber'lar (Bilgi & Kültür)
    ["Barış Özcan", "Ruhi Çenet"],
    ["Evrim Ağacı (Çağrı Mert Bakırcı)", "Ayhan Tarakcı"],
    ["Videoyun (Can Sungur)", "Orhun Kayaalp"],
    ["Mendebur Lemur", "Efe Aydal"],
    
    // Instagram & TikTok Fenomenleri
    ["Danla Bilic", "Duygu Özaslan"],
    ["Cemre Solmaz", "Yaren Alaca"],
    ["Cellat36 (Özgür Deniz)", "Berke Juan"],
    ["Şeyma Subaşı", "Rachel Araz"],
    ["Uzun Makarna (Özkan Sağın)", "Sıla Dündar"],
];

const games = {};
const PORT = process.env.PORT || 3000;
const RECONNECT_TIMEOUT = 30000; // 30 saniye
const playerDisconnectTimers = {}; // Oyuncuların bağlantı kesme zamanlayıcılarını tutacak obje

function handlePlayerLeave(socketId, roomId) {
    const game = games[roomId];
    if (!game) return;
    const playerIndex = game.players.findIndex(player => player.id === socketId);
    if (playerIndex !== -1) {
        // Oyuncunun hemen silinmesi yerine, bir zamanlayıcı başlat
        playerDisconnectTimers[socketId] = setTimeout(() => {
            // Zamanlayıcı sona erdiğinde oyuncuyu sil
            const playerToKick = game.players.find(p => p.id === socketId);
            if (playerToKick) {
                game.players.splice(playerIndex, 1);
                io.to(roomId).emit('user-disconnected', socketId);
                if (game.players.length === 0) {
                    delete games[roomId];
                } else if (game.gameState !== 'lobby' && game.players.length < 3) {
                    io.to(roomId).emit('gameCancelled', 'Yeterli oyuncu kalmadığı için oyun iptal edildi.');
                    delete games[roomId];
                } else {
                    io.to(roomId).emit('updateGameData', game);
                }
            }
            delete playerDisconnectTimers[socketId];
        }, RECONNECT_TIMEOUT);
        
        // Diğer oyunculara geçici bağlantı kesilmesi hakkında bilgi ver
        io.to(roomId).emit('playerTemporarilyDisconnected', { socketId, playerName: game.players[playerIndex].name });
    }
}

function getUnusedCelebrityPair(game) {
    if (game.usedCelebrityPairs && game.usedCelebrityPairs.length === celebrityPairs.length) {
        game.usedCelebrityPairs = [];
    }
    
    const availablePairs = celebrityPairs.filter(pair => !game.usedCelebrityPairs.some(usedPair => usedPair[0] === pair[0] && usedPair[1] === pair[1]));
    
    if (availablePairs.length === 0) {
        return null;
    }
    
    const randomIndex = Math.floor(Math.random() * availablePairs.length);
    const selectedPair = availablePairs[randomIndex];
    
    game.usedCelebrityPairs.push(selectedPair);
    
    return selectedPair;
}

io.on('connection', (socket) => {
    // --- Yeni: Oyuncunun yeniden bağlanma isteğini yönetme ---
    socket.on('rejoinRoom', ({ roomId, playerId }) => {
        const game = games[roomId];
        if (!game) {
            return socket.emit('errorMessage', 'Oda bulunamadı veya sona erdi.');
        }

        const existingPlayer = game.players.find(p => p.playerId === playerId);
        if (existingPlayer) {
            // Eski bağlantı için zamanlayıcı varsa iptal et
            clearTimeout(playerDisconnectTimers[existingPlayer.id]);
            delete playerDisconnectTimers[existingPlayer.id];

            // Oyuncunun socket ID'sini güncelle
            existingPlayer.id = socket.id;
            socket.join(roomId);
            socket.emit('joinedRoom', { roomId, playerId: existingPlayer.playerId });
            io.to(roomId).emit('updateGameData', game);
            console.log(`Oyuncu ${existingPlayer.name} odaya yeniden katıldı.`);
        } else {
            socket.emit('errorMessage', 'Oyun bilgisi bulunamadı, yeniden bağlanılamadı.');
        }
    });

    socket.on('createRoom', ({ playerName, avatar, playerLimit, winScore }) => {
        const roomId = Math.floor(1000 + Math.random() * 9000).toString();
        socket.join(roomId);
        const playerId = Date.now().toString(36) + Math.random().toString(36).substr(2);
        games[roomId] = {
            players: [{ id: socket.id, name: playerName, avatar: avatar, score: 0, playerId: playerId }],
            gameState: 'lobby',
            currentRound: 0,
            playerLimit: parseInt(playerLimit),
            winScore: parseInt(winScore),
            votes: {},
            usedCelebrityPairs: []
        };
        socket.emit('roomCreated', { roomId, playerId });
        io.to(roomId).emit('updateGameData', games[roomId]);
    });

    socket.on('joinRoom', ({ roomId, playerName, avatar }) => {
        const game = games[roomId];
        if (!game) {
            return socket.emit('errorMessage', 'Oda bulunamadı!');
        }
        if (game.players.length >= game.playerLimit) {
            return socket.emit('errorMessage', 'Oda dolu!');
        }
        if (game.gameState !== 'lobby') {
            return socket.emit('errorMessage', 'Oyun zaten başlamış!');
        }
        const existingPlayers = game.players.map(p => ({ id: p.id }));
        const playerId = Date.now().toString(36) + Math.random().toString(36).substr(2);
        game.players.push({ id: socket.id, name: playerName, avatar: avatar, score: 0, playerId: playerId });
        socket.join(roomId);
        socket.emit('all users', existingPlayers);
        socket.emit('joinedRoom', { roomId, playerId });
        io.to(roomId).emit('updateGameData', game);
    });

    socket.on('startRound', (roomId) => {
        const game = games[roomId];
        const playerWhoStarted = game.players.find(p => p.id === socket.id);
        if (game && playerWhoStarted && game.players[0].id === socket.id && (game.gameState === 'lobby' || game.gameState === 'round_end')) {
            if (game.players.length < 3) return socket.emit('errorMessage', 'Oyunu başlatmak için en az 3 oyuncu gerekir!');
            game.gameState = 'playing';
            game.currentRound += 1;
            game.votes = {};
            
            const randomPair = getUnusedCelebrityPair(game);
            
            if (!randomPair) {
                io.to(roomId).emit('gameCancelled', 'Tüm ünlü çiftleri kullanıldı. Oyun sona erdi.');
                delete games[roomId];
                return;
            }
            
            game.celebrityPair = randomPair;
            const shuffledPlayers = [...game.players].sort(() => 0.5 - Math.random());
            const minorityPlayer = shuffledPlayers[0];
            game.minorityPlayerId = minorityPlayer.id;
            shuffledPlayers.forEach(player => {
                const isMinority = player.id === minorityPlayer.id;
                io.to(player.id).emit('roundStarted', { celebrity: isMinority ? randomPair[1] : randomPair[0], round: game.currentRound });
            });
            io.to(roomId).emit('updateGameData', game);
        }
    });

    socket.on('playerVote', ({ roomId, votedPlayerId }) => {
        const game = games[roomId];
        if (!game || !game.votes || game.votes[socket.id]) return;
        game.votes[socket.id] = votedPlayerId;
        io.to(roomId).emit('updateGameData', game);
        if (Object.keys(game.votes).length === game.players.length) {
            calculateRoundResults(roomId);
        }
    });

    socket.on("sending signal", payload => {
        io.to(payload.userToSignal).emit('user joined', { signal: payload.signal, callerID: payload.callerID });
    });

    socket.on("returning signal", payload => {
        io.to(payload.callerID).emit('receiving returned signal', { signal: payload.signal, id: socket.id });
    });

    socket.on('leaveRoom', ({ roomId }) => {
        socket.leave(roomId);
        handlePlayerLeave(socket.id, roomId);
    });

    socket.on('closeRoom', ({ roomId }) => {
        const game = games[roomId];
        if (game && game.players.length > 0 && game.players[0].id === socket.id) {
            socket.to(roomId).emit('roomClosed', 'Oda, sahip tarafından kapatıldı.');
            delete games[roomId];
        }
    });

    socket.on('disconnect', () => {
        let playerRoomId = null;
        for (const roomId in games) {
            const player = games[roomId].players.find(p => p.id === socket.id);
            if (player) {
                playerRoomId = roomId;
                break;
            }
        }
        if (playerRoomId) {
            handlePlayerLeave(socket.id, playerRoomId);
        }
    });
});

function calculateRoundResults(roomId) {
    const game = games[roomId];
    if (!game) return;
    const voteCounts = {};
    Object.values(game.votes).forEach(votedId => { voteCounts[votedId] = (voteCounts[votedId] || 0) + 1; });
    let mostVotedId = null;
    let maxVotes = 0;
    Object.entries(voteCounts).forEach(([userId, count]) => {
        if (count > maxVotes) {
            maxVotes = count;
            mostVotedId = userId;
        } else if (count === maxVotes) {
            mostVotedId = null; // Berabere durumunda oylama başarısız olur
        }
    });
    
    const playersWithMaxVotes = Object.keys(voteCounts).filter(id => voteCounts[id] === maxVotes);
    const minorityPlayer = game.players.find(p => p.id === game.minorityPlayerId);
    let roundResultData = {};
    
    if (playersWithMaxVotes.length !== 1) {
        minorityPlayer.score += 10;
        roundResultData = { roundWinner: 'minority', minorityPlayer, votedPlayer: null, celebrityPair: game.celebrityPair };
    } else {
        const votedPlayer = game.players.find(p => p.id === mostVotedId);
        if (mostVotedId === game.minorityPlayerId) {
            game.players.forEach(p => { if (p.id !== game.minorityPlayerId) p.score += 10; });
            roundResultData = { roundWinner: 'majority', minorityPlayer, votedPlayer, celebrityPair: game.celebrityPair };
        } else {
            minorityPlayer.score += 10;
            roundResultData = { roundWinner: 'minority', minorityPlayer, votedPlayer, celebrityPair: game.celebrityPair };
        }
    }
    game.gameState = 'round_end';
    io.to(roomId).emit('roundEnd', roundResultData);
    io.to(roomId).emit('updateGameData', game);
    
    const winner = game.players.find(p => p.score >= game.winScore);
    if (winner) {
        io.to(roomId).emit('gameOver', { winner: winner });
        delete games[roomId];
    }
}

server.listen(PORT, () => { console.log(`Sunucu http://localhost:${PORT} adresinde çalışıyor...`); });