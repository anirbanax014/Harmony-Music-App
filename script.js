class ErrorHandler {
    constructor() {
        this.errorOverlay = null;
        this.loadingOverlay = null;
        this.createErrorUI();
        this.setupGlobalErrorHandling();
    }
    
    createErrorUI() {
        // Error overlay
        this.errorOverlay = document.createElement('div');
        this.errorOverlay.className = 'error-overlay';
        this.errorOverlay.innerHTML = `
            <div class="error-dialog">
                <div class="error-icon">
                    <i class="fas fa-exclamation-triangle"></i>
                </div>
                <div class="error-title">Something went wrong</div>
                <div class="error-message">We encountered an unexpected error. Please try again.</div>
                <div class="error-actions">
                    <button class="error-btn secondary" onclick="errorHandler.hideError()">Dismiss</button>
                    <button class="error-btn primary" onclick="errorHandler.retry()">Retry</button>
                </div>
            </div>
        `;
        document.body.appendChild(this.errorOverlay);
        
        // Loading overlay
        this.loadingOverlay = document.createElement('div');
        this.loadingOverlay.className = 'loading-overlay';
        this.loadingOverlay.innerHTML = `
            <div class="loading-spinner"></div>
        `;
        document.body.appendChild(this.loadingOverlay);
    }
    
    setupGlobalErrorHandling() {
        window.addEventListener('error', (event) => {
            console.error('Global error:', event.error);
            this.showError('JavaScript Error', event.error.message);
        });
        
        window.addEventListener('unhandledrejection', (event) => {
            console.error('Unhandled promise rejection:', event.reason);
            this.showError('Promise Rejection', 'An operation failed unexpectedly');
        });
    }
    
    showError(title, message, retryCallback = null) {
        const dialog = this.errorOverlay.querySelector('.error-dialog');
        dialog.querySelector('.error-title').textContent = title;
        dialog.querySelector('.error-message').textContent = message;
        
        this.retryCallback = retryCallback;
        const retryBtn = dialog.querySelector('.error-btn.primary');
        retryBtn.style.display = retryCallback ? 'inline-block' : 'none';
        
        this.errorOverlay.classList.add('active');
    }
    
    hideError() {
        this.errorOverlay.classList.remove('active');
        this.retryCallback = null;
    }
    
    retry() {
        this.hideError();
        if (this.retryCallback) {
            this.retryCallback();
        }
    }
    
    showLoading() {
        this.loadingOverlay.classList.add('active');
    }
    
    hideLoading() {
        this.loadingOverlay.classList.remove('active');
    }
}

class HarmonyMusicPlayer {
    constructor() {
        this.songs = [
            {
                id: 1,
                title: "Summer Vibes",
                artist: "Ocean Waves",
                duration: "3:45",
                src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
                cover: "https://picsum.photos/seed/summervibes/300/300",
                type: "music",
                lyrics: ""
            },
            {
                id: 2,
                title: "Mountain High",
                artist: "Nature Sounds",
                duration: "4:20",
                src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
                cover: "https://picsum.photos/seed/mountainhigh/300/300",
                type: "music",
                lyrics: ""
            },
            {
                id: 3,
                title: "Urban Dreams",
                artist: "City Lights",
                duration: "3:15",
                src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
                cover: "https://picsum.photos/seed/urbandreams/300/300",
                type: "music",
                lyrics: ""
            },
            {
                id: 4,
                title: "Desert Wind",
                artist: "Sandy Dunes",
                duration: "5:10",
                src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
                cover: "https://picsum.photos/seed/desertwind/300/300",
                type: "music",
                lyrics: ""
            },
            {
                id: 5,
                title: "Forest Echo",
                artist: "Green Canopy",
                duration: "4:05",
                src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
                cover: "https://picsum.photos/seed/forestecho/300/300",
                type: "music",
                lyrics: ""
            },
            {
                id: 6,
                title: "Night Sky",
                artist: "Stellar Dreams",
                duration: "3:50",
                src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
                cover: "https://picsum.photos/seed/nightsky/300/300",
                type: "music",
                lyrics: ""
            },
            {
                id: 7,
                title: "Ocean Breeze",
                artist: "Coastal Waves",
                duration: "4:30",
                src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
                cover: "https://picsum.photos/seed/oceanbreeze/300/300",
                type: "music",
                lyrics: ""
            },
            {
                id: 8,
                title: "Sunset Boulevard",
                artist: "Golden Hour",
                duration: "3:25",
                src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
                cover: "https://picsum.photos/seed/sunsetboulevard/300/300",
                type: "music",
                lyrics: ""
            },
            {
                id: 9,
                title: "Tech Talk Daily",
                artist: "Tech Podcasts",
                duration: "45:20",
                src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
                cover: "https://picsum.photos/seed/techtalk/300/300",
                type: "podcast",
                lyrics: ""
            },
            {
                id: 10,
                title: "Science Hour",
                artist: "Science Explained",
                duration: "52:15",
                src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
                cover: "https://picsum.photos/seed/sciencehour/300/300",
                type: "podcast",
                lyrics: ""
            },
            {
                id: 11,
                title: "We Don't Talk Anymore",
                artist: "Charlie Puth",
                duration: "3:50",
                src: "./songs/We-Don't-Talk-Anymore---Charlie-Puth(musicdownload.cc).mp3",
                cover: "./images/Screenshot%202025-08-26%20153251.png",
                type: "music",
                lyrics: "We don't talk anymore\nWe don't talk anymore\nWe don't talk anymore\nLike we used to do\nWe don't love anymore\nWhat was all of it for?\nOh, we don't talk anymore\nLike we used to do"
            }
        ];
        
        this.playlists = [
            {
                id: "liked-songs",
                name: "Liked Songs",
                description: "Your favorite tracks in one place",
                songs: [1, 3, 5, 7]
            },
            {
                id: "daily-mix-1",
                name: "Daily Mix 1",
                description: "Music you love and new discoveries",
                songs: [2, 4, 6, 8]
            }
        ];
        
        this.state = {
            currentSong: null,
            currentSongIndex: 0,
            currentPlaylist: [],
            currentFilter: 'all',
            isPlaying: false,
            isLoading: false,
            shuffleMode: false,
            repeatMode: 'off', // 'off', 'all', 'one'
            volume: 0.7,
            currentTime: 0,
            duration: 0,
            songQueue: [],
            selectedSongForPlaylist: null,
            audioError: false
        };
        
        this.audio = new Audio();
        this.isDraggingProgress = false;
        this.isDraggingVolume = false;
        this.retryCount = 0;
        this.maxRetries = 3;
        this.prevVolume = 0.7;
        
        this.init();
    }
    
