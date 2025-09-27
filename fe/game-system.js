// Game System - Quản lý điểm, tiền, level, thời tiết
class SmartFarmGame {
    constructor() {
        this.gameState = {
            money: 100,        // Tiền ban đầu
            level: 1,          // Level hiện tại
            xp: 0,            // Experience points
            difficulty: 'medium' // Độ khó
        };
        
        this.weatherState = {
            temperature: 25,
            condition: 'sunny',
            humidity: 60,
            windSpeed: 5,
            windDirection: 'Bắc'
        };
        
        this.init();
    }
    
    init() {
        this.loadGameState();
        this.updateUI();
        this.startWeatherUpdates();
        this.setupGlobalFunctions();
    }
    
    // Lưu trữ game state
    saveGameState() {
        localStorage.setItem('smartFarmGame', JSON.stringify(this.gameState));
    }
    
    loadGameState() {
        const saved = localStorage.getItem('smartFarmGame');
        if (saved) {
            this.gameState = { ...this.gameState, ...JSON.parse(saved) };
        }
    }
    
    // Cập nhật UI
    updateUI() {
        const moneyEl = document.getElementById('money');
        const levelEl = document.getElementById('level');
        const xpEl = document.getElementById('xp');
        
        if (moneyEl) moneyEl.textContent = this.gameState.money;
        if (levelEl) levelEl.textContent = this.gameState.level;
        if (xpEl) xpEl.textContent = this.gameState.xp;
    }
    
    // Lấy dữ liệu thời tiết thật từ API
    async updateWeather() {
        try {
            const response = await fetch('http://localhost:8000/weather/current');
            if (!response.ok) {
                throw new Error('Không thể kết nối API');
            }
            
            const data = await response.json();
            if (data.current_weather) {
                const weather = data.current_weather;
                
                this.weatherState.temperature = weather.temperature;
                this.weatherState.condition = this.mapWeatherCode(weather.weather_code);
                this.weatherState.humidity = weather.precipitation;
                this.weatherState.windSpeed = weather.wind_speed;
                this.weatherState.windDirection = weather.wind_direction;
                
                console.log('Weather updated from API:', this.weatherState);
                return true;
            }
        } catch (error) {
            console.error('Error fetching weather:', error);
        }
        
        // Fallback weather nếu API không hoạt động
        this.useFallbackWeather();
        return false;
    }
    
    mapWeatherCode(weatherCode) {
        if (weatherCode === 0 || weatherCode === 1) return 'sunny';
        if (weatherCode === 2 || weatherCode === 3) return 'cloudy';
        if (weatherCode >= 51 && weatherCode <= 82) return 'rainy';
        if (weatherCode === 95 || weatherCode === 96 || weatherCode === 99) return 'stormy';
        if (weatherCode === 45 || weatherCode === 48) return 'foggy';
        return 'cloudy';
    }
    
    useFallbackWeather() {
        const conditions = ['sunny', 'cloudy', 'rainy', 'stormy'];
        const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];
        
