class UlarTangga {
    constructor() {
        this.boardSize = 26;
        this.currentPlayer = 1;
        this.players = {
            1: { position: 0, element: null, skipNextTurn: false },
            2: { position: 0, element: null, skipNextTurn: false },
            3: { position: 0, element: null, skipNextTurn: false },
            4: { position: 0, element: null, skipNextTurn: false }
        };
        this.isRolling = false;
        
        // Define ladders (bottom: top) for 26-cell board
        this.ladders = {
            2: 12,
            5: 15,
            8: 17,
            10: 19
        };
        
        // Define snakes (head: tail) for 26-cell board
        this.snakes = {
            15: 3,
            18: 6,
            25: 22,
            14: 16
        };
        
        // Initialize quiz cards system
        this.quizCards = [
            {
                id: 1,
                question: "SAMPAH ORGANIK, adalah sampah yang berasal dari makhluk hidup. Bisakah anda menyebutkan 5 Contoh sampah Organik ?",
                used: false
            },
            {
                id: 2,
                question: "SAMPAH ANORGANIK, adalah sampah yang berasal dari bahan-bahan non-alami atau buatan manusia yang sangat sulit terurai secara alami. Dapatkah anda menyebutkan 5 Contoh sampah Anorganik ?",
                used: false
            },
            {
                id: 3,
                question: "Tunjuk salah satu teman anda untuk membacakan informasi ini :\n\nBOTOL PLASTIK\nSatu botol plastik butuh 450 tahun untuk terurai.\nTapi kalau kamu daur ulang satu saja, itu bisa menghemat energi cukup untuk menyalakan bola lampu selama 3 jam!",
                used: false
            },
            {
                id: 4,
                question: "SAMPAH B3: adalah singkatan dari Bahan Berbahaya & Beracun\nsifat dan konsentrasinya berbahaya dan beracun, baik langsung maupun tidak langsung, dapat merusak atau mencemarkan lingkungan hidup atau membahayakan kesehatan manusia.\nBisakah anda menyebutkan contohnya?",
                used: false
            },
            {
                id: 5,
                question: "Sebutkan dua (2) contoh sederhana yang bisa kamu lakukan di rumah untuk membantu menghemat air bersih?",
                used: false
            },
            {
                id: 6,
                question: "Botol air minum plastik yang sudah kosong sebaiknya jangan langsung dibuang. Berikan Dua (2) ide bagaimana kita bisa menggunakan kembali (reuse) botol kosong itu di rumah.",
                used: false
            },
            {
                id: 7,
                question: "Sebutkan 3 Cara Bagaimana cara kita menghemat listrik di rumah?",
                used: false
            },
            {
                id: 8,
                question: "PEMANASAN GLOBAL: Sebutkan 3 penyebab utama pemanasan global yang bisa kita kurangi dalam kehidupan sehari-hari!",
                used: false
            },
            {
                id: 9,
                question: "FAKTA MENARIK!\nTahukah kamu? Satu pohon dewasa dapat menghasilkan oksigen untuk 2 orang selama 1 tahun penuh!\nSebutkan 2 manfaat lain dari menanam pohon untuk lingkungan!",
                used: false
            },
            {
                id: 10,
                question: "TRANSPORTASI RAMAH LINGKUNGAN: Sebutkan 3 jenis transportasi yang tidak menghasilkan polusi udara!",
                used: false
            },
            {
                id: 11,
                question: "KOMPOS: Apa itu kompos dan sebutkan 3 bahan dapur yang bisa dijadikan kompos!",
                used: false
            },
            {
                id: 12,
                question: "KANTONG PLASTIK vs KANTONG KAIN:\nKantong plastik butuh 500-1000 tahun untuk terurai!\nSebutkan 2 keuntungan menggunakan kantong kain dibanding kantong plastik!",
                used: false
            },
            {
                id: 13,
                question: "HEWAN TERANCAM PUNAH: Sebutkan 2 hewan Indonesia yang terancam punah karena kerusakan lingkungan dan habitat mereka!",
                used: false
            },
            {
                id: 14,
                question: "REDUCE, REUSE, RECYCLE!\nJelaskan dengan contoh sederhana apa arti dari:\n1. REDUCE (Mengurangi)\n2. REUSE (Menggunakan kembali)",
                used: false
            },
            {
                id: 15,
                question: "PENCEMARAN AIR: Sebutkan 3 hal yang TIDAK boleh dibuang ke sungai atau selokan karena dapat mencemari air!",
                used: false
            },
            {
                id: 16,
                question: "ENERGI TERBARUKAN: Sebutkan 3 sumber energi alami yang tidak akan habis dan ramah lingkungan!",
                used: false
            },
            {
                id: 17,
                question: "MAKANAN ORGANIK vs NON-ORGANIK:\nApa perbedaan makanan organik dengan non-organik? Sebutkan 1 keuntungan makanan organik untuk lingkungan!",
                used: false
            },
            {
                id: 18,
                question: "TANTANGAN LINGKUNGAN!\nPilih 1 teman untuk menyebutkan 5 kegiatan ramah lingkungan yang bisa dilakukan di sekolah!",
                used: false
            },
            {
                id: 19,
                question: "FAKTA MENGEJUTKAN!\nSetiap menit, truk sampah membuang sampah plastik setara dengan 1 truk penuh ke laut!\nSebutkan 2 cara mengurangi sampah plastik di rumah!",
                used: false
            },
            {
                id: 20,
                question: "EFEK RUMAH KACA: Apa itu efek rumah kaca dan sebutkan 2 gas yang menyebabkan efek rumah kaca!",
                used: false
            }
        ];
        
        // Initialize simple sound system
        this.initializeSounds();
        
        this.init();
    }
    
    initializeSounds() {
        // Create simple sound effects using Web Audio API with error handling
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.soundsEnabled = true;
        } catch (error) {
            console.log('Audio not supported:', error);
            this.soundsEnabled = false;
        }
    }
    
    playDiceRollSound() {
        if (!this.soundsEnabled) return;
        
        try {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            // Create rolling sound effect
            oscillator.frequency.setValueAtTime(300, this.audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(600, this.audioContext.currentTime + 0.05);
            oscillator.frequency.exponentialRampToValueAtTime(400, this.audioContext.currentTime + 0.1);
            
            gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);
            
            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 0.1);
        } catch (error) {
            console.log('Dice sound error:', error);
        }
    }
    
    playMoveSound() {
        if (!this.soundsEnabled) return;
        
        try {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            // Create gentle movement sound effect
            oscillator.frequency.setValueAtTime(800, this.audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(1000, this.audioContext.currentTime + 0.05);
            oscillator.frequency.exponentialRampToValueAtTime(900, this.audioContext.currentTime + 0.1);
            
            gainNode.gain.setValueAtTime(0.05, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);
            
            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 0.1);
        } catch (error) {
            console.log('Move sound error:', error);
        }
    }
    
    playSadSound() {
        if (!this.soundsEnabled) return;
        
        try {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            // Create sad descending sound effect
            oscillator.frequency.setValueAtTime(400, this.audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(300, this.audioContext.currentTime + 0.3);
            oscillator.frequency.exponentialRampToValueAtTime(200, this.audioContext.currentTime + 0.6);
            oscillator.frequency.exponentialRampToValueAtTime(150, this.audioContext.currentTime + 1.0);
            
            gainNode.gain.setValueAtTime(0.08, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.05, this.audioContext.currentTime + 0.5);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 1.0);
            
            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 1.0);
        } catch (error) {
            console.log('Sad sound error:', error);
        }
    }
    
    playHappySound() {
        if (!this.soundsEnabled) return;
        
        try {
            // Create happy ascending chord progression
            const frequencies = [523, 659, 784]; // C, E, G major chord
            
            frequencies.forEach((freq, index) => {
                setTimeout(() => {
                    const oscillator = this.audioContext.createOscillator();
                    const gainNode = this.audioContext.createGain();
                    
                    oscillator.connect(gainNode);
                    gainNode.connect(this.audioContext.destination);
                    
                    oscillator.frequency.setValueAtTime(freq, this.audioContext.currentTime);
                    gainNode.gain.setValueAtTime(0.06, this.audioContext.currentTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.4);
                    
                    oscillator.start(this.audioContext.currentTime);
                    oscillator.stop(this.audioContext.currentTime + 0.4);
                }, index * 100);
            });
        } catch (error) {
            console.log('Happy sound error:', error);
        }
    }
    
    getRandomQuizCard() {
        // Get all unused cards
        const availableCards = this.quizCards.filter(card => !card.used);
        
        // If all cards have been used, reset them
        if (availableCards.length === 0) {
            this.quizCards.forEach(card => card.used = false);
            return this.quizCards[Math.floor(Math.random() * this.quizCards.length)];
        }
        
        // Return random unused card
        const randomCard = availableCards[Math.floor(Math.random() * availableCards.length)];
        randomCard.used = true;
        return randomCard;
    }
    
    showMessageNotification(callback, messageText = 'Ada Pesan Masuk', iconEmoji = '📬') {
        // Create notification popup
        const notification = document.createElement('div');
        notification.className = 'message-notification';
        
        // Create content container
        const content = document.createElement('div');
        content.style.cssText = `
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 30px;
            text-align: center;
            padding: 40px;
            background: rgba(255, 255, 255, 0.95);
            border-radius: 20px;
            box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
            border: 3px solid #4CAF50;
        `;
        
        // Add notification icon
        const icon = document.createElement('div');
        icon.innerHTML = iconEmoji;
        icon.style.cssText = `
            font-size: 80px;
            animation: bounce 1s ease-in-out infinite;
        `;
        content.appendChild(icon);
        
        // Add message text
        const text = document.createElement('div');
        text.textContent = messageText;
        text.style.cssText = `
            font-size: 32px;
            font-weight: bold;
            color: #2e7d32;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
        `;
        content.appendChild(text);
        
        // Add open button
        const openButton = document.createElement('button');
        openButton.textContent = 'Buka';
        openButton.style.cssText = `
            background: linear-gradient(45deg, #4CAF50, #66bb6a);
            color: white;
            border: none;
            padding: 15px 40px;
            border-radius: 30px;
            font-size: 24px;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 6px 20px rgba(76, 175, 80, 0.4);
            border: 2px solid #2e7d32;
        `;
        
        openButton.addEventListener('mouseenter', () => {
            openButton.style.transform = 'scale(1.1)';
            openButton.style.boxShadow = '0 8px 25px rgba(76, 175, 80, 0.6)';
        });
        
        openButton.addEventListener('mouseleave', () => {
            openButton.style.transform = 'scale(1)';
            openButton.style.boxShadow = '0 6px 20px rgba(76, 175, 80, 0.4)';
        });
        
        openButton.addEventListener('click', () => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
            callback();
        });
        
        content.appendChild(openButton);
        notification.appendChild(content);
        
        notification.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: rgba(0, 0, 0, 0.7);
            z-index: 9999;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.3s ease;
        `;
        
        // Add bounce animation for icon
        const style = document.createElement('style');
        style.textContent = `
            @keyframes bounce {
                0%, 100% {
                    transform: translateY(0);
                }
                50% {
                    transform: translateY(-10px);
                }
            }
        `;
        document.head.appendChild(style);
        
        // Add notification to page
        document.body.appendChild(notification);
    }

    showQuizCard(player) {
        console.log(`=== SHOW QUIZ CARD ===`);
        console.log(`Player ${player} triggered quiz card`);
        
        const quizCard = this.getRandomQuizCard();
        console.log(`Selected quiz card ${quizCard.id}: ${quizCard.question.substring(0, 50)}...`);
        
        // Show notification first, then quiz card
        this.showMessageNotification(() => {
            this.showPopup(
                quizCard.question,
                "image/Quis.jpg",
                true,
                () => {
                    console.log(`Quiz card ${quizCard.id} completed by player ${player}`);
                    // Continue normal game flow
                    this.checkWin();
                    this.isRolling = false;
                    this.switchPlayer();
                },
                false,  // isBadBehavior = false
                true    // isQuiz = true
            );
        }, 'ANDA MENDAPATKAN QUIS', '❓');
    }

    playWinSound() {
        if (!this.soundsEnabled) return;
        
        try {
            const notes = [523, 659, 784, 1047];
            notes.forEach((freq, index) => {
                setTimeout(() => {
                    const oscillator = this.audioContext.createOscillator();
                    const gainNode = this.audioContext.createGain();
                    
                    oscillator.connect(gainNode);
                    gainNode.connect(this.audioContext.destination);
                    
                    oscillator.frequency.setValueAtTime(freq, this.audioContext.currentTime);
                    gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.3);
                    
                    oscillator.start(this.audioContext.currentTime);
                    oscillator.stop(this.audioContext.currentTime + 0.3);
                }, index * 150);
            });
        } catch (error) {
            console.log('Win sound error:', error);
        }
    }
    
    createConfetti() {
        const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F'];
        const confettiCount = 50;
        
        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.cssText = `
                position: fixed;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                left: ${Math.random() * 100}%;
                top: -20px;
                opacity: 0.8;
                transform: rotate(${Math.random() * 360}deg);
                z-index: 10000;
                animation: confettiFall ${2 + Math.random() * 2}s linear;
            `;
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, 4000);
        }
    }
    
    animateWinner(player) {
        const piece = this.players[player].element;
        if (!piece) return;
        
        piece.classList.add('winner-animation');
        
        const glow = document.createElement('div');
        glow.className = 'winner-glow';
        glow.style.cssText = `
            position: absolute;
            width: 80px;
            height: 80px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(255,215,0,0.8) 0%, rgba(255,215,0,0) 70%);
            pointer-events: none;
            z-index: 9999;
            animation: glowPulse 1s ease-in-out infinite;
        `;
        
        const rect = piece.getBoundingClientRect();
        glow.style.left = `${rect.left - 20}px`;
        glow.style.top = `${rect.top - 20}px`;
        
        document.body.appendChild(glow);
        
        setTimeout(() => {
            if (glow.parentNode) {
                glow.parentNode.removeChild(glow);
            }
        }, 5000);
    }
    
    showWinnerMessage(player) {
        const message = document.createElement('div');
        message.className = 'winner-message';
        message.innerHTML = `
            <div class="winner-content">
                <h1>🎉 ${this.getPlayerName(player)} MENANG! 🎉</h1>
                <button id="playAgainBtn">Main Lagi</button>
            </div>
        `;
        
        document.body.appendChild(message);
        
        const playAgainBtn = message.querySelector('#playAgainBtn');
        playAgainBtn.addEventListener('click', () => {
            message.remove();
            this.resetGame();
        });
    }
    
    init() {
        this.createBoard();
        this.setupEventListeners();
        this.updateDisplay();
    }
    
    createBoard() {
        const board = document.getElementById('gameBoard');
        board.innerHTML = '';
        
        // Create board center with logo and rules
        const boardCenter = document.createElement('div');
        boardCenter.className = 'board-center';
        boardCenter.innerHTML = `
            <div class="center-content">
                <div class="logo-section">
                </div>
                <div class="rules-section">
                    <h3>📋 Peraturan Game</h3>
                    <ul>
                        <li>1. Masing-masing pemain mendapatkan jatah 1x memutar dadu dalam setiap putaran</li>
                        <li>2. Pemain memutar dadu, dan pion akan bergerak sesuai dengan angka yang tertera di dadu.</li>
                        <li>3. Jika pion berhenti dikotak, maka akan muncul perintah PEMAIN WAJIB melaksanakan perintah atau mendapatkan apresiasi sesuai pernyataan yang ada di dalam kotak tersebut</li>
                        <li>4. Permainan berakhir saat salah satu pemain mencapai kotak finish</li>
                    </ul>
                </div>
            </div>
        `;
        board.appendChild(boardCenter);
        
        // Create 26 cells in rectangular border pattern
        const topBottomCells = 10;  // Number of cells on top and bottom
        const sideCells = 5;       // Number of cells on each side
        const cellSize = 100;      // Ukuran optimal untuk zoom 100%
        const boardWidth = 1000;
        const boardHeight = 650;
        const marginX = (boardWidth - (topBottomCells * cellSize)) / 2;
        const marginY = (boardHeight - ((sideCells) * cellSize)) / 2;
        
        for (let i = 1; i <= 26; i++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.id = `cell-${i}`;
            cell.textContent = i;
            
            console.log(`Creating cell ${i}`);
            
            let x, y;
            
            if (i <= topBottomCells) {
                // Top side (left to right): 1-10
                x = marginX + (i - 1) * cellSize;
                y = marginY;
                console.log(`  Kolom ${i} -> Top side`);
            } else if (i <= topBottomCells + sideCells) {
                // Right side (top to bottom): 11-15
                x = boardWidth - marginX - cellSize;
                y = marginY + (i - topBottomCells) * cellSize;
                
                // Posisi khusus untuk kolom 15
                if (i === 15) {
                    x = marginX + 8 * cellSize; // Sama dengan posisi X cell 9
                    y = marginY + 4 * cellSize; // Sama dengan posisi Y cell 14
                    console.log(`  Kolom 15 -> Posisi khusus: x sejajar kolom 9, y sejajar cell 14: x=${x}, y=${y}`);
                }
                console.log(`  Kolom ${i} -> Right side`);
            } else if (i <= topBottomCells * 2 + sideCells) {
                // Bottom side (right to left): 16-25
                const bottomSidePosition = i - (topBottomCells + sideCells);
                
                // Posisi khusus untuk kolom 25, 24, dan 23
                if (i === 25) {
                    x = marginX; // Sama dengan posisi X cell 1
                    y = marginY + 2 * cellSize; // Sama dengan posisi Y cell 12
                    console.log(`  Kolom 25 -> Posisi khusus: x=${x}, y=${y} (sejajar cell 12)`);
                } else if (i === 24) {
                    x = marginX; // Sama dengan posisi X cell 1
                    y = marginY + 3 * cellSize; // Sama dengan posisi Y cell 13
                    console.log(`  Kolom 24 -> Posisi khusus: x=${x}, y=${y} (sejajar cell 13)`);
                } else if (i === 23) {
                    x = marginX; // Sama dengan posisi X cell 1
                    y = marginY + 4 * cellSize; // Sama dengan posisi Y cell 14
                    console.log(`  Kolom 23 -> Posisi khusus: x=${x}, y=${y} (sejajar cell 14)`);
                } else if (i === 22) {
                    x = marginX + 1 * cellSize; // Sama dengan posisi X cell 2
                    y = marginY + 4 * cellSize; // Sama dengan posisi Y cell 14
                    console.log(`  Kolom 22 -> Posisi khusus: x=${x}, y=${y} (sejajar cell 2)`);
                } else if (i === 21) {
                    x = marginX + 2 * cellSize; // Sama dengan posisi X cell 3
                    y = marginY + 4 * cellSize; // Sama dengan posisi Y cell 14
                    console.log(`  Kolom 21 -> Posisi khusus: x=${x}, y=${y} (sejajar cell 3)`);
                } else if (i === 20) {
                    x = marginX + 3 * cellSize; // Sama dengan posisi X cell 4
                    y = marginY + 4 * cellSize; // Sama dengan posisi Y cell 14
                    console.log(`  Kolom 20 -> Posisi khusus: x=${x}, y=${y} (sejajar cell 4)`);
                } else if (i === 19) {
                    x = marginX + 4 * cellSize; // Sama dengan posisi X cell 5
                    y = marginY + 4 * cellSize; // Sama dengan posisi Y cell 14
                    console.log(`  Kolom 19 -> Posisi khusus: x=${x}, y=${y} (sejajar cell 5)`);
                } else if (i === 18) {
                    x = marginX + 5 * cellSize; // Sama dengan posisi X cell 6
                    y = marginY + 4 * cellSize; // Sama dengan posisi Y cell 14
                    console.log(`  Kolom 18 -> Posisi khusus: x=${x}, y=${y} (sejajar cell 6)`);
                } else if (i === 17) {
                    x = marginX + 6 * cellSize; // Sama dengan posisi X cell 7
                    y = marginY + 4 * cellSize; // Sama dengan posisi Y cell 14
                    console.log(`  Kolom 17 -> Posisi khusus: x=${x}, y=${y} (sejajar cell 7)`);
                } else if (i === 16) {
                    x = marginX + 7 * cellSize; // Sama dengan posisi X cell 8
                    y = marginY + 4 * cellSize; // Sama dengan posisi Y cell 14
                    console.log(`  Kolom 16 -> Posisi khusus: x=${x}, y=${y} (sejajar cell 8)`);
                } else {
                    x = boardWidth - marginX - cellSize - (bottomSidePosition - 1) * cellSize;
                    y = boardHeight - marginY - cellSize;
                }
                console.log(`  Kolom ${i} -> Bottom side, bottomSidePosition: ${bottomSidePosition}`);
            } else {
                // Left side (bottom to top): 26
                x = marginX; // Sama dengan posisi X cell 1
                const leftSidePosition = i - (topBottomCells * 2 + sideCells);
                y = marginY + 1 * cellSize; // Sama dengan posisi Y cell 11
                console.log(`  Kolom ${i} -> Left side, leftSidePosition: ${leftSidePosition}, y sejajar cell 11`);
                
                // Debug khusus untuk kolom 26
                if (i === 26) {
                    console.log(`  KOTAK 26 DEBUG:`);
                    console.log(`    Posisi: x=${x}, y=${y}`);
                    console.log(`    Kolom 1 posisi: x=${marginX}, y=${marginY}`);
                    console.log(`    Kolom 11 posisi Y: ${marginY + 1 * cellSize}`);
                }
            }
            
            cell.style.left = `${x}px`;
            cell.style.top = `${y}px`;
            cell.style.zIndex = '10'; // Z-index lebih rendah agar player pieces terlihat
            cell.style.border = '2px solid #333'; // Border untuk semua cell
            
            // Debug ukuran cell
            console.log(`Cell ${i} - Ukuran: ${cellSize}x${cellSize}px, Posisi: (${x}, ${y})`);
            
            // Tambahkan visual indicator nomor kolom di luar sel
            const cellNumber = document.createElement('div');
            cellNumber.className = 'cell-number-indicator';
            cellNumber.textContent = i;
            cellNumber.style.position = 'absolute';
            cellNumber.style.left = `${x - 15}px`;
            cellNumber.style.top = `${y - 15}px`;
            cellNumber.style.fontSize = '12px';
            cellNumber.style.fontWeight = 'bold';
            cellNumber.style.color = 'red';
            cellNumber.style.background = 'white';
            cellNumber.style.border = '1px solid red';
            cellNumber.style.borderRadius = '50%';
            cellNumber.style.width = '20px';
            cellNumber.style.height = '20px';
            cellNumber.style.display = 'flex';
            cellNumber.style.alignItems = 'center';
            cellNumber.style.justifyContent = 'center';
            cellNumber.style.zIndex = '1000';
            
            // Debug khusus untuk kolom 1 dan 12 - tambahkan z-index tinggi
            if (i === 1 || i === 12) {
                cell.style.zIndex = '9999';
                cell.style.border = '5px solid green'; // Border hijau tebal untuk sel
                cellNumber.style.zIndex = '10000'; // Z-index lebih tinggi untuk indicator
                console.log(`DEBUG - Kolom ${i}:`);
                console.log(`  Posisi sel: x=${x}, y=${y}`);
                console.log(`  Posisi indicator: x=${x - 15}, y=${y - 15}`);
                console.log(`  Z-index: ${cellNumber.style.zIndex}`);
                console.log(`  topBottomCells: ${topBottomCells}, sideCells: ${sideCells}`);
                console.log(`  marginY: ${marginY}`);
                cellNumber.style.background = 'yellow'; // Warna khusus untuk debugging
                cellNumber.style.border = '3px solid blue';
            }
            
            board.appendChild(cellNumber);
            
            console.log(`Cell ${i} positioned at x=${x}, y=${y}`);
            
            // Tampilkan informasi detail untuk setiap kolom
            let cellInfo = `Kolom ${i}: Posisi (${x}, ${y}) - `;
            if (i === 1) {
                cellInfo += 'RUMAH';
            } else if (i === 3) {
                cellInfo += 'Buang Sampah';
            } else if (i === 4) {
                cellInfo += 'Kran Air';
            } else if (i === 5) {
                cellInfo += 'Zona Aman';
            } else if (i === 6) {
                cellInfo += 'Kuis';
            } else if (i === 7) {
                cellInfo += 'Sampah';
            } else if (i === 8) {
                cellInfo += 'Hemat';
            } else if (i === 9) {
                cellInfo += 'Baterai';
            } else if (i === 10) {
                cellInfo += 'Kuis';
            } else if (i === 11) {
                cellInfo += 'Mancing';
            } else if (i === 12) {
                cellInfo += 'Rindang';
            } else if (i === 13) {
                cellInfo += 'Kuis';
            } else if (i === 14) {
                cellInfo += 'Kali';
            } else if (i === 15) {
                cellInfo += 'Eco';
            } else if (i === 16) {
                cellInfo += 'Tisue';
            } else if (i === 17) {
                cellInfo += 'Kuis';
            } else if (i === 18) {
                cellInfo += 'Popok';
            } else if (i === 19) {
                cellInfo += 'Pilah';
            } else if (i === 20) {
                cellInfo += 'Kuis';
            } else if (i === 21) {
                cellInfo += 'Kompos';
            } else if (i === 22) {
                cellInfo += 'Kuis';
            } else if (i === 23) {
                cellInfo += 'Tumbler';
            } else if (i === 24) {
                cellInfo += 'Pasar';
            } else if (i === 25) {
                cellInfo += 'Tusuk';
            } else if (i === 26) {
                cellInfo += 'Finish';
            } else if (this.snakes[i]) {
                cellInfo += `Ular: ${i} → ${this.snakes[i]}`;
            } else if (this.ladders[i]) {
                cellInfo += `Tangga: ${i} → ${this.ladders[i]}`;
            } else {
                cellInfo += 'Nomor biasa';
            }
            
            console.log(cellInfo);
            
            // Mark special cells
            if (i === 1) {
                cell.classList.add('start');
                cell.innerHTML = `
                    <div class="start-text">🏠 RUMAH</div>
                `;
            } else if (i === 3) {
                cell.classList.add('safe');
              cell.innerHTML = '<div class="cell-content"><img src="image/buang%20sampah.jpg" alt="Buang Sampah" class="trash-image"></div>';
            } else if (i === 4) {
                cell.classList.add('water');
                cell.innerHTML = '<div class="cell-content"><img src="image/kran.jpg" alt="Kran Air" class="water-image"></div>';
            } else if (i === 5) {
                cell.classList.add('safe-zone');
                cell.innerHTML = `
                    <div class="cell-content">
                        <img src="image/aman.jpg" alt="Zona Aman" class="safe-image">
                        <div class="cell-text">TEMPAT AMAN 1</div>
                    </div>`;
            } else if (i === 6) {
                cell.classList.add('quiz-cell');
                cell.innerHTML = `
                    <div class="cell-content">
                        <img src="image/Quis.jpg" alt="Kuis" class="quiz-image">
                        <div class="cell-text">Kuis</div>
                    </div>`;
            } else if (i === 7) {
                cell.classList.add('trash-cell');
                cell.innerHTML = '<div class="cell-content"><img src="image/sampah.jpg" alt="Sampah" class="trash-cell-image"></div>';
            } else if (i === 8) {
                cell.classList.add('save-cell');
                cell.innerHTML = '<div class="cell-content"><img src="image/hemat.jpg" alt="Hemat" class="save-image"></div>';
            } else if (i === 9) {
                cell.classList.add('battery-cell');
                cell.innerHTML = '<div class="cell-content"><img src="image/baterai.jpg" alt="Baterai" class="battery-image"></div>';
            } else if (i === 11) {
                cell.classList.add('mancing-cell');
                cell.innerHTML = '<div class="cell-content"><img src="image/mancing.jpg" alt="Mancing" class="mancing-image"></div>';
            } else if (i === 12) {
                cell.classList.add('rindang-cell');
                cell.innerHTML = '<div class="cell-content"><img src="image/rindang.jpg" alt="Rindang" class="rindang-image"></div>';
            } else if (i === 14) {
                cell.classList.add('kali-cell');
                cell.innerHTML = '<div class="cell-content"><img src="image/kali.jpg" alt="Kali" class="kali-image"></div>';
            } else if (i === 15) {
                cell.classList.add('eco-cell');
                cell.innerHTML = '<div class="cell-content"><img src="image/eco.jpg" alt="Eco" class="eco-image"></div>';
            } else if (i === 16) {
                cell.classList.add('tisue-cell');
                cell.innerHTML = '<div class="cell-content"><img src="image/tisue.jpg" alt="Tisue" class="tisue-image"></div>';
            } else if (i === 17) {
                cell.classList.add('quiz-cell');
                cell.innerHTML = `
                    <div class="cell-content">
                        <img src="image/Quis.jpg" alt="Kuis" class="quiz-image">
                        <div class="cell-text">Kuis</div>
                    </div>`;
            } else if (i === 18) {
                cell.classList.add('popok-cell');
                cell.innerHTML = '<div class="cell-content"><img src="image/popok.jpg" alt="Popok" class="popok-image"></div>';
            } else if (i === 23) {
                cell.classList.add('safe-zone');
                cell.innerHTML = `
                    <div class="cell-content">
                        <img src="image/aman.jpg" alt="Zona Aman" class="safe-image">
                        <div class="cell-text">TEMPAT AMAN 2</div>
                    </div>`;
            } else if (i === 24) {
                cell.classList.add('pasar-cell');
                cell.innerHTML = '<div class="cell-content"><img src="image/pasar.jpg" alt="Pasar" class="pasar-image"></div>';
            } else if (i === 25) {
                cell.classList.add('tusuk-cell');
                cell.innerHTML = '<div class="cell-content"><img src="image/tusuk.jpg" alt="Tusuk" class="tusuk-image"></div>';
            } else if (i === 26) {
                cell.classList.add('finish-cell');
                cell.innerHTML = '<div class="cell-content"><img src="image/finish.jpg" alt="Finish" class="finish-image"></div>';
            } else if (i === 19) {
                cell.classList.add('pilah-cell');
                cell.innerHTML = '<div class="cell-content"><img src="image/pilah.jpg" alt="Pilah" class="pilah-image"></div>';
            } else if (i === 21) {
                cell.classList.add('kompos-cell');
                cell.innerHTML = '<div class="cell-content"><img src="image/kompos.jpg" alt="Kompos" class="kompos-image"></div>';
            } else if (i === 2) {
                cell.classList.add('tumbler-cell');
                cell.innerHTML = '<div class="cell-content"><img src="image/tumbler.jpg" alt="Tumbler" class="tumbler-image"></div>';
            } else if (i === 10 || i === 13 || i === 17 || i === 20 || i === 22) {
                cell.classList.add('quiz-cell');
                cell.innerHTML = `
                    <div class="cell-content">
                        <img src="image/Quis.jpg" alt="Kuis" class="quiz-image">
                        <div class="cell-text">Kuis</div>
                    </div>`;
            } else if (this.snakes[i]) {
                cell.classList.add('snake');
                cell.title = `Ular: ${i} → ${this.snakes[i]}`;
            } else if (this.ladders[i]) {
                cell.classList.add('ladder');
                cell.title = `Tangga: ${i} → ${this.ladders[i]}`;
            }
            
            board.appendChild(cell);
        }
        
        // Create player pieces
        this.createPlayerPieces();
    }
    
    createPlayerPieces() {
        // Create player 1 piece
        const player1Piece = document.createElement('div');
        player1Piece.className = 'player-piece player1';
        player1Piece.id = 'player1-piece';
        this.players[1].element = player1Piece;
        
        // Create player 2 piece
        const player2Piece = document.createElement('div');
        player2Piece.className = 'player-piece player2';
        player2Piece.id = 'player2-piece';
        this.players[2].element = player2Piece;
        
        // Create player 3 piece
        const player3Piece = document.createElement('div');
        player3Piece.className = 'player-piece player3';
        player3Piece.id = 'player3-piece';
        this.players[3].element = player3Piece;
        
        // Create player 4 piece
        const player4Piece = document.createElement('div');
        player4Piece.className = 'player-piece player4';
        player4Piece.id = 'player4-piece';
        this.players[4].element = player4Piece;
        
        // Position pieces at start
        this.positionPlayer(1, 0);
        this.positionPlayer(2, 0);
        this.positionPlayer(3, 0);
        this.positionPlayer(4, 0);
    }
    
    positionPlayer(player, position) {
        const piece = this.players[player].element;
        const cellSize = 100;      // Ukuran optimal untuk zoom 100%
        const cellPadding = 8;
        
        if (position === 0) {
            // Position all players ABOVE cell 1 (RUMAH) before game starts
            const topBottomCells = 10;
            const sideCells = 5;
            const boardWidth = 1000;
            const boardHeight = 650;
            const marginX = (boardWidth - (topBottomCells * cellSize)) / 2;
            const marginY = (boardHeight - ((sideCells) * cellSize)) / 2;
            
            // Cell 1 position (top-left corner)
            const cell1X = marginX + cellPadding;
            const cell1Y = marginY + cellPadding;
            
            // Position players ABOVE cell 1 (outside the border)
            const playerOffset = [
                { x: 10, y: -45 },   // Player 1: above left
                { x: 40, y: -45 },   // Player 2: above right
                { x: 10, y: -75 },   // Player 3: further above left
                { x: 40, y: -75 }    // Player 4: further above right
            ][player - 1];
            
            piece.style.left = `${cell1X + playerOffset.x}px`;
            piece.style.top = `${cell1Y + playerOffset.y}px`;
        } else {
            // Position on the cell in rectangular border layout
            const topBottomCells = 10;  // Match the number from createBoard
            const sideCells = 5;       // Match the number from createBoard
            const boardWidth = 1000;
            const boardHeight = 650;
            const marginX = (boardWidth - (topBottomCells * cellSize)) / 2;
            const marginY = (boardHeight - ((sideCells) * cellSize)) / 2;
            
            let x, y;
            
            if (position <= topBottomCells) {
                // Top side (left to right): 1-10
                x = marginX + (position - 1) * cellSize + cellPadding;
                y = marginY + cellPadding;
            } else if (position <= topBottomCells + sideCells) {
                // Right side (top to bottom): 11-15
                if (position === 15) {
                    // Posisi khusus untuk cell 15
                    x = marginX + 8 * cellSize + cellPadding; // Sama dengan posisi X cell 9
                    y = marginY + 4 * cellSize + cellPadding; // Sama dengan posisi Y cell 14
                } else {
                    x = boardWidth - marginX - cellSize + cellPadding;
                    y = marginY + (position - topBottomCells) * cellSize + cellPadding;
                }
            } else if (position <= topBottomCells * 2 + sideCells) {
                // Bottom side (right to left): 16-25
                if (position >= 16 && position <= 25) {
                    // Posisi khusus untuk cell 16-25
                    if (position === 25) {
                        x = marginX + cellPadding; // Sama dengan posisi X cell 1
                        y = marginY + 2 * cellSize + cellPadding; // Sama dengan posisi Y cell 12
                    } else if (position === 24) {
                        x = marginX + cellPadding; // Sama dengan posisi X cell 1
                        y = marginY + 3 * cellSize + cellPadding; // Sama dengan posisi Y cell 13
                    } else if (position === 23) {
                        x = marginX + cellPadding; // Sama dengan posisi X cell 1
                        y = marginY + 4 * cellSize + cellPadding; // Sama dengan posisi Y cell 14
                    } else if (position === 22) {
                        x = marginX + 1 * cellSize + cellPadding; // Sama dengan posisi X cell 2
                        y = marginY + 4 * cellSize + cellPadding; // Sama dengan posisi Y cell 14
                    } else if (position === 21) {
                        x = marginX + 2 * cellSize + cellPadding; // Sama dengan posisi X cell 3
                        y = marginY + 4 * cellSize + cellPadding; // Sama dengan posisi Y cell 14
                    } else if (position === 20) {
                        x = marginX + 3 * cellSize + cellPadding; // Sama dengan posisi X cell 4
                        y = marginY + 4 * cellSize + cellPadding; // Sama dengan posisi Y cell 14
                    } else if (position === 19) {
                        x = marginX + 4 * cellSize + cellPadding; // Sama dengan posisi X cell 5
                        y = marginY + 4 * cellSize + cellPadding; // Sama dengan posisi Y cell 14
                    } else if (position === 18) {
                        x = marginX + 5 * cellSize + cellPadding; // Sama dengan posisi X cell 6
                        y = marginY + 4 * cellSize + cellPadding; // Sama dengan posisi Y cell 14
                    } else if (position === 17) {
                        x = marginX + 6 * cellSize + cellPadding; // Sama dengan posisi X cell 7
                        y = marginY + 4 * cellSize + cellPadding; // Sama dengan posisi Y cell 14
                    } else if (position === 16) {
                        x = marginX + 7 * cellSize + cellPadding; // Sama dengan posisi X cell 8
                        y = marginY + 4 * cellSize + cellPadding; // Sama dengan posisi Y cell 14
                    }
                } else {
                    x = boardWidth - marginX - cellSize - (position - (topBottomCells + sideCells) - 1) * cellSize + cellPadding;
                    y = boardHeight - marginY - cellSize + cellPadding;
                }
            } else {
                // Left side (bottom to top): 26
                x = marginX + cellPadding; // Sama dengan posisi X cell 1
                y = marginY + 1 * cellSize + cellPadding; // Sama dengan posisi Y cell 11
            }
            
            // Calculate offsets for multiple players in the same cell
            const playerOffset = [
                { x: 10, y: 10 },   // Player 1: top-left
                { x: 40, y: 10 },   // Player 2: top-right
                { x: 10, y: 40 },   // Player 3: bottom-left
                { x: 40, y: 40 }    // Player 4: bottom-right
            ][player - 1];
            
            // Apply position with offset
            piece.style.left = `${x + playerOffset.x}px`;
            piece.style.top = `${y + playerOffset.y}px`;
            piece.style.zIndex = '10000'; // Z-index tinggi agar player terlihat di atas cell
        }
        
        // Add piece to board if not already there
        if (!piece.parentNode) {
            document.getElementById('gameBoard').appendChild(piece);
        }
    }
    
    setupEventListeners() {
        document.getElementById('rollDice').addEventListener('click', () => this.rollDice());
        document.getElementById('resetGame').addEventListener('click', () => this.resetGame());
    }
    
    rollDice() {
        if (this.isRolling) return;
        
        // Check if current player should skip turn
        if (this.players[this.currentPlayer].skipNextTurn) {
            console.log(`Player ${this.currentPlayer} skips turn due to penalty`);
            this.players[this.currentPlayer].skipNextTurn = false; // Reset the flag
            this.showMessage(`${this.getPlayerName(this.currentPlayer)} melewati giliran sebagai denda!`);
            this.switchPlayer();
            return;
        }
        
        this.isRolling = true;
        const dice = document.getElementById('dice');
        const diceFace = dice.querySelector('.dice-face');
        
        // Add rolling animation
        dice.classList.add('rolling');
        
        // Simulate dice rolling
        let rollCount = 0;
        const diceNumber = document.getElementById('diceNumber');
        const rollInterval = setInterval(() => {
            const randomValue = Math.floor(Math.random() * 6) + 1;
            diceFace.className = `dice-face face-${randomValue}`;
            diceNumber.textContent = randomValue;
            rollCount++;
            
            // Play sound effect for each dice change
            this.playDiceRollSound();
            
            if (rollCount > 15) {
                clearInterval(rollInterval);
                
                // Final dice value
                const diceValue = Math.floor(Math.random() * 6) + 1;
                diceFace.className = `dice-face face-${diceValue}`;
                diceNumber.textContent = diceValue;
                dice.classList.remove('rolling');
                
                // Move player
                this.movePlayer(diceValue);
            }
        }, 150);
    }
    
    movePlayer(steps) {
        const player = this.currentPlayer;
        const currentPosition = this.players[player].position;
        let newPosition = currentPosition + steps;
        
        // Check if player exceeds board
        if (newPosition > 26) {
            this.showMessage(`🎉 ${this.getPlayerName(player)} MENANG! 🎉`);
            this.declareWinner(player);
            return;
        } else if (newPosition === 26) {
            this.showMessage(`${this.getPlayerName(player)} mencapai FINISH!`);
        }
        
        // Move player
        this.animateMovement(player, currentPosition, newPosition, () => {
            this.players[player].position = newPosition;
            
            console.log(`=== AFTER ANIMATION ===`);
            console.log(`Player ${player} final position: ${this.players[player].position}`);
            console.log(`Checking cell conditions...`);
            
            // Check if player landed on cell 2
            if (newPosition === 2) {
                console.log(`Cell 2 detected!`);
                this.showMessageNotification(() => {
                    this.showPopup(
                        "Anda telah menjaga bumi dengan mengurangi pemakaian plastik dengan membawa wadah, membawa wadan, tumbler, tas. Silakan Maju menuju Tempat Aman 1.", 
                        "image/tumbler.jpg",
                        true,
                        () => this.movePlayerForward(player, 3)
                    );
                });
                return; // Don't switch player yet
            }
            
            // Check if player landed on cell 3
            if (newPosition === 3) {
                console.log(`Cell 3 detected!`);
                this.showMessageNotification(() => {
                    this.showPopup(
                        "Terima kasih sudah membuang sampah pada tempatnya. Silakan maju ke Silakan maju tiga langkah", 
                        "image/buang%20sampah.jpg",
                        true,
                        () => this.movePlayerForward(player, 3)
                    );
                });
                return; // Don't switch player yet
            }
            
            // Check if player landed on cell 4
            if (newPosition === 4) {
                console.log(`Cell 4 detected!`);
                // Debug console untuk cell 4
                console.log(`=== DEBUG CELL 4 ===`);
                console.log(`Player ${player} berhenti di cell ${newPosition}`);
                console.log(`Posisi player sebelum update: ${this.players[player].position}`);
                console.log(`Target mundur 3 langkah: ${newPosition - 3}`);
                console.log(`==================`);
                
                // Update player position first
                this.players[player].position = newPosition;
                
                console.log(`Posisi player setelah update: ${this.players[player].position}`);
                
                this.showMessageNotification(() => {
                    this.showPopup(
                        "Keluar rumah tapi lupa mematikan kran air. Mundur 3 langkah", 
                        "image/kran.jpg",
                        true,
                        () => {
                            console.log(`=== CALLBACK MUNDUR ===`);
                            console.log(`Player ${player} akan mundur dari posisi ${this.players[player].position} ke ${newPosition - 3}`);
                            this.movePlayerBackward(player, newPosition - 3);
                        },
                        true  // isBadBehavior = true
                    );
                });
                return; // Don't switch player yet
            }
            

            
            // Check if player landed on cell 7
            if (newPosition === 7) {
                console.log(`Cell 7 detected!`);
                this.showMessageNotification(() => {
                    this.showPopup(
                        'Anda tidak memilah milah sampah, sebagai hukuman anda harus mengatakan "MAAFKAN SAYA YA TEMAN-TEMAN..."', 
                        "image/sampah.jpg",
                        true,
                        () => {
                            console.log(`Cell 7 punishment completed by player ${player}`);
                            // Continue normal game flow without movement
                            this.checkWin();
                            this.isRolling = false;
                            this.switchPlayer();
                        },
                        true  // isBadBehavior = true
                    );
                });
                return; // Don't switch player yet
            }
            
            // Check if player landed on cell 8
            if (newPosition === 8) {
                console.log(`Cell 8 detected!`);
                this.showMessageNotification(() => {
                    this.showPopup(
                        'Anda mematikan peralatan elektronik yang sedang tidak digunakan. Sebagai hadiah anda bisa menunjuk kelompok lain untuk menyanyikan 1 lagu Natal untuk anda.', 
                        "image/hemat.jpg",
                        true,
                        () => {
                            console.log(`Cell 8 reward completed by player ${player}`);
                            // Continue normal game flow without movement
                            this.checkWin();
                            this.isRolling = false;
                            this.switchPlayer();
                        }
                    );
                });
                return; // Don't switch player yet
            }
            
            // Check if player landed on cell 9
            if (newPosition === 9) {
                console.log(`Cell 9 detected!`);
                this.showMessageNotification(() => {
                    this.showPopup(
                        'Baterai dibuang tanpa ditempatkan di wadah aman. Silakan membayar denda dengan kehilangan 1x lemparan dadu.', 
                        "image/baterai.jpg",
                        true,
                        () => {
                            console.log(`Cell 9 penalty applied to player ${player} - skip next turn`);
                            // Apply penalty: skip next turn
                            this.players[player].skipNextTurn = true;
                            this.showMessage(`${this.getPlayerName(player)} akan melewati giliran berikutnya sebagai denda!`);
                            
                            // Continue normal game flow without movement
                            this.checkWin();
                            this.isRolling = false;
                            this.switchPlayer();
                        },
                        true  // isBadBehavior = true
                    );
                });
                return; // Don't switch player yet
            }
            
            // Check if player landed on cell 11
            if (newPosition === 11) {
                console.log(`Cell 11 detected!`);
                this.showMessageNotification(() => {
                    this.showPopup(
                        'Anda sedang memancing di kali Bayur, Tolong jaga kebersihannya ya.....', 
                        "image/mancing.jpg",
                        true,
                        () => {
                            console.log(`Cell 11 message completed by player ${player}`);
                            // Continue normal game flow without movement
                            this.checkWin();
                            this.isRolling = false;
                            this.switchPlayer();
                        }
                    );
                });
                return; // Don't switch player yet
            }
            
            // Check if player landed on cell 12
            if (newPosition === 12) {
                console.log(`Cell 12 detected!`);
                this.showMessageNotification(() => {
                    this.showPopup(
                        'Pepohonan yang anda tanam di taman kini tumbuh rindang sehingga taman menjadi sejuk, sebagai imbalan teman-teman anda akan menyanyikan lagu Lihat Kebunku untuk anda', 
                        "image/rindang.jpg",
                        true,
                        () => {
                            console.log(`Cell 12 reward completed by player ${player}`);
                            // Continue normal game flow without movement
                            this.checkWin();
                            this.isRolling = false;
                            this.switchPlayer();
                        }
                    );
                });
                return; // Don't switch player yet
            }
            
            // Check if player landed on cell 14
            if (newPosition === 14) {
                console.log(`Cell 14 detected!`);
                this.showMessageNotification(() => {
                    this.showPopup(
                        'YA AMPUN, anda meninggalkan sampah saat memancing di kali bayur. Ayo segera bersihkan ke sana. Mundur 3 langkah', 
                        "image/kali.jpg",
                        true,
                        () => {
                            console.log(`Cell 14 penalty applied to player ${player} - move backward 3 steps`);
                            this.movePlayerBackward(player, newPosition - 3);
                        },
                        true  // isBadBehavior = true
                    );
                });
                return; // Don't switch player yet
            }
            
            // Check if player landed on cell 15
            if (newPosition === 15) {
                console.log(`Cell 15 detected!`);
                this.showMessageNotification(() => {
                    this.showPopup(
                        'Terima kasih sudah menggunakan produk ramah lingkungan. Silakan maju 2 langkah', 
                        "image/eco.jpg",
                        true,
                        () => this.movePlayerForward(player, 2)
                    );
                });
                return; // Don't switch player yet
            }
            
            // Check if player landed on cell 16
            if (newPosition === 16) {
                console.log(`Cell 16 detected!`);
                this.showMessageNotification(() => {
                    this.showPopup(
                        'Tissue basah yang baru saja Anda buang di toilet mencemarkan lingkungan karena tidak terurai. Mundur 2 langkah', 
                        "image/tisue.jpg",
                        true,
                        () => {
                            console.log(`Cell 16 penalty applied to player ${player} - move backward 2 steps`);
                            this.movePlayerBackward(player, newPosition - 2);
                        },
                        true  // isBadBehavior = true
                    );
                });
                return; // Don't switch player yet
            }
            
            // Check if player landed on cell 18
            if (newPosition === 18) {
                console.log(`Cell 18 detected!`);
                this.showMessageNotification(() => {
                    this.showPopup(
                        'Anda baru saja membuang popok bayi sekali pakai tanpa membersihkan dan memisahkannya. Silakan Mundur 1 langkah', 
                        "image/popok.jpg",
                        true,
                        () => {
                            console.log(`Cell 18 penalty applied to player ${player} - move backward 1 step`);
                            this.movePlayerBackward(player, newPosition - 1);
                        },
                        true  // isBadBehavior = true
                    );
                });
                return; // Don't switch player yet
            }
            
            // Check if player landed on cell 19
            if (newPosition === 19) {
                console.log(`Cell 19 detected!`);
                this.showMessageNotification(() => {
                    this.showPopup(
                        'Anda semakin mahir memilah sampah Organik dan Anorganik. Silakan Maju menuju tempat aman 2', 
                        "image/pilah.jpg",
                        true,
                        () => {
                            console.log(`Cell 19 reward applied to player ${player} - move to safe zone 2 (cell 23)`);
                            // Move to cell 23 (Tempat Aman 2)
                            this.movePlayerForward(player, 4); // From 19 to 23 = 4 steps
                        }
                    );
                });
                return; // Don't switch player yet
            }
            
            // Check if player landed on cell 21
            if (newPosition === 21) {
                console.log(`Cell 21 detected!`);
                this.showMessageNotification(() => {
                    this.showPopup(
                        'Luar Biasa Anda mampu membuat sampah dari dapur menjadi kompos. Silakan Maju 3 Langkah', 
                        "image/kompos.jpg",
                        true,
                        () => {
                            console.log(`Cell 21 reward applied to player ${player} - move forward 3 steps`);
                            this.movePlayerForward(player, 3);
                        }
                    );
                });
                return; // Don't switch player yet
            }
            
            // Check if player landed on cell 24
            if (newPosition === 24) {
                console.log(`Cell 24 detected!`);
                this.showMessageNotification(() => {
                    this.showPopup(
                        'Anda sekarang Berada di Pasar Tradisional Sepatan. Banyak jajanan pasar yang menarik disana. Jangan lupa membawa tas belanja sendiri dan pilih jajanan dengan kemasan minimal untuk menjaga lingkungan!', 
                        "image/pasar.jpg",
                        true,
                        () => {
                            console.log(`Cell 24 eco-shopping message completed by player ${player}`);
                            // Continue normal game flow without movement
                            this.checkWin();
                            this.isRolling = false;
                            this.switchPlayer();
                        }
                    );
                });
                return; // Don't switch player yet
            }
            
            // Check if player landed on cell 25
            if (newPosition === 25) {
                console.log(`Cell 25 detected!`);
                this.showMessageNotification(() => {
                    this.showPopup(
                        'Aduh... kasihan adik kecil menangis karena tertusuk tusukan sate yang anda buang di Pasar Sepatan, ayo lekas kembali ke Pasar untuk membereskannya', 
                        "image/tusuk.jpg",
                        true,
                        () => {
                            console.log(`Cell 25 penalty applied to player ${player} - return to pasar (cell 24)`);
                            this.movePlayerBackward(player, 24);
                        },
                        true  // isBadBehavior = true
                    );
                });
                return; // Don't switch player yet
            }
            
            // Check if player landed on quiz cells (6, 10, 13, 17, 20, 22)
            console.log(`Checking if ${newPosition} is a quiz cell...`);
            if ([6, 10, 13, 17, 20, 22].includes(newPosition)) {
                console.log(`Quiz cell ${newPosition} detected! Showing quiz card...`);
                this.showQuizCard(player);
                return; // Don't switch player yet
            }
            console.log(`${newPosition} is not a quiz cell.`);
            
            console.log(`No special cell detected, continuing normal game`);
            this.checkWin();
            this.isRolling = false;
            this.switchPlayer();
        });
    }
    
    animateMovement(player, from, to, callback) {
        const steps = to - from;
        let currentStep = 0;
        
        console.log(`=== ANIMATE MOVEMENT DEBUG ===`);
        console.log(`Player ${player} dari ${from} ke ${to}`);
        console.log(`Steps: ${steps}`);
        
        const moveInterval = setInterval(() => {
            if (steps > 0) {
                // Forward movement
                if (currentStep <= steps) {
                    console.log(`Forward step ${currentStep}: posisi ${from + currentStep}`);
                    this.positionPlayer(player, from + currentStep);
                    // Play movement sound for each step
                    this.playMoveSound();
                    currentStep++;
                } else {
                    clearInterval(moveInterval);
                    if (callback) callback();
                }
            } else if (steps < 0) {
                // Backward movement
                if (currentStep <= Math.abs(steps)) {
                    const newPosition = from - currentStep;
                    console.log(`Backward step ${currentStep}: posisi ${newPosition}`);
                    this.positionPlayer(player, newPosition);
                    // Play movement sound for each step
                    this.playMoveSound();
                    currentStep++;
                } else {
                    clearInterval(moveInterval);
                    if (callback) callback();
                }
            } else {
                // No movement
                clearInterval(moveInterval);
                if (callback) callback();
            }
        }, 400);
    }
    
    checkWin() {
        const player = this.currentPlayer;
        if (this.players[player].position >= 26) {
            this.showMessage(`🎉 ${this.getPlayerName(player)} MENANG! 🎉`);
            this.declareWinner(player);
            document.getElementById('rollDice').disabled = true;
        }
    }
    
    switchPlayer() {
        this.currentPlayer = this.currentPlayer % 4 + 1;
        this.updateDisplay();
    }
    
    getPlayerName(player) {
        const playerNames = {
            1: 'Kelompok 1 🔴',
            2: 'Kelompok 2 🟡', 
            3: 'Kelompok 3 🟢',
            4: 'Kelompok 4 🔵'
        };
        return playerNames[player];
    }

    updateDisplay() {
        // Update current player display with color names
        document.getElementById('currentPlayer').textContent = this.getPlayerName(this.currentPlayer);
        
        // Update player active states
        document.getElementById('player1').classList.toggle('active', this.currentPlayer === 1);
        document.getElementById('player2').classList.toggle('active', this.currentPlayer === 2);
        document.getElementById('player3').classList.toggle('active', this.currentPlayer === 3);
        document.getElementById('player4').classList.toggle('active', this.currentPlayer === 4);
    }
    
    showMessage(message) {
        const messageElement = document.getElementById('gameMessage');
        messageElement.textContent = message;
        messageElement.style.animation = 'none';
        setTimeout(() => {
            messageElement.style.animation = 'pulse 0.5s ease';
        }, 10);
    }
    
    showPopup(message, imagePath = null, showButton = false, buttonCallback = null, isBadBehavior = false, isQuiz = false) {
        // Play appropriate sound based on behavior type
        if (isBadBehavior) {
            this.playSadSound();
        } else if (!isQuiz) {
            // Play happy sound for good behavior (but not for quiz)
            this.playHappySound();
        }
        
        // Create popup element
        const popup = document.createElement('div');
        popup.className = 'popup-message';
        
        // Create content container
        const content = document.createElement('div');
        content.style.cssText = `
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 40px;
            text-align: center;
            max-width: 80%;
            padding: 60px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 30px;
            backdrop-filter: blur(10px);
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        `;
        
        // Add image if provided
        if (imagePath) {
            const img = document.createElement('img');
            img.src = imagePath;
            img.alt = 'Game Image';
            img.style.cssText = `
                width: 200px;
                height: 200px;
                border-radius: 20px;
                object-fit: cover;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
                border: 5px solid white;
            `;
            content.appendChild(img);
        }
        
        // Add message text
        const text = document.createElement('div');
        text.textContent = message;
        text.style.cssText = `
            font-size: 36px;
            font-weight: bold;
            color: white;
            text-align: center;
            line-height: 1.4;
            text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.5);
            max-width: 800px;
        `;
        content.appendChild(text);
        
        // Add button if requested
        if (showButton && buttonCallback) {
            const button = document.createElement('button');
            button.textContent = 'Lanjutkan';
            
            // Choose button colors based on behavior type
            let buttonColor, buttonHoverColor;
            if (isQuiz) {
                buttonColor = '#7b1fa2';      // Purple for quiz
                buttonHoverColor = '#9c27b0';
            } else if (isBadBehavior) {
                buttonColor = '#d32f2f';      // Red for bad behavior
                buttonHoverColor = '#f44336';
            } else {
                buttonColor = '#4CAF50';      // Green for good behavior
                buttonHoverColor = '#66bb6a';
            }
            
            button.style.cssText = `
                background: white;
                color: ${buttonColor};
                border: none;
                padding: 20px 50px;
                border-radius: 50px;
                font-size: 24px;
                font-weight: bold;
                cursor: pointer;
                transition: all 0.3s ease;
                box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
                border: 3px solid ${buttonColor};
            `;
            
            button.addEventListener('mouseenter', () => {
                button.style.transform = 'scale(1.1)';
                button.style.background = buttonColor;
                button.style.color = 'white';
                button.style.boxShadow = '0 12px 35px rgba(0, 0, 0, 0.4)';
            });
            
            button.addEventListener('mouseleave', () => {
                button.style.transform = 'scale(1)';
                button.style.background = 'white';
                button.style.color = buttonColor;
                button.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.3)';
            });
            
            button.addEventListener('click', () => {
                if (popup.parentNode) {
                    popup.parentNode.removeChild(popup);
                }
                buttonCallback();
            });
            
            content.appendChild(button);
        }
        
        popup.appendChild(content);
        
        // Choose background color based on behavior type
        let backgroundGradient;
        if (isQuiz) {
            backgroundGradient = 'linear-gradient(135deg, #7b1fa2 0%, #9c27b0 50%, #ba68c8 100%)'; // Purple gradient for quiz
        } else if (isBadBehavior) {
            backgroundGradient = 'linear-gradient(135deg, #d32f2f 0%, #f44336 50%, #ef5350 100%)'; // Red gradient for bad behavior
        } else {
            backgroundGradient = 'linear-gradient(135deg, #4CAF50 0%, #66bb6a 50%, #81c784 100%)'; // Green gradient for good behavior
        }
        
        popup.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: ${backgroundGradient};
            color: white;
            padding: 0;
            border-radius: 0;
            z-index: 10000;
            box-shadow: none;
            animation: popupFadeIn 0.5s ease;
            display: flex;
            align-items: center;
            justify-content: center;
        `;
        
        // Add popup animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes popupFadeIn {
                0% { 
                    opacity: 0; 
                    transform: scale(0.8); 
                }
                100% { 
                    opacity: 1; 
                    transform: scale(1); 
                }
            }
        `;
        document.head.appendChild(style);
        
        // Add popup to page
        document.body.appendChild(popup);
        
        // Auto-remove popup after 10 seconds if no button
        if (!showButton) {
            setTimeout(() => {
                popup.style.animation = 'popupFadeOut 0.5s ease';
                setTimeout(() => {
                    if (popup.parentNode) {
                        popup.parentNode.removeChild(popup);
                    }
                }, 500);
            }, 2500);
        }
        
        // Add fade out animation
        style.textContent += `
            @keyframes popupFadeOut {
                0% { 
                    opacity: 1; 
                    transform: scale(1); 
                }
                100% { 
                    opacity: 0; 
                    transform: scale(0.8); 
                }
            }
        `;
    }
    
    movePlayerForward(player, steps) {
        const currentPosition = this.players[player].position;
        let newPosition = currentPosition + steps;
        
        // Don't exceed board limit
        if (newPosition > 26) {
            newPosition = 26;
        }
        
        // Animate movement forward
        this.animateMovement(player, currentPosition, newPosition, () => {
            this.players[player].position = newPosition;
            this.showMessage(`${this.getPlayerName(player)} maju ${steps} langkah ke cell ${newPosition}!`);
            
            // Check if landed on special cells after moving forward
            if (newPosition === 24) {
                console.log(`Player ${player} moved to cell 24! Showing pasar message...`);
                this.showMessageNotification(() => {
                    this.showPopup(
                        'Anda sekarang Berada di Pasar Tradisional Sepatan. Banyak jajanan pasar yang menarik disana. Jangan lupa membawa tas belanja sendiri dan pilih jajanan dengan kemasan minimal untuk menjaga lingkungan!', 
                        "image/pasar.jpg",
                        true,
                        () => {
                            console.log(`Cell 24 eco-shopping message completed by player ${player}`);
                            // Continue normal game flow without movement
                            this.checkWin();
                            this.isRolling = false;
                            this.switchPlayer();
                        }
                    );
                });
                return; // Don't switch player yet
            }
            
            if (newPosition === 25) {
                console.log(`Player ${player} moved to cell 25! Showing tusuk sate penalty...`);
                this.showMessageNotification(() => {
                    this.showPopup(
                        'Aduh... kasihan adik kecil menangis karena tertusuk tusukan sate yang anda buang di Pasar Sepatan, ayo lekas kembali ke Pasar untuk membereskannya', 
                        "image/tusuk.jpg",
                        true,
                        () => {
                            console.log(`Cell 25 penalty applied to player ${player} - return to pasar (cell 24)`);
                            this.movePlayerBackward(player, 24);
                        },
                        true  // isBadBehavior = true
                    );
                });
                return; // Don't switch player yet
            }
            
            // Check if landed on quiz cells after moving forward
            if ([6, 10, 13, 17, 20, 22].includes(newPosition)) {
                console.log(`Player ${player} moved to quiz cell ${newPosition}! Showing quiz card...`);
                this.showQuizCard(player);
                return; // Don't switch player yet
            }
            
            // Continue normal game flow
            this.checkWin();
            this.isRolling = false;
            this.switchPlayer();
        });
    }
    
    movePlayerBackward(player, targetCell) {
        console.log(`=== MOVE PLAYER BACKWARD ===`);
        console.log(`Player ${player} akan mundur ke cell ${targetCell}`);
        const currentPosition = this.players[player].position;
        console.log(`Posisi saat ini: ${currentPosition}`);
        console.log(`Target posisi: ${targetCell}`);
        
        // Animate movement backward
        this.animateMovement(player, currentPosition, targetCell, () => {
            console.log(`=== ANIMATION CALLBACK ===`);
            console.log(`Player ${player} animation selesai`);
            this.players[player].position = targetCell;
            console.log(`Posisi player setelah animation: ${this.players[player].position}`);
            this.showMessage(`${this.getPlayerName(player)} kembali ke cell ${targetCell}!`);
            
            // Check if landed on quiz cells after moving backward
            if ([6, 10, 13, 17, 20, 22].includes(targetCell)) {
                console.log(`Player ${player} moved backward to quiz cell ${targetCell}! Showing quiz card...`);
                this.showQuizCard(player);
                return; // Don't switch player yet
            }
            
            // Continue normal game flow
            this.checkWin();
            this.isRolling = false;
            this.switchPlayer();
        });
    }
    
    checkCell3Popup(player) {
        console.log(`Checking cell 3 popup for player ${player}`);
        this.showPopup(
            "Terima kasih sudah membuang sampah pada tempatnya. Silakan maju ke Silakan maju tiga langkah", 
            "image/buang%20sampah.jpg",
            true,
            () => this.movePlayerForward(player, 3)
        );
    }
    
    checkCell4Popup(player) {
        console.log(`Checking cell 4 popup for player ${player}`);
        this.showPopup(
            "Keluar rumah tapi lupa mematikan kran air. Silakan kembali ke kolom 1!", 
            "image/kran.jpg",
            true,
            () => this.movePlayerBackward(player, 1)
        );
    }
    
    resetGame() {
        // Reset player positions and penalties
        this.players[1].position = 0;
        this.players[1].skipNextTurn = false;
        this.players[2].position = 0;
        this.players[2].skipNextTurn = false;
        this.players[3].position = 0;
        this.players[3].skipNextTurn = false;
        this.players[4].position = 0;
        this.players[4].skipNextTurn = false;
        this.currentPlayer = 1;
        this.isRolling = false;
        
        // Reset quiz cards
        this.quizCards.forEach(card => card.used = false);
        
        // Reset display
        this.positionPlayer(1, 0);
        this.positionPlayer(2, 0);
        this.positionPlayer(3, 0);
        this.positionPlayer(4, 0);
        this.updateDisplay();
        
        // Clear message
        document.getElementById('gameMessage').textContent = '';
        
        // Remove winner class from all players
        for (let i = 1; i <= 4; i++) {
            const playerElement = document.getElementById(`player${i}`);
            if (playerElement) {
                playerElement.classList.remove('winner');
            }
        }
        
        // Show reset button (seharusnya selalu terlihat saat game berjalan)
        document.getElementById('resetGame').style.display = 'inline-block';
        
        // Enable roll button
        document.getElementById('rollDice').disabled = false;
        
        this.showMessage('Game direset! Kelompok 1 🔴 mulai.');
    }
    
    declareWinner(winningPlayer) {
        this.showMessage(`🎉 ${this.getPlayerName(winningPlayer)} MENANG! 🎉`);
        document.getElementById('rollDice').disabled = true;
        document.getElementById('resetGame').style.display = 'block';
        
        // Highlight the winning player
        const playerElement = document.getElementById(`player${winningPlayer}`);
        if (playerElement) {
            playerElement.classList.add('winner');
        }
        
        // Trigger winner animations
        this.playWinSound();
        this.createConfetti();
        this.animateWinner(winningPlayer);
        this.showWinnerMessage(winningPlayer);
    }
}

// Add pulse animation
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    new UlarTangga();
});