    init() {
        try {
            this.cacheElements();
            this.setupEventListeners();
            this.setupAudioEvents();
            this.loadFromStorage();
            this.renderInitialContent();
            this.setupKeyboardShortcuts();
            console.log('Music player initialized successfully');
        } catch (error) {
            console.error('Failed to initialize music player:', error);
            window.errorHandler?.showError('Initialization Error', 'Failed to start the music player');
        }
    }
    
    cacheElements() {
        // Navigation elements
        this.navItems = document.querySelectorAll('.nav-item');
        this.views = document.querySelectorAll('.view');
        
        // Player elements
        this.playPauseBtn = document.getElementById('play-pause-btn');
        this.playIcon = document.getElementById('play-icon');
        this.prevBtn = document.getElementById('prev-btn');
        this.nextBtn = document.getElementById('next-btn');
        this.shuffleBtn = document.getElementById('shuffle-btn');
        this.repeatBtn = document.getElementById('repeat-btn');
        this.volumeBtn = document.getElementById('volume-btn');
        
        // Progress elements
        this.progressBar = document.getElementById('progress-bar');
        this.progress = document.getElementById('progress');
        this.currentTimeEl = document.getElementById('current-time');
        this.durationEl = document.getElementById('duration');
        
        // Volume elements
        this.volumeSlider = document.getElementById('volume-slider');
        this.volumeProgress = document.getElementById('volume-progress');
        
        // Content elements
        this.songGrid = document.getElementById('song-grid');
        this.playlistList = document.getElementById('playlist-list');
        this.searchInput = document.getElementById('search-input');
        this.searchResultsGrid = document.getElementById('search-results-grid');
        this.libraryItems = document.getElementById('library-items');
        this.queueList = document.getElementById('queue-list');
        
        // Player info elements
        this.playerSongTitle = document.getElementById('player-song-title');
        this.playerSongArtist = document.getElementById('player-song-artist');
        this.likeBtn = document.getElementById('like-btn');
        this.addToPlaylistBtn = document.getElementById('add-to-playlist-btn');
        this.addToQueueBtn = document.getElementById('add-to-queue-btn');
        
        // Modal elements
        this.createPlaylistModal = document.getElementById('create-playlist-modal');
        this.addToPlaylistModal = document.getElementById('add-to-playlist-modal');
        this.addLyricsModal = document.getElementById('add-lyrics-modal');
        
        // Other elements
        this.tabs = document.querySelectorAll('.tab');
        this.sectionTitle = document.getElementById('section-title');
        this.sectionDescription = document.getElementById('section-description');
        this.notificationContainer = document.getElementById('notification-container');
        this.lyricsContainer = document.getElementById('lyrics-container');
        this.lyricsSongTitle = document.getElementById('lyrics-song-title');
        this.lyricsSongArtist = document.getElementById('lyrics-song-artist');
    }
    
    setupEventListeners() {
        try {
            // Enhanced play/pause button
            this.playPauseBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.handlePlayPauseClick();
            });
            
            this.prevBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.playPrevious();
            });
            
            this.nextBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.playNext();
            });
            
            // Progress bar with error handling
            this.progressBar.addEventListener('click', (e) => {
                this.safeExecute(() => this.setProgress(e), 'Failed to set progress');
            });
            
            this.progressBar.addEventListener('mousedown', () => this.isDraggingProgress = true);
            document.addEventListener('mousemove', (e) => this.handleProgressDrag(e));
            document.addEventListener('mouseup', () => this.isDraggingProgress = false);
            
            // Volume slider
            this.volumeSlider.addEventListener('click', (e) => {
                this.safeExecute(() => this.setVolume(e), 'Failed to set volume');
            });
            
            this.volumeSlider.addEventListener('mousedown', () => this.isDraggingVolume = true);
            document.addEventListener('mousemove', (e) => this.handleVolumeDrag(e));
            document.addEventListener('mouseup', () => this.isDraggingVolume = false);
            
            // Navigation
            this.navItems.forEach(item => {
                item.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.safeExecute(() => this.switchView(item.dataset.view), 'Failed to switch view');
                });
            });
            
            // Other controls
            this.shuffleBtn.addEventListener('click', () => this.toggleShuffle());
            this.repeatBtn.addEventListener('click', () => this.toggleRepeat());
            this.volumeBtn.addEventListener('click', () => this.toggleMute());
            
            // Song actions
            this.likeBtn.addEventListener('click', () => this.toggleLike());
            this.addToPlaylistBtn.addEventListener('click', () => this.openAddToPlaylistModal());
            this.addToQueueBtn.addEventListener('click', () => this.addToQueue());
            
            // Content tabs
            this.tabs.forEach(tab => {
                tab.addEventListener('click', () => this.filterContent(tab.dataset.tab));
            });
            
            // Search
            let searchTimeout;
            this.searchInput.addEventListener('input', () => {
                clearTimeout(searchTimeout);
                searchTimeout = setTimeout(() => this.handleSearch(), 300);
            });
            
            // Playlist creation
            document.getElementById('create-playlist-btn')?.addEventListener('click', () => this.openCreatePlaylistModal());
            document.getElementById('confirm-create-btn')?.addEventListener('click', () => this.createPlaylist());
            
            // Modal close buttons
            document.querySelectorAll('.close-modal, .cancel-btn').forEach(btn => {
                btn.addEventListener('click', () => this.closeAllModals());
            });
            
            // Queue actions
            document.getElementById('clear-queue-btn')?.addEventListener('click', () => this.clearQueue());
            
            // Lyrics actions
            document.getElementById('lyrics-btn')?.addEventListener('click', () => this.switchView('lyrics'));
            document.getElementById('save-lyrics-btn')?.addEventListener('click', () => this.saveLyrics());
            
            // Skip controls
            document.getElementById('skip-backward-btn')?.addEventListener('click', () => this.skipTime(-10));
            document.getElementById('skip-forward-btn')?.addEventListener('click', () => this.skipTime(10));
        } catch (error) {
            console.error('Failed to setup event listeners:', error);
            throw error;
        }
    }
    
    setupAudioEvents() {
        this.audio.addEventListener('loadstart', () => {
            console.log('Audio loading started');
            this.state.isLoading = true;
            this.updatePlayButtonState();
        });
        
        this.audio.addEventListener('loadeddata', () => {
            console.log('Audio data loaded');
            this.state.isLoading = false;
            this.state.audioError = false;
            this.retryCount = 0;
            this.updatePlayButtonState();
        });
        
        this.audio.addEventListener('canplay', () => {
            console.log('Audio can play');
            this.state.isLoading = false;
            this.updatePlayButtonState();
        });
        
        this.audio.addEventListener('timeupdate', () => this.updateProgress());
        this.audio.addEventListener('loadedmetadata', () => this.updateDuration());
        this.audio.addEventListener('ended', () => this.handleSongEnd());
        this.audio.addEventListener('error', (e) => this.handleAudioError(e));
        
        this.audio.addEventListener('play', () => {
            this.state.isPlaying = true;
            this.state.isLoading = false;
            this.updatePlayButtonState();
        });
        
        this.audio.addEventListener('pause', () => {
            this.state.isPlaying = false;
            this.updatePlayButtonState();
        });
        
        this.audio.addEventListener('waiting', () => {
            this.state.isLoading = true;
            this.updatePlayButtonState();
        });
        
        this.audio.addEventListener('playing', () => {
            this.state.isLoading = false;
            this.updatePlayButtonState();
        });
        
        // Set initial volume
        this.audio.volume = this.state.volume;
        this.updateVolumeUI();
    }
    
    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
            
            switch(e.code) {
                case 'Space':
                    e.preventDefault();
                    this.handlePlayPauseClick();
                    break;
                case 'ArrowLeft':
                    e.preventDefault();
                    if (e.shiftKey) {
                        this.skipTime(-10);
                    } else {
                        this.playPrevious();
                    }
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    if (e.shiftKey) {
                        this.skipTime(10);
                    } else {
                        this.playNext();
                    }
                    break;
                case 'ArrowUp':
                    e.preventDefault();
                    this.adjustVolume(0.1);
                    break;
                case 'ArrowDown':
                    e.preventDefault();
                    this.adjustVolume(-0.1);
                    break;
                case 'KeyM':
                    e.preventDefault();
                    this.toggleMute();
                    break;
                case 'KeyL':
                    e.preventDefault();
                    this.toggleLike();
                    break;
                case 'KeyS':
                    e.preventDefault();
                    this.switchView('search');
                    break;
                case 'KeyH':
                    e.preventDefault();
                    this.switchView('home');
                    break;
                case 'KeyQ':
                    e.preventDefault();
                    this.switchView('queue');
                    break;
                case 'KeyC':
                    e.preventDefault();
                    this.switchView('lyrics');
                    break;
            }
        });
    }
    
    loadFromStorage() {
        const savedPlaylists = localStorage.getItem('harmonyPlaylists');
        if (savedPlaylists) {
            this.playlists = JSON.parse(savedPlaylists);
        }
        
        const savedSongs = localStorage.getItem('harmonySongs');
        if (savedSongs) {
            const parsedSongs = JSON.parse(savedSongs);
            parsedSongs.forEach(savedSong => {
                const index = this.songs.findIndex(s => s.id === savedSong.id);
                if (index !== -1) {
                    this.songs[index] = { ...this.songs[index], ...savedSong };
                }
            });
        }
    }
    
    saveToStorage() {
        localStorage.setItem('harmonyPlaylists', JSON.stringify(this.playlists));
        localStorage.setItem('harmonySongs', JSON.stringify(this.songs));
    }
    
    renderInitialContent() {
        this.loadPlaylist('liked-songs');
        this.renderSongs();
        this.renderPlaylists();
        this.renderLibrary();
        this.updatePlayerInfo();
    }
    
    handlePlayPauseClick() {
        this.safeExecute(() => {
            if (this.state.isLoading) {
                this.showNotification('Please wait, audio is loading...');
                return;
            }
            
            if (this.state.audioError) {
                this.retrySong();
                return;
            }
            
            if (!this.state.currentSong) {
                // No song selected, play first available song
                if (this.state.currentPlaylist.length > 0) {
                    this.playSong(this.state.currentPlaylist[0]);
                } else if (this.songs.length > 0) {
                    this.playSong(this.songs[0]);
                } else {
                    this.showNotification('No songs available to play');
                }
                return;
            }
            
            if (this.state.isPlaying) {
                this.pause();
            } else {
                this.play();
            }
        }, 'Failed to toggle play/pause');
    }
    
    async playSong(song) {
        if (!song) {
            throw new Error('No song provided');
        }
        
        try {
            this.state.currentSong = song;
            this.state.currentSongIndex = this.state.currentPlaylist.findIndex(s => s && s.id === song.id);
            this.state.audioError = false;
            this.state.isLoading = true;
            
            // Update UI immediately
            this.updatePlayerInfo();
            this.updatePlayButtonState();
            this.updateActiveSongUI();
            
            // Load and play audio
            this.audio.src = song.src;
            await this.play();
            
            this.showNotification(`Now playing: ${song.title}`);
            
            // Add to queue if not already there
            if (!this.state.songQueue.find(s => s.id === song.id)) {
                this.state.songQueue.push(song);
            }
            
            // Update lyrics if lyrics view is active
            const lyricsView = document.getElementById('lyrics-view');
            if (lyricsView && lyricsView.classList.contains('active')) {
                this.renderLyrics();
            }
        } catch (error) {
            console.error('Failed to play song:', error);
            this.state.audioError = true;
            this.state.isLoading = false;
            this.updatePlayButtonState();
            throw error;
        }
    }
    
    async play() {
        if (!this.audio.src) {
            throw new Error('No audio source');
        }
        
        try {
            this.state.isLoading = true;
            this.updatePlayButtonState();
            
            await this.audio.play();
            
            this.state.isPlaying = true;
            this.state.isLoading = false;
            this.state.audioError = false;
            this.retryCount = 0;
        } catch (error) {
            this.state.isPlaying = false;
            this.state.isLoading = false;
            
            if (error.name === 'NotAllowedError') {
                throw new Error('Playback was prevented. Please interact with the page first.');
            } else if (error.name === 'NotSupportedError') {
                throw new Error('This audio format is not supported.');
            } else if (error.name === 'AbortError') {
                throw new Error('Playback was aborted.');
            } else {
                throw new Error(`Playback failed: ${error.message}`);
            }
        } finally {
            this.updatePlayButtonState();
        }
    }
    
    pause() {
        try {
            this.audio.pause();
            this.state.isPlaying = false;
            this.updatePlayButtonState();
        } catch (error) {
            console.error('Failed to pause:', error);
            throw error;
        }
    }
    
    playNext() {
        this.safeExecute(() => {
            if (this.state.currentPlaylist.length === 0) {
                this.showNotification('No playlist loaded');
                return;
            }
            
            let nextIndex;
            if (this.state.shuffleMode) {
                nextIndex = Math.floor(Math.random() * this.state.currentPlaylist.length);
            } else {
                nextIndex = (this.state.currentSongIndex + 1) % this.state.currentPlaylist.length;
            }
            
            const nextSong = this.state.currentPlaylist[nextIndex];
            if (nextSong) {
                this.playSong(nextSong);
            }
        }, 'Failed to play next song');
    }
    
    playPrevious() {
        this.safeExecute(() => {
            if (this.state.currentPlaylist.length === 0) {
                this.showNotification('No playlist loaded');
                return;
            }
            
            let prevIndex;
            if (this.state.shuffleMode) {
                prevIndex = Math.floor(Math.random() * this.state.currentPlaylist.length);
            } else {
                prevIndex = (this.state.currentSongIndex - 1 + this.state.currentPlaylist.length) % this.state.currentPlaylist.length;
            }
            
            const prevSong = this.state.currentPlaylist[prevIndex];
            if (prevSong) {
                this.playSong(prevSong);
            }
        }, 'Failed to play previous song');
    }
    
    retrySong() {
        if (this.retryCount >= this.maxRetries) {
            this.showNotification('Maximum retry attempts reached. Please try a different song.');
            return;
        }
        
        this.retryCount++;
        this.showNotification(`Retrying... (${this.retryCount}/${this.maxRetries})`);
        
        if (this.state.currentSong) {
            this.playSong(this.state.currentSong);
        }
    }
    
    handleAudioError(event) {
        console.error('Audio error:', event);
        
        this.state.audioError = true;
        this.state.isPlaying = false;
        this.state.isLoading = false;
        this.updatePlayButtonState();
        
        const error = this.audio.error;
        let message = 'Failed to load audio';
        
        if (error) {
            switch (error.code) {
                case error.MEDIA_ERR_ABORTED:
                    message = 'Audio loading was aborted';
                    break;
                case error.MEDIA_ERR_NETWORK:
                    message = 'Network error occurred while loading audio';
                    break;
                case error.MEDIA_ERR_DECODE:
                    message = 'Audio file is corrupted or unsupported';
                    break;
                case error.MEDIA_ERR_SRC_NOT_SUPPORTED:
                    message = 'Audio format not supported';
                    break;
                default:
                    message = 'Unknown audio error occurred';
            }
        }
        
        this.showNotification(message);
        
        if (this.retryCount < this.maxRetries) {
            setTimeout(() => this.retrySong(), 2000);
        }
    }
    
    handleSongEnd() {
        this.safeExecute(() => {
            switch(this.state.repeatMode) {
                case 'one':
                    this.audio.currentTime = 0;
                    this.play();
                    break;
                case 'all':
                case 'off':
                    if (this.state.currentPlaylist.length > 1 || this.state.repeatMode === 'all') {
                        this.playNext();
                    } else {
                        this.pause();
                        this.audio.currentTime = 0;
                        this.updateProgress();
                    }
                    break;
            }
        }, 'Failed to handle song end');
    }
    
    updatePlayButtonState() {
        // Remove all state classes
        this.playPauseBtn.classList.remove('loading', 'error', 'playing', 'paused');
        
        if (this.state.isLoading) {
            this.playIcon.className = 'fas fa-spinner fa-spin';
            this.playPauseBtn.classList.add('loading');
            this.playPauseBtn.disabled = false;
        } else if (this.state.audioError) {
            this.playIcon.className = 'fas fa-redo';
            this.playPauseBtn.classList.add('error');
            this.playPauseBtn.disabled = false;
        } else if (this.state.isPlaying) {
            this.playIcon.className = 'fas fa-pause';
            this.playPauseBtn.classList.add('playing');
            this.playPauseBtn.disabled = false;
        } else {
            this.playIcon.className = 'fas fa-play';
            this.playPauseBtn.classList.add('paused');
            this.playPauseBtn.disabled = false;
        }
    }
    
    setProgress(e) {
        if (!this.audio.duration) return;
        
        const rect = this.progressBar.getBoundingClientRect();
        const progress = (e.clientX - rect.left) / rect.width;
        const newTime = progress * this.audio.duration;
        
        if (!isNaN(newTime) && newTime >= 0 && newTime <= this.audio.duration) {
            this.audio.currentTime = newTime;
        }
    }
    
    handleProgressDrag(e) {
        if (!this.isDraggingProgress) return;
        
        const rect = this.progressBar.getBoundingClientRect();
        const progress = (e.clientX - rect.left) / rect.width;
        const newTime = progress * this.audio.duration;
        
        if (!isNaN(newTime)) {
            this.audio.currentTime = newTime;
        }
    }
    
    setVolume(e) {
        const rect = this.volumeSlider.getBoundingClientRect();
        const volume = (e.clientX - rect.left) / rect.width;
        this.setVolumeValue(Math.max(0, Math.min(1, volume)));
    }
    
    handleVolumeDrag(e) {
        if (!this.isDraggingVolume) return;
        
        const rect = this.volumeSlider.getBoundingClientRect();
        const volume = (e.clientX - rect.left) / rect.width;
        this.setVolumeValue(Math.max(0, Math.min(1, volume)));
    }
    
    setVolumeValue(volume) {
        this.state.volume = volume;
        this.audio.volume = volume;
        this.updateVolumeUI();
    }
    
    adjustVolume(delta) {
        const newVolume = Math.max(0, Math.min(1, this.state.volume + delta));
        this.setVolumeValue(newVolume);
    }
    
    updateVolumeUI() {
        this.volumeProgress.style.width = `${this.state.volume * 100}%`;
        
        const volumeIcon = this.volumeBtn.querySelector('i');
        volumeIcon.className = this.state.volume === 0 ? 'fas fa-volume-mute' :
                              this.state.volume < 0.5 ? 'fas fa-volume-down' : 'fas fa-volume-up';
    }
    
    toggleMute() {
        if (this.state.volume > 0) {
            this.prevVolume = this.state.volume;
            this.setVolumeValue(0);
        } else {
            this.setVolumeValue(this.prevVolume || 0.7);
        }
    }
    
    skipTime(seconds) {
        if (!this.audio.src) return;
        
        this.audio.currentTime = Math.max(0, Math.min(this.audio.duration, this.audio.currentTime + seconds));
    }
    
    updateProgress() {
        if (this.isDraggingProgress) return;
        
        const { currentTime, duration } = this.audio;
        if (isNaN(duration) || duration === 0) return;
        
        const progressPercent = (currentTime / duration) * 100;
        this.progress.style.width = `${Math.max(0, Math.min(100, progressPercent))}%`;
        
        this.currentTimeEl.textContent = this.formatTime(currentTime);
    }
    
    updateDuration() {
        if (isNaN(this.audio.duration)) return;
        this.durationEl.textContent = this.formatTime(this.audio.duration);
    }
    
    updatePlayerInfo() {
        if (this.state.currentSong) {
            this.playerSongTitle.textContent = this.state.currentSong.title;
            this.playerSongArtist.textContent = this.state.currentSong.artist;
        } else {
            this.playerSongTitle.textContent = "No song playing";
            this.playerSongArtist.textContent = "Select a song";
        }
    }
    
    updateActiveSongUI() {
        // Update song cards
        document.querySelectorAll('.song-card').forEach(card => {
            card.classList.remove('active');
        });
        
        if (this.state.currentSong) {
            const activeCard = document.querySelector(`.song-card[data-song-id="${this.state.currentSong.id}"]`);
            if (activeCard) {
                activeCard.classList.add('active');
            }
        }
        
        // Update queue if visible
        const queueView = document.getElementById('queue-view');
        if (queueView && queueView.classList.contains('active')) {
            this.renderQueue();
        }
    }
    
    updateLikeButton() {
        if (!this.state.currentSong) return;
        
        const likedPlaylist = this.playlists.find(p => p.id === 'liked-songs');
        if (!likedPlaylist) return;
        
        const isLiked = likedPlaylist.songs.includes(this.state.currentSong.id);
        const likeIcon = this.likeBtn.querySelector('i');
        likeIcon.className = isLiked ? 'fas fa-heart' : 'far fa-heart';
    }
    
    switchView(viewName) {
        // Update navigation
        this.navItems.forEach(item => {
            item.classList.toggle('active', item.dataset.view === viewName);
        });
        
        // Update views
        this.views.forEach(view => {
            view.classList.remove('active');
        });
        
        const targetView = document.getElementById(`${viewName}-view`);
        if (targetView) {
            targetView.classList.add('active');
        }
        
        // Handle specific view logic
        switch(viewName) {
            case 'search':
                this.searchInput.focus();
                break;
            case 'library':
                this.renderLibrary();
                break;
            case 'queue':
                this.renderQueue();
                break;
            case 'lyrics':
                this.renderLyrics();
                break;
        }
    }
    
    renderSongs() {
        if (!this.songGrid) return;
        
        let filteredSongs = this.state.currentPlaylist;
        
        if (this.state.currentFilter !== 'all') {
            filteredSongs = filteredSongs.filter(song => song && song.type === this.state.currentFilter);
        }
        
        this.songGrid.innerHTML = '';
        
        if (filteredSongs.length === 0) {
            this.songGrid.innerHTML = '<p class="no-results">No songs in this playlist</p>';
            return;
        }
        
        filteredSongs.forEach(song => {
            if (!song) return;
            
            const songCard = this.createSongCard(song);
            this.songGrid.appendChild(songCard);
        });
    }
    
    createSongCard(song) {
        const card = document.createElement('div');
        card.classList.add('song-card');
        card.dataset.songId = song.id;
        
        if (this.state.currentSong && this.state.currentSong.id === song.id) {
            card.classList.add('active');
        }
        
        card.innerHTML = `
            <div class="song-art">
                <img src="${song.cover}" alt="${song.title}" onerror="this.style.display='none'">
                <i class="fas fa-music"></i>
                <button class="play-button">
                    <i class="fas fa-play"></i>
                </button>
            </div>
            <div class="song-info">
                <div class="song-title">${song.title}</div>
                <div class="song-artist">${song.artist}</div>
            </div>
        `;
        
        const playButton = card.querySelector('.play-button');
        playButton.addEventListener('click', (e) => {
            e.stopPropagation();
            this.safeExecute(() => this.playSong(song), `Failed to play ${song.title}`);
        });
        
        card.addEventListener('click', () => {
            this.safeExecute(() => this.playSong(song), `Failed to play ${song.title}`);
        });
        
        return card;
    }
    
    renderPlaylists() {
        if (!this.playlistList) return;
        
        this.playlistList.innerHTML = '';
        
        this.playlists.forEach(playlist => {
            const item = document.createElement('div');
            item.classList.add('playlist-item');
            item.dataset.playlistId = playlist.id;
            
            if (playlist.id === 'liked-songs') {
                item.innerHTML = `
                    <i class="fas fa-heart"></i>
                    <span>${playlist.name}</span>
                `;
            } else {
                item.innerHTML = `
                    <i class="fas fa-music"></i>
                    <span>${playlist.name}</span>
                    <button class="delete-playlist-btn" data-playlist-id="${playlist.id}">
                        <i class="fas fa-times"></i>
                    </button>
                `;
                
                const deleteBtn = item.querySelector('.delete-playlist-btn');
                deleteBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.deletePlaylist(playlist.id);
                });
            }
            
            item.addEventListener('click', () => {
                this.loadPlaylist(playlist.id);
                this.switchView('home');
                this.setActivePlaylist(playlist.id);
            });
            
            this.playlistList.appendChild(item);
        });
    }
    
    renderLibrary() {
        if (!this.libraryItems) return;
        
        this.libraryItems.innerHTML = '';
        
        this.playlists.forEach(playlist => {
            const item = document.createElement('div');
            item.classList.add('library-item');
            
            item.innerHTML = `
                <div class="library-item-icon">
                    <i class="fas fa-${playlist.id === 'liked-songs' ? 'heart' : 'music'}"></i>
                </div>
                <div class="library-item-title">${playlist.name}</div>
                <div class="library-item-count">${playlist.songs.length} songs</div>
            `;
            
            item.addEventListener('click', () => {
                this.loadPlaylist(playlist.id);
                this.switchView('home');
            });
            
            this.libraryItems.appendChild(item);
        });
    }
    
    renderQueue() {
        if (!this.queueList) return;
        
        if (this.state.songQueue.length === 0) {
            this.queueList.innerHTML = '<p class="no-results">No songs in queue</p>';
            return;
        }
        
        this.queueList.innerHTML = '';
        
        this.state.songQueue.forEach((song, index) => {
            const item = document.createElement('div');
            item.classList.add('queue-item');
            
            if (this.state.currentSong && this.state.currentSong.id === song.id) {
                item.classList.add('active');
            }
            
            item.innerHTML = `
                <div class="queue-item-number">${index + 1}</div>
                <div class="queue-item-info">
                    <div class="queue-item-title">${song.title}</div>
                    <div class="queue-item-artist">${song.artist}</div>
                </div>
                <div class="queue-item-duration">${song.duration}</div>
                <div class="queue-item-actions">
                    <button class="queue-item-action play-queue-btn" title="Play">
                        <i class="fas fa-play"></i>
                    </button>
                    <button class="queue-item-action remove-queue-btn" title="Remove">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            `;
            
            const playBtn = item.querySelector('.play-queue-btn');
            playBtn.addEventListener('click', () => this.playSong(song));
            
            const removeBtn = item.querySelector('.remove-queue-btn');
            removeBtn.addEventListener('click', () => this.removeFromQueue(index));
            
            this.queueList.appendChild(item);
        });
    }
    
    renderLyrics() {
        if (!this.state.currentSong) {
            this.lyricsSongTitle.textContent = "No song playing";
            this.lyricsSongArtist.textContent = "";
            this.lyricsContainer.innerHTML = '<div class="no-lyrics"><p>No song is currently playing.</p></div>';
            return;
        }
        
        this.lyricsSongTitle.textContent = this.state.currentSong.title;
        this.lyricsSongArtist.textContent = this.state.currentSong.artist;
        
        if (this.state.currentSong.lyrics && this.state.currentSong.lyrics.trim()) {
            this.lyricsContainer.innerHTML = `<div class="lyrics-text">${this.state.currentSong.lyrics}</div>`;
        } else {
            this.lyricsContainer.innerHTML = `
                <div class="no-lyrics">
                    <p>No lyrics available for this song.</p>
                    <button class="add-lyrics-btn" onclick="player.openAddLyricsModal()">Add Lyrics</button>
                </div>
            `;
        }
    }
    
    loadPlaylist(playlistId) {
        const playlist = this.playlists.find(p => p.id === playlistId);
        if (!playlist) return;
        
        this.state.currentPlaylist = playlist.songs
            .map(songId => this.songs.find(s => s.id === songId))
            .filter(Boolean);
        
        this.sectionTitle.textContent = playlist.name;
        this.sectionDescription.textContent = playlist.description;
        this.renderSongs();
        this.setActivePlaylist(playlistId);
    }
    
    setActivePlaylist(playlistId) {
        document.querySelectorAll('.playlist-item').forEach(item => {
            item.classList.toggle('active', item.dataset.playlistId === playlistId);
        });
    }
    
    toggleShuffle() {
        this.state.shuffleMode = !this.state.shuffleMode;
        this.shuffleBtn.classList.toggle('active', this.state.shuffleMode);
        this.showNotification(`Shuffle ${this.state.shuffleMode ? 'on' : 'off'}`);
    }
    
    toggleRepeat() {
        const modes = ['off', 'all', 'one'];
        const currentIndex = modes.indexOf(this.state.repeatMode);
        this.state.repeatMode = modes[(currentIndex + 1) % modes.length];
        
        this.repeatBtn.classList.toggle('active', this.state.repeatMode !== 'off');
        
        const messages = {
            'off': 'Repeat off',
            'all': 'Repeat all',
            'one': 'Repeat one'
        };
        
        this.showNotification(messages[this.state.repeatMode]);
    }
    
    toggleLike() {
        if (!this.state.currentSong) return;
        
        const likedPlaylist = this.playlists.find(p => p.id === 'liked-songs');
        if (!likedPlaylist) return;
        
        const songIndex = likedPlaylist.songs.indexOf(this.state.currentSong.id);
        
        if (songIndex === -1) {
            likedPlaylist.songs.push(this.state.currentSong.id);
            this.showNotification(`Added "${this.state.currentSong.title}" to Liked Songs`);
        } else {
            likedPlaylist.songs.splice(songIndex, 1);
            this.showNotification(`Removed "${this.state.currentSong.title}" from Liked Songs`);
        }
        
        this.updateLikeButton();
        this.saveToStorage();
        this.renderLibrary();
    }
    
    addToQueue() {
        if (!this.state.currentSong) return;
        
        if (!this.state.songQueue.find(s => s.id === this.state.currentSong.id)) {
            this.state.songQueue.push(this.state.currentSong);
            this.showNotification(`"${this.state.currentSong.title}" added to queue`);
        } else {
            this.showNotification(`"${this.state.currentSong.title}" is already in queue`);
        }
    }
    
    removeFromQueue(index) {
        if (index < 0 || index >= this.state.songQueue.length) return;
        
        const removedSong = this.state.songQueue[index];
        this.state.songQueue.splice(index, 1);
        
        this.renderQueue();
        this.showNotification(`"${removedSong.title}" removed from queue`);
    }
    
    clearQueue() {
        if (this.state.songQueue.length === 0) return;
        
        if (confirm('Are you sure you want to clear the queue?')) {
            this.state.songQueue = [];
            this.renderQueue();
            this.showNotification('Queue cleared');
        }
    }
    
    handleSearch() {
        const query = this.searchInput.value.toLowerCase().trim();
        
        if (!query) {
            this.searchResultsGrid.innerHTML = '<p class="no-results">Enter a search term to find songs</p>';
            return;
        }
        
        const results = this.songs.filter(song =>
            song.title.toLowerCase().includes(query) ||
            song.artist.toLowerCase().includes(query)
        );
        
        this.searchResultsGrid.innerHTML = '';
        
        if (results.length === 0) {
            this.searchResultsGrid.innerHTML = '<p class="no-results">No songs found matching your search</p>';
            return;
        }
        
        results.forEach(song => {
            const songCard = this.createSongCard(song);
            this.searchResultsGrid.appendChild(songCard);
        });
    }
    
    filterContent(filter) {
        this.state.currentFilter = filter;
        this.tabs.forEach(tab => {
            tab.classList.toggle('active', tab.dataset.tab === filter);
        });
        this.renderSongs();
    }
    
    openCreatePlaylistModal() {
        this.createPlaylistModal.classList.add('active');
        const nameInput = document.getElementById('playlist-name');
        if (nameInput) {
            nameInput.value = '';
            nameInput.focus();
        }
        const descInput = document.getElementById('playlist-description');
        if (descInput) {
            descInput.value = '';
        }
    }
    
    createPlaylist() {
        const nameInput = document.getElementById('playlist-name');
        const descInput = document.getElementById('playlist-description');
        
        if (!nameInput) return;
        
        const name = nameInput.value.trim();
        const description = descInput ? descInput.value.trim() : '';
        
        if (!name) {
            nameInput.focus();
            return;
        }
        
        const newPlaylist = {
            id: 'playlist-' + Date.now(),
            name,
            description,
            songs: []
        };
        
        this.playlists.push(newPlaylist);
        this.saveToStorage();
        this.renderPlaylists();
        this.renderLibrary();
        this.closeAllModals();
        this.showNotification(`Playlist "${name}" created successfully`);
    }
    
    deletePlaylist(playlistId) {
        if (playlistId === 'liked-songs' || playlistId === 'daily-mix-1') {
            this.showNotification('Cannot delete default playlists');
            return;
        }
        
        const playlist = this.playlists.find(p => p.id === playlistId);
        if (!playlist) return;
        
        if (confirm(`Are you sure you want to delete "${playlist.name}"?`)) {
            this.playlists = this.playlists.filter(p => p.id !== playlistId);
            this.saveToStorage();
            this.renderPlaylists();
            this.renderLibrary();
            this.showNotification(`Playlist "${playlist.name}" deleted`);
        }
    }
    
    openAddToPlaylistModal() {
        if (!this.state.currentSong) return;
        
        this.state.selectedSongForPlaylist = this.state.currentSong;
        this.addToPlaylistModal.classList.add('active');
        
        const playlistOptions = document.getElementById('playlist-options');
        if (!playlistOptions) return;
        
        playlistOptions.innerHTML = '';
        
        this.playlists.forEach(playlist => {
            const option = document.createElement('div');
            option.classList.add('playlist-option');
            
            const isSongInPlaylist = playlist.songs.includes(this.state.selectedSongForPlaylist.id);
            
            option.innerHTML = `
                <div class="playlist-option-title">${playlist.name}</div>
                <div class="playlist-option-count">${playlist.songs.length} songs</div>
                ${isSongInPlaylist ? '<i class="fas fa-check"></i>' : ''}
            `;
            
            option.addEventListener('click', () => {
                this.addSongToPlaylist(playlist.id, this.state.selectedSongForPlaylist.id);
            });
            
            playlistOptions.appendChild(option);
        });
    }
    
    addSongToPlaylist(playlistId, songId) {
        const playlist = this.playlists.find(p => p.id === playlistId);
        if (!playlist) return;
        
        const songIndex = playlist.songs.indexOf(songId);
        const song = this.songs.find(s => s.id === songId);
        
        if (songIndex === -1) {
            playlist.songs.push(songId);
            this.showNotification(`Added to ${playlist.name}`);
        } else {
            playlist.songs.splice(songIndex, 1);
            this.showNotification(`Removed from ${playlist.name}`);
        }
        
        this.saveToStorage();
        this.renderLibrary();
        this.closeAllModals();
        
        // Refresh current playlist if it's the one we modified
        const activePlaylist = document.querySelector('.playlist-item.active');
        if (activePlaylist && activePlaylist.dataset.playlistId === playlistId) {
            this.loadPlaylist(playlistId);
        }
    }
    
    openAddLyricsModal() {
        if (!this.state.currentSong) return;
        
        this.addLyricsModal.classList.add('active');
        const lyricsInput = document.getElementById('lyrics-text');
        if (lyricsInput) {
            lyricsInput.value = this.state.currentSong.lyrics || '';
            lyricsInput.focus();
        }
    }
    
    saveLyrics() {
        if (!this.state.currentSong) return;
        
        const lyricsInput = document.getElementById('lyrics-text');
        if (!lyricsInput) return;
        
        const lyrics = lyricsInput.value.trim();
        this.state.currentSong.lyrics = lyrics;
        this.saveToStorage();
        this.closeAllModals();
        
        // Update lyrics view if active
        const lyricsView = document.getElementById('lyrics-view');
        if (lyricsView && lyricsView.classList.contains('active')) {
            this.renderLyrics();
        }
        
        this.showNotification(`Lyrics ${lyrics ? 'saved' : 'removed'} for "${this.state.currentSong.title}"`);
    }
    
    closeAllModals() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.remove('active');
        });
    }
    
    formatTime(seconds) {
        if (isNaN(seconds) || seconds < 0) return '0:00';
        
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);
        return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
    }
    
    safeExecute(fn, errorMessage = 'An error occurred') {
        try {
            return fn();
        } catch (error) {
            console.error(errorMessage, error);
            this.showNotification(errorMessage);
            
            if (window.errorHandler) {
                window.errorHandler.showError('Operation Failed', errorMessage, () => fn());
            }
        }
    }
    
    showNotification(message) {
        if (!this.notificationContainer) {
            console.log('Notification:', message);
            return;
        }
        
        const notification = document.createElement('div');
        notification.classList.add('notification');
        notification.textContent = message;
        this.notificationContainer.appendChild(notification);
        
        // Show notification
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        // Hide notification after 3 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    this.notificationContainer.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}

// Initialize error handler and music player
let errorHandler;
let player;

document.addEventListener('DOMContentLoaded', () => {
    try {
        errorHandler = new ErrorHandler();
        window.errorHandler = errorHandler;
        
        setTimeout(() => {
            player = new HarmonyMusicPlayer();
            window.player = player;
        }, 100);
        
    } catch (error) {
        console.error('Failed to initialize application:', error);
        if (errorHandler) {
            errorHandler.showError('Initialization Failed', 'The application failed to start properly');
        }
    }
});