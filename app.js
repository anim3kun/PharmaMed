// База данных товаров (локальная)
const PRODUCTS_DB = [
    {
        id: "1",
        name: "Аспирин",
        description: "Обезболивающее и жаропонижающее средство. Эффективен при головной и зубной боли.",
        instructions: "Принимать после еды, запивая водой. Взрослым по 1-2 таблетки 3-4 раза в день.",
        activeIngredient: "Ацетилсалициловая кислота",
        category: "обезболивающие",
        price: 150,
        inStock: true,
        image: "💊"
    },
    {
        id: "2",
        name: "Парацетамол",
        description: "Жаропонижающее и обезболивающее. Помогает при простуде и гриппе.",
        instructions: "Не более 4 таблеток в сутки. Курс лечения не более 5 дней.",
        activeIngredient: "Парацетамол",
        category: "обезболивающие",
        price: 120,
        inStock: true,
        image: "💊"
    },
    {
        id: "3",
        name: "Ибупрофен",
        description: "Противовоспалительное, обезболивающее, жаропонижающее.",
        instructions: "Принимать во время или после еды. Максимальная суточная доза 1200 мг.",
        activeIngredient: "Ибупрофен",
        category: "обезболивающие",
        price: 200,
        inStock: true,
        image: "💊"
    },
    {
        id: "4",
        name: "Амоксициллин",
        description: "Антибиотик широкого спектра действия. Применяется при бактериальных инфекциях.",
        instructions: "Принимать строго по назначению врача. Курс не менее 7 дней.",
        activeIngredient: "Амоксициллин",
        category: "антибиотики",
        price: 350,
        inStock: true,
        image: "💉"
    },
    {
        id: "5",
        name: "Азитромицин",
        description: "Антибиотик группы макролидов. Эффективен при инфекциях дыхательных путей.",
        instructions: "Принимать 1 раз в день за час до еды. Курс 3 дня.",
        activeIngredient: "Азитромицин",
        category: "антибиотики",
        price: 450,
        inStock: true,
        image: "💉"
    },
    {
        id: "6",
        name: "Витамин C",
        description: "Повышает иммунитет, укрепляет стенки сосудов.",
        instructions: "По 1 таблетке в день во время еды.",
        activeIngredient: "Аскорбиновая кислота",
        category: "витамины",
        price: 80,
        inStock: true,
        image: "🍊"
    },
    {
        id: "7",
        name: "Компливит",
        description: "Комплекс витаминов и минералов для укрепления здоровья.",
        instructions: "По 1 таблетке в день после завтрака.",
        activeIngredient: "Комплекс витаминов A, B, C, D, E",
        category: "витамины",
        price: 350,
        inStock: true,
        image: "💊"
    },
    {
        id: "8",
        name: "Валидол",
        description: "Успокаивающее средство при болях в сердце.",
        instructions: "По 1 таблетке под язык до полного рассасывания.",
        activeIngredient: "Ментол",
        category: "сердечно-сосудистые",
        price: 70,
        inStock: true,
        image: "💊"
    },
    {
        id: "9",
        name: "Но-шпа",
        description: "Спазмолитик при болях в животе.",
        instructions: "По 1-2 таблетки 2-3 раза в день.",
        activeIngredient: "Дротаверин",
        category: "желудочно-кишечные",
        price: 180,
        inStock: true,
        image: "💊"
    },
    {
        id: "10",
        name: "Мезим",
        description: "Улучшает пищеварение при переедании.",
        instructions: "По 1-2 таблетки во время еды.",
        activeIngredient: "Панкреатин",
        category: "желудочно-кишечные",
        price: 250,
        inStock: false,
        image: "💊"
    }
];

// Класс для работы с локальным хранилищем
class LocalStorageDB {
    constructor() {
        this.init();
    }

    init() {
        if (!localStorage.getItem('products')) {
            localStorage.setItem('products', JSON.stringify(PRODUCTS_DB));
        }
        if (!localStorage.getItem('cart')) {
            localStorage.setItem('cart', JSON.stringify([]));
        }
        if (!localStorage.getItem('currentUser')) {
            localStorage.setItem('currentUser', JSON.stringify(null));
        }
        if (!localStorage.getItem('orders')) {
            localStorage.setItem('orders', JSON.stringify([]));
        }
        if (!localStorage.getItem('users')) {
            localStorage.setItem('users', JSON.stringify([]));
        }
    }

    getProducts() {
        return JSON.parse(localStorage.getItem('products'));
    }

    getCart() {
        return JSON.parse(localStorage.getItem('cart'));
    }