        this.weatherState.condition = randomCondition;
        this.weatherState.temperature = 20 + Math.random() * 20;
    }
    
    // Cập nhật thời tiết định kỳ
    startWeatherUpdates() {
        // Cập nhật ngay lập tức
        this.updateWeather();
        
        // Cập nhật mỗi 30 giây
        setInterval(() => {
            this.updateWeather();
        }, 30000);
    }
    
    // Tính điểm dựa trên hành động và thời tiết
    calculatePoints(action, module = 'general') {
        let basePoints = 10;
        let moneyEarned = 5;
        let penalty = false;
        let penaltyReason = "";
        
        switch (module) {
            case 'greenhouse':
                switch (action) {
                    case 'irrigate':
                    case 'tưới nước':
                        if (this.weatherState.condition === 'sunny' && this.weatherState.temperature > 35) {
                            // Trời nắng gắt - tưới cây gây sốc nhiệt
                            basePoints = -15; moneyEarned = -10;
                            penalty = true;
                            penaltyReason = "Sốc nhiệt! Tưới cây khi trời nắng gắt làm cây bị hại";
                        } else if (this.weatherState.condition === 'sunny' && this.weatherState.temperature > 30) {
                            basePoints = 20; moneyEarned = 15;
                        } else if (this.weatherState.condition === 'sunny') {
                            basePoints = 15; moneyEarned = 10;
                        } else if (this.weatherState.condition === 'rainy') {
                            basePoints = -5; moneyEarned = -3;
                            penalty = true;
                            penaltyReason = "Thừa nước! Tưới khi trời mưa làm cây úng nước";
                        } else if (this.weatherState.condition === 'stormy') {
                            basePoints = -10; moneyEarned = -5;
                            penalty = true;
                            penaltyReason = "Nguy hiểm! Tưới cây khi bão có thể làm cây bị hư hại";
                        }
                        break;
                    case 'heating_light_normal':
                    case 'heating_light_strong':
                    case 'đèn sưởi':
                        if (this.weatherState.temperature < 15) {
                            basePoints = 20; moneyEarned = 15;
                        } else if (this.weatherState.temperature < 20) {
                            basePoints = 15; moneyEarned = 10;
                        } else if (this.weatherState.temperature > 35) {
                            basePoints = -10; moneyEarned = -5;
                            penalty = true;
                            penaltyReason = "Quá nóng! Bật sưởi khi trời nóng làm cây bị stress nhiệt";
                        } else if (this.weatherState.temperature > 30) {
                            basePoints = -5; moneyEarned = -3;
                            penalty = true;
                            penaltyReason = "Không cần thiết! Trời nóng không cần sưởi";
                        }
                        break;
                    case 'fertilize':
                    case 'bón phân':
                        basePoints = 12; moneyEarned = 8;
                        break;
                    case 'toggle_curtain':
                    case 'mở/đóng rèm':
                        if (this.weatherState.condition === 'sunny') {
                            basePoints = 10; moneyEarned = 6;
                        } else {
                            basePoints = 8; moneyEarned = 5;
                        }
                        break;
                }
                break;
                
            case 'barn':
                switch (action) {
                    case 'feed_mixing':
                    case 'trộn thức ăn':
                        if (this.weatherState.condition === 'sunny' && this.weatherState.temperature > 25) {
                            basePoints = 15; moneyEarned = 12;
                        } else if (this.weatherState.condition === 'stormy') {
                            basePoints = -5; moneyEarned = -3;
                            penalty = true;
                            penaltyReason = "Stress! Gia súc bị stress khi bão, cho ăn không hiệu quả";
                        } else {
                            basePoints = 12; moneyEarned = 8;
                        }
                        break;
                    case 'auto_drinking':
                    case 'cho uống nước':
                        if (this.weatherState.condition === 'sunny' && this.weatherState.temperature > 30) {
                            basePoints = 18; moneyEarned = 14;
                        } else if (this.weatherState.condition === 'sunny') {
                            basePoints = 15; moneyEarned = 10;
                        } else if (this.weatherState.condition === 'rainy') {
                            basePoints = -3; moneyEarned = -2;
                            penalty = true;
                            penaltyReason = "Thừa nước! Gia súc đã uống nước mưa";
                        } else if (this.weatherState.condition === 'stormy') {
                            basePoints = -8; moneyEarned = -5;
                            penalty = true;
                            penaltyReason = "Nguy hiểm! Cho uống nước khi bão có thể gây stress";
                        }
                        break;
                    case 'auto_conveyor':
                    case 'cho ăn tự động':
                        basePoints = 12; moneyEarned = 8;
                        break;
                    case 'heating_light':
                    case 'đèn sưởi':
                        if (this.weatherState.temperature < 10) {
                            basePoints = 20; moneyEarned = 15;
                        } else if (this.weatherState.temperature > 35) {
                            basePoints = -15; moneyEarned = -10;
                            penalty = true;
                            penaltyReason = "Quá nóng! Bật sưởi khi trời nóng làm gia súc stress nhiệt";
                        } else if (this.weatherState.temperature > 30) {
                            basePoints = -8; moneyEarned = -5;
                            penalty = true;
                            penaltyReason = "Không cần thiết! Trời nóng không cần sưởi";
                        } else {
                            basePoints = 15; moneyEarned = 10;
                        }
                        break;
                    case 'shower':
                    case 'tắm':
                        if (this.weatherState.condition === 'sunny') {
                            basePoints = 15; moneyEarned = 10;
                        } else if (this.weatherState.condition === 'stormy') {
                            basePoints = -8; moneyEarned = -5;
                            penalty = true;
                            penaltyReason = "Nguy hiểm! Tắm gia súc khi bão có thể gây cảm lạnh";
                        } else {
                            basePoints = 12; moneyEarned = 8;
                        }
                        break;
                    case 'ventilation':
                    case 'quạt thông gió':
                        if (this.weatherState.condition === 'stormy') {
                            basePoints = -5; moneyEarned = -3;
                            penalty = true;
                            penaltyReason = "Nguy hiểm! Bật quạt khi bão có thể gây gió lùa";
                        } else {
                            basePoints = 10; moneyEarned = 6;
                        }
                        break;
                }
                break;
        }
        
        return { points: basePoints, money: moneyEarned, penalty: penalty, penaltyReason: penaltyReason };
    }
    
    // Thêm điểm và tiền
    addReward(action, module = 'general') {
        const reward = this.calculatePoints(action, module);
        
        // Đảm bảo không bị âm tiền hoặc XP
        this.gameState.money = Math.max(0, this.gameState.money + reward.money);
        this.gameState.xp = Math.max(0, this.gameState.xp + reward.points);
        
        // Kiểm tra level up
        const xpNeeded = this.gameState.level * 100;
        if (this.gameState.xp >= xpNeeded) {
            this.gameState.level++;
            this.gameState.xp = 0;
            this.showNotification(`🎉 Level Up! Bạn đã lên level ${this.gameState.level}!`, 'warning');
        }
        
        this.updateUI();
        this.saveGameState();
        
        return reward;
    }
    
    // Hiển thị thông báo
    showNotification(message, type = 'success') {
        // Xóa notification cũ
        const existing = document.querySelector('.game-notification');
        if (existing) {
            existing.remove();
        }
        
        const notification = document.createElement('div');
        notification.className = `game-notification ${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
    
    // Setup các hàm global để các module khác có thể sử dụng
    setupGlobalFunctions() {
        window.gameSystem = this;
        window.addGameReward = (action, module) => this.addReward(action, module);
        window.showGameNotification = (message, type) => this.showNotification(message, type);
        window.getWeatherState = () => this.weatherState;
        window.getGameState = () => this.gameState;
    }
}

// Khởi tạo game system khi DOM load xong
document.addEventListener('DOMContentLoaded', function() {
    window.smartFarmGame = new SmartFarmGame();
});