    saveCart(cart) {
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    getCurrentUser() {
        return JSON.parse(localStorage.getItem('currentUser'));
    }

    saveCurrentUser(user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
    }

    getOrders() {
        return JSON.parse(localStorage.getItem('orders'));
    }

    saveOrders(orders) {
        localStorage.setItem('orders', JSON.stringify(orders));
    }

    registerUser(email, password) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        
        if (users.find(u => u.email === email)) {
            return { success: false, error: 'Пользователь уже существует' };
        }
        
        users.push({
            id: Date.now().toString(),
            email,
            password: btoa(password),
            role: 'user',
            createdAt: new Date().toISOString()
        });
        
        localStorage.setItem('users', JSON.stringify(users));
        return { success: true };
    }

    loginUser(email, password) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email && atob(u.password) === password);
        
        if (user) {
            const { password, ...userWithoutPassword } = user;
            return { success: true, user: userWithoutPassword };
        }
        
        return { success: false, error: 'Неверный email или пароль' };
    }
}

const db = new LocalStorageDB();

// Основной код приложения
document.addEventListener('DOMContentLoaded', () => {
    const catalogContainer = document.getElementById('catalogContainer');
    const searchBtn = document.getElementById('searchBtn');
    const resetBtn = document.getElementById('resetBtn');
    const searchInput = document.getElementById('searchInput');
    const categorySelect = document.getElementById('categorySelect');
    const cartCount = document.getElementById('cartCount');
    const cartBtn = document.getElementById('cartBtn');
    const profileBtn = document.getElementById('profileBtn');
    const ordersBtn = document.getElementById('ordersBtn');

    let currentUser = db.getCurrentUser();

    const updateCartCount = () => {
        const cart = db.getCart();
        const total = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = total;
    };

    const filterProducts = () => {
        const searchQuery = searchInput.value.trim().toLowerCase();
        const category = categorySelect.value;
        let products = db.getProducts();

        if (searchQuery) {
            products = products.filter(product => 
                product.name.toLowerCase().includes(searchQuery) || 
                product.activeIngredient.toLowerCase().includes(searchQuery)
            );
        }

        if (category) {
            products = products.filter(product => product.category === category);
        }

        renderCatalog(products);
    };

    const renderCatalog = (products) => {
        if (!products || products.length === 0) {
            catalogContainer.innerHTML = '<div style="text-align:center; grid-column:1/-1; padding: 3rem;"><p style="font-size:1.2rem; color:#888;">❌ Товары не найдены</p></div>';
            return;
        }

        catalogContainer.innerHTML = '';
        products.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <div style="font-size: 3rem; text-align: center; margin-bottom: 0.5rem;">${product.image || '💊'}</div>
                <h3>${escapeHtml(product.name)}</h3>
                <p><strong>🔬 Вещество:</strong> ${escapeHtml(product.activeIngredient)}</p>
                <p><strong>📂 Категория:</strong> ${escapeHtml(product.category)}</p>
                <p class="price">${product.price} ₽</p>
                <p><strong>📋 Описание:</strong> ${escapeHtml(product.description)}</p>
                <p><strong>📖 Инструкция:</strong> ${escapeHtml(product.instructions.substring(0, 60))}${product.instructions.length > 60 ? '...' : ''}</p>
                <p><strong>📦 Наличие:</strong> ${product.inStock ? '✅ В наличии' : '❌ Нет в наличии'}</p>
                <button onclick="addToCart('${product.id}')" 
                        ${!product.inStock ? 'disabled style="opacity:0.5;"' : ''}>
                    ${product.inStock ? '🛒 Добавить в корзину' : '❌ Нет в наличии'}
                </button>
            `;
            catalogContainer.appendChild(card);
        });
    };

    const escapeHtml = (str) => {
        if (!str) return '';
        return str.replace(/[&<>]/g, function(m) {
            if (m === '&') return '&amp;';
            if (m === '<') return '&lt;';
            if (m === '>') return '&gt;';
            return m;
        });
    };

    window.addToCart = (productId) => {
        const cart = db.getCart();
        const products = db.getProducts();
        const product = products.find(p => p.id === productId);
        
        if (!product || !product.inStock) {
            alert('❌ Товар временно отсутствует!');
            return;
        }

        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                quantity: 1
            });
        }
        
        db.saveCart(cart);
        updateCartCount();
        
        const btn = event.target;
        const originalText = btn.textContent;
        btn.textContent = '✓ Добавлено!';
        btn.style.background = '#27ae60';
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
        }, 1000);
    };

    const showCart = () => {
        const cart = db.getCart();
        
        if (cart.length === 0) {
            alert('🛒 Корзина пуста! Добавьте товары.');
            return;
        }

        let modalHtml = `
            <div style="max-height: 400px; overflow-y: auto;">
                ${cart.map((item, index) => `
                    <div class="cart-item">
                        <div>
                            <strong>${escapeHtml(item.name)}</strong><br>
                            ${item.price} ₽ × ${item.quantity} = ${item.price * item.quantity} ₽
                        </div>
                        <div>
                            <button onclick="updateQuantity('${item.id}', ${item.quantity - 1})">-</button>
                            <span style="margin: 0 10px;">${item.quantity}</span>
                            <button onclick="updateQuantity('${item.id}', ${item.quantity + 1})">+</button>
                            <button onclick="removeFromCart('${item.id}')" style="background: #ff4757;">🗑️</button>
                        </div>
                    </div>
                `).join('')}
            </div>
            <hr style="border-color: rgba(0,255,136,0.2); margin: 1rem 0;">
            <div style="text-align: right; font-size: 1.3rem; margin: 1rem 0;">
                <strong>ИТОГО: ${cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)} ₽</strong>
            </div>
            <div style="display: flex; gap: 10px;">
                <button onclick="checkout()" class="btn-primary" style="flex: 1;">✅ Оформить заказ</button>
                <button onclick="clearCart()" class="btn-secondary" style="flex: 1; background: #ff4757;">🗑️ Очистить</button>
                <button onclick="closeCartModal()" class="btn-secondary" style="flex: 1;">✖️ Закрыть</button>
            </div>
        `;

        showModal('Корзина', modalHtml);
    };

    window.updateQuantity = (productId, newQuantity) => {
        if (newQuantity <= 0) {
            removeFromCart(productId);
            return;
        }
        
        const cart = db.getCart();
        const item = cart.find(i => i.id === productId);
        if (item) {
            item.quantity = newQuantity;
            db.saveCart(cart);
            updateCartCount();
            showCart();
        }
    };

    window.removeFromCart = (productId) => {
        let cart = db.getCart();
        cart = cart.filter(item => item.id !== productId);
        db.saveCart(cart);
        updateCartCount();
        showCart();
    };

    window.clearCart = () => {
        if (confirm('🗑️ Очистить всю корзину?')) {
            db.saveCart([]);
            updateCartCount();
            showCart();
        }
    };

    window.checkout = () => {
        const cart = db.getCart();
        if (cart.length === 0) {
            alert('Корзина пуста!');
            return;
        }

        const user = db.getCurrentUser();
        if (!user) {
            alert('⚠️ Для оформления заказа необходимо войти в профиль!');
            showProfile();
            return;
        }

        const phone = prompt('📞 Введите номер телефона для доставки:', '+7');
        if (!phone) return;
        
        const address = prompt('🏠 Введите адрес доставки:');
        if (!address) return;
        
        const paymentMethod = confirm('💳 Оплата картой? (OK - карта, Отмена - наличные)') ? 'card' : 'cash';
        
        const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        const order = {
            id: Date.now().toString(),
            userId: user.id,
            items: [...cart],
            totalAmount,
            contactData: { phone, address },
            paymentMethod,
            status: 'new',
            createdAt: new Date().toISOString()
        };
        
        const orders = db.getOrders();
        orders.push(order);
        db.saveOrders(orders);
        
        db.saveCart([]);
        updateCartCount();
        
        alert(`✅ Заказ №${order.id.slice(-6)} оформлен!\n💰 Сумма: ${totalAmount} ₽\n💳 Оплата: ${paymentMethod === 'card' ? 'Карта' : 'Наличные'}\n🏠 Доставка: ${address}\n\n🙏 Спасибо за покупку!`);
        
        closeModal();
    };

    const showProfile = () => {
        const user = db.getCurrentUser();
        
        let content = '';
        if (user) {
            content = `
                <div style="text-align: center;">
                    <div style="font-size: 4rem;">👤</div>
                    <h3 style="color: #00ff88;">${escapeHtml(user.email)}</h3>
                    <p>Роль: ${user.role === 'admin' ? 'Администратор' : 'Покупатель'}</p>
                    <button onclick="logout()" class="btn-secondary" style="background: #ff4757; margin-top: 20px;">🚪 Выйти</button>
                </div>
            `;
        } else {
            content = `
                <div>
                    <h3 style="color: #00ff88;">Вход</h3>
                    <input type="email" id="loginEmail" placeholder="Email" style="width: 100%; margin-bottom: 10px;">
                    <input type="password" id="loginPassword" placeholder="Пароль" style="width: 100%; margin-bottom: 10px;">
                    <button onclick="login()" class="btn-primary" style="width: 100%; margin-bottom: 10px;">Войти</button>
                    
                    <hr style="margin: 20px 0; border-color: rgba(0,255,136,0.2);">
                    
                    <h3 style="color: #00ff88;">Регистрация</h3>
                    <input type="email" id="regEmail" placeholder="Email" style="width: 100%; margin-bottom: 10px;">
                    <input type="password" id="regPassword" placeholder="Пароль (мин. 6 символов)" style="width: 100%; margin-bottom: 10px;">
                    <button onclick="register()" class="btn-primary" style="width: 100%; background: #3498db;">Зарегистрироваться</button>
                </div>
            `;
        }
        
        showModal('Личный кабинет', content);
    };

    window.login = () => {
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        if (!email || !password) {
            alert('Заполните все поля!');
            return;
        }
        
        const result = db.loginUser(email, password);
        
        if (result.success) {
            db.saveCurrentUser(result.user);
            currentUser = result.user;
            alert(`✅ Добро пожаловать, ${email}!`);
            closeModal();
            updateUI();
        } else {
            alert('❌ ' + result.error);
        }
    };

    window.register = () => {
        const email = document.getElementById('regEmail').value;
        const password = document.getElementById('regPassword').value;
        
        if (!email || !password) {
            alert('Заполните все поля!');
            return;
        }
        
        if (password.length < 6) {
            alert('Пароль должен быть не менее 6 символов!');
            return;
        }
        
        const result = db.registerUser(email, password);
        
        if (result.success) {
            alert('✅ Регистрация успешна! Теперь войдите.');
            document.getElementById('loginEmail').value = email;
            document.getElementById('loginPassword').value = '';
        } else {
            alert('❌ ' + result.error);
        }
    };

    window.logout = () => {
        db.saveCurrentUser(null);
        currentUser = null;
        alert('🚪 Вы вышли из аккаунта');
        closeModal();
        updateUI();
    };

    const showOrders = () => {
        const user = db.getCurrentUser();
        
        if (!user) {
            alert('⚠️ Войдите в профиль, чтобы увидеть историю заказов!');
            showProfile();
            return;
        }
        
        const orders = db.getOrders();
        const userOrders = orders.filter(order => order.userId === user.id);
        
        if (userOrders.length === 0) {
            showModal('Мои заказы', '<p style="text-align: center; padding: 2rem;">📭 У вас пока нет заказов</p>');
            return;
        }
        
        const statusMap = {
            'new': '🟡 Новый',
            'processing': '🟠 В обработке',
            'delivered': '✅ Доставлен',
            'cancelled': '❌ Отменен'
        };
        
        let content = '<div>';
        userOrders.reverse().forEach(order => {
            content += `
                <div class="order-card">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                        <strong>📝 Заказ #${order.id.slice(-6)}</strong>
                        <span class="order-status status-${order.status}">${statusMap[order.status]}</span>
                    </div>
                    <div><strong>📅 Дата:</strong> ${new Date(order.createdAt).toLocaleString()}</div>
                    <div><strong>💰 Сумма:</strong> ${order.totalAmount} ₽</div>
                    <div><strong>💳 Оплата:</strong> ${order.paymentMethod === 'card' ? 'Карта' : 'Наличные'}</div>
                    <div><strong>🏠 Адрес:</strong> ${order.contactData.address}</div>
                    <div><strong>📞 Телефон:</strong> ${order.contactData.phone}</div>
                    <hr style="border-color: rgba(0,255,136,0.1); margin: 10px 0;">
                    <div><strong>Товары:</strong></div>
                    ${order.items.map(item => `
                        <div>• ${item.name} - ${item.quantity} шт × ${item.price} ₽ = ${item.quantity * item.price} ₽</div>
                    `).join('')}
                </div>
            `;
        });
        content += '</div>';
        
        showModal('Мои заказы', content);
    };

    let currentModal = null;
    
    const showModal = (title, content) => {
        closeModal();
        
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.style.display = 'block';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-modal" style="float: right; font-size: 28px; cursor: pointer;">&times;</span>
                <h2>${title}</h2>
                <div id="modalBody">${content}</div>
            </div>
        `;
        
        document.body.appendChild(modal);
        currentModal = modal;
        
        modal.querySelector('.close-modal').onclick = closeModal;
        modal.onclick = (e) => {
            if (e.target === modal) closeModal();
        };
    };
    
    window.closeModal = () => {
        if (currentModal) {
            currentModal.remove();
            currentModal = null;
        }
    };
    
    window.closeCartModal = () => {
        closeModal();
    };

    const updateUI = () => {
        const user = db.getCurrentUser();
        if (user) {
            profileBtn.innerHTML = `👤 <span>${user.email.split('@')[0]}</span>`;
        } else {
            profileBtn.innerHTML = `👤 <span>Профиль</span>`;
        }
    };

    searchBtn.addEventListener('click', filterProducts);
    resetBtn.addEventListener('click', () => {
        searchInput.value = '';
        categorySelect.value = '';
        filterProducts();
    });
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') filterProducts();
    });
    cartBtn.addEventListener('click', showCart);
    profileBtn.addEventListener('click', showProfile);
    ordersBtn.addEventListener('click', showOrders);

    filterProducts();
    updateCartCount();
    updateUI();
});