let suppliers = JSON.parse(localStorage.getItem('suppliers')) || [];
        let products = JSON.parse(localStorage.getItem('products')) || [];
        let salesHistory = JSON.parse(localStorage.getItem('salesHistory')) || [];
        let closedBoxReports = JSON.parse(localStorage.getItem('closedBoxReports')) || [];
        let users = JSON.parse(localStorage.getItem('users')) || [];
        let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
        let isNewSale = false;

        const mainAppContainer = document.getElementById('main-app-container');
        const firstTimeModal = document.getElementById('first-time-setup-modal');
        const firstUserForm = document.getElementById('first-user-form');
        const tabButtons = document.querySelectorAll('.tab-button');
        const tabContents = document.querySelectorAll('.tab-content');
        const homeTotalProducts = document.getElementById('home-total-products');
        const homeDailySalesCount = document.getElementById('home-daily-sales-count');
        const homeDailyEarnings = document.getElementById('home-daily-earnings');
        const homeTopProduct = document.getElementById('home-top-product');
        const homeAddProductButton = document.getElementById('home-add-product-button');
        const reportsDailyEarnings = document.getElementById('reports-daily-earnings');
        const salesChartCanvas = document.getElementById('sales-chart');
        let salesChartInstance = null;
        const productFormContainer = document.getElementById('product-form-container');
        const addProductButton = document.getElementById('add-product-button');
        const productForm = document.getElementById('product-form');
        const productNameInput = document.getElementById('product-name');
        const productImageInput = document.getElementById('product-image');
        const productQuantityInput = document.getElementById('product-quantity');
        const productPriceInput = document.getElementById('product-price');
        const productFormTitle = document.getElementById('product-form-title');
        const submitProductButton = document.getElementById('submit-product-button');
        const cancelAddButton = document.getElementById('cancel-add-button');
        let editingProductIndex = -1;
        const inventorySearchInput = document.getElementById('inventory-search-input');
        const availableProductsGrid = document.getElementById('available-products-grid');
        const cartList = document.getElementById('cart-list');
        const totalMonto = document.getElementById('total-monto');
        const checkoutButton = document.getElementById('checkout-button');
        const productSearchInput = document.getElementById('product-search');
        const deleteAllInventoryButton = document.getElementById('delete-all-inventory-button');
        const closeBoxButton = document.getElementById('close-box-button');
        const closedReportsContainer = document.getElementById('closed-reports-container');
        const messageBox = document.getElementById('message-box');
        const messageText = document.getElementById('message-text');
        const confirmModal = document.getElementById('confirm-modal');
        const confirmMessage = document.getElementById('confirm-message');
        const logoutButton = document.getElementById('logout-button');
        let confirmCallback = null;
        const userProfileName = document.getElementById('user-profile-name');
        const userProfileIcon = document.getElementById('user-profile-icon');
        const receiptModal = document.getElementById('receipt-modal');
        const closeReceiptModal = document.getElementById('close-receipt-modal');
        const printReceiptButton = document.getElementById('print-receipt-button');
        const montoPagadoInput = document.getElementById('monto-pagado');
        const vueltoMonto = document.getElementById('vuelto-monto');
        const loadingOverlay = document.getElementById('loading-overlay');
        const loadingText = document.getElementById('loading-text');
        let cart = {};
        const reportDetailsModal = document.getElementById('report-details-modal');
        const reportModalTitle = document.getElementById('report-modal-title');
        const reportModalTotal = document.getElementById('report-modal-total');
        const reportModalItems = document.getElementById('report-modal-items');
        const downloadReportButton = document.getElementById('download-report-button');
        const closeReportModalButton = document.getElementById('close-report-modal-button');
        const showAddUserButton = document.getElementById('show-add-user-button');
        const addUserFormContainer = document.getElementById('add-user-form-container');
        const cancelAddUserButton = document.getElementById('cancel-add-user-button');
        const userForm = document.getElementById('user-form');
        const userEmailInput = document.getElementById('user-email');
        const userUsernameInput = document.getElementById('user-username');
        const userPasswordInput = document.getElementById('user-password');
        const userPhoneInput = document.getElementById('user-phone');
        const userAddressInput = document.getElementById('user-address');
        const usersTableBody = document.getElementById('users-table-body');
        const configUserForm = document.getElementById('config-user-form');
        const configPasswordForm = document.getElementById('config-password-form');
        const themeSelector = document.getElementById('theme-selector');
        const languageSelector = document.getElementById('language-selector');
        const configAdminForm = document.getElementById('config-admin-form');
        const welcomeModal = document.getElementById('welcome-modal');
        const closeWelcomeModalButton = document.getElementById('close-welcome-modal-button');
        const invoiceSearchInput = document.getElementById('invoice-search-input');
        const invoiceDetailsModal = document.getElementById('invoice-details-modal');

        // Tour elements
        const tourConfirmModal = document.getElementById('tour-confirm-modal');
        const startTourButton = document.getElementById('start-tour-button');
        const skipTourButton = document.getElementById('skip-tour-button');
        const tourTooltip = document.getElementById('tour-tooltip');
        const tourTitle = document.getElementById('tour-title');
        const tourContent = document.getElementById('tour-content');
        const tourNextButton = document.getElementById('tour-next-button');
        const tourExitButton = document.getElementById('tour-exit-button');
        let currentTourStep = 0;
        let highlightedElement = null;

        // --- TOUR LOGIC ---
        const tourSteps = [
            { element: '#tab-home', title: 'Panel de Inicio', content: 'Aquí tienes un resumen de tu actividad diaria: total de productos, ventas y ganancias. Es el punto de partida para gestionar tu negocio.' },
            { element: '#tab-inventory', title: 'Pestaña de Inventario', content: 'Desde aquí puedes gestionar todos tus productos. Vamos a ver cómo agregar uno nuevo.', onBefore: () => setActiveTab('inventory') },
            { element: '#add-product-button', title: 'Agregar Nuevo Producto', content: 'Haz clic en este botón para abrir el formulario y registrar un nuevo artículo en tu inventario.' },
            { element: '#product-form-container', title: 'Formulario de Producto', content: 'Rellena los campos con la información del producto y haz clic en "Guardar". Para este tour, puedes cancelarlo cuando terminemos aquí.', onBefore: () => { if (productFormContainer.classList.contains('hidden')) addProductButton.click(); } },
            { element: '#inventory-grid', title: 'Editar y Eliminar Productos', content: 'Cada producto en esta cuadrícula tiene botones para editar su información o eliminarlo del inventario.', onBefore: () => { if (!productFormContainer.classList.contains('hidden')) cancelAddButton.click(); if(products.length === 0) { products.push({name: "Producto de Ejemplo", image: "", quantity: 10, price: 9.99}); renderProducts(); } } },
            { element: '#delete-all-inventory-button', title: 'Vaciar Inventario', content: 'Este botón te permite eliminar TODOS los productos a la vez. ¡Úsalo con cuidado!', onBefore: () => setActiveTab('inventory') },
            { element: '#tab-sales', title: 'Pestaña de Ventas', content: 'Este es el punto de venta (POS). Aquí puedes seleccionar productos para agregarlos al carrito y registrar una nueva venta.', onBefore: () => setActiveTab('sales') },
            { element: '#tab-reports', title: 'Pestaña de Reportes', content: 'Aquí encontrarás resúmenes de tus ventas y podrás realizar el cierre de caja diario.', onBefore: () => setActiveTab('reports') },
            { element: '#close-box-button', title: 'Cerrar Caja', content: 'Al final del día, haz clic aquí para calcular las ventas totales y generar un reporte de cierre. Esto reiniciará las estadísticas diarias.' },
            { element: '#closed-reports-container', title: 'Informes de Cierre', content: 'Los reportes de cierres de caja se guardan aquí. Puedes ver los detalles, descargarlos en PDF o eliminarlos.', onBefore: () => { if(closedBoxReports.length === 0) { closedBoxReports.push({ date: new Date().toLocaleString(), total: 150.50, items: [{name: 'Item Ejemplo', price: 150.50, quantity: 1}], seller: 'Tour' }); renderClosedBoxReports(); } } },
            { element: '#tab-users', title: 'Pestaña de Usuarios', content: 'Gestiona quién tiene acceso al sistema. Puedes registrar hasta dos usuarios.', onBefore: () => setActiveTab('users') },
            { element: '#show-add-user-button', title: 'Registrar Nuevo Usuario', content: 'Usa este botón para añadir un segundo usuario (cajero o socio) al sistema. Él/ella tendrá su propio acceso.', onBefore: () => { if (!addUserFormContainer.classList.contains('hidden')) cancelAddUserButton.click(); } },
            { element: '#tab-configuration', title: 'Pestaña de Configuración', content: 'Finalmente, aquí puedes cambiar tus datos personales, tu contraseña y las credenciales de administrador principal.', onBefore: () => setActiveTab('configuration') }
        ];

        function startTour() {
            currentTourStep = 0;
            tourConfirmModal.classList.add('hidden');
            document.body.style.overflow = 'hidden';
            showTourStep(currentTourStep);
            tourNextButton.addEventListener('click', nextTourStep);
            tourExitButton.addEventListener('click', endTour);
        }

        function endTour() {
            tourTooltip.classList.add('hidden');
            if (highlightedElement) {
                highlightedElement.classList.remove('tour-highlight');
                highlightedElement = null;
            }
            document.body.style.overflow = 'auto';
            tourNextButton.removeEventListener('click', nextTourStep);
            tourExitButton.removeEventListener('click', endTour);
            products = products.filter(p => p.name !== "Producto de Ejemplo");
            closedBoxReports = closedBoxReports.filter(r => r.seller !== "Tour");
            saveProducts();
            localStorage.setItem('closedBoxReports', JSON.stringify(closedBoxReports));
            updateUI();
        }

        function nextTourStep() {
            currentTourStep++;
            if (currentTourStep < tourSteps.length) {
                showTourStep(currentTourStep);
            } else {
                endTour();
            }
        }

        function showTourStep(index) {
            const step = tourSteps[index];
            if (!step) { endTour(); return; }

            if (highlightedElement) {
                highlightedElement.classList.remove('tour-highlight');
            }
            
            if (step.onBefore) step.onBefore();
            
            setTimeout(() => {
                const targetElement = document.querySelector(step.element);
                if (!targetElement) { console.warn(`Tour element not found: ${step.element}.`); nextTourStep(); return; }

                highlightedElement = targetElement;
                highlightedElement.classList.add('tour-highlight');
                highlightedElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
                
                tourTitle.textContent = step.title;
                tourContent.textContent = step.content;
                
                const targetRect = targetElement.getBoundingClientRect();
                tourTooltip.classList.remove('hidden');
                
                const tooltipRect = tourTooltip.getBoundingClientRect();
                let top = targetRect.bottom + 15;
                let left = targetRect.left + (targetRect.width / 2) - (tooltipRect.width / 2);

                if (top + tooltipRect.height > window.innerHeight) top = targetRect.top - tooltipRect.height - 15;
                if (left < 10) left = 10;
                if (left + tooltipRect.width > window.innerWidth) left = window.innerWidth - tooltipRect.width - 10;
                if (top < 10) top = 10;

                tourTooltip.style.top = `${top}px`;
                tourTooltip.style.left = `${left}px`;

                tourNextButton.textContent = (index === tourSteps.length - 1) ? 'Finalizar Tour' : 'Siguiente';
            }, 150);
        }
        // --- END TOUR LOGIC ---

        function showLoading(text = 'Cargando...') { loadingText.textContent = text; loadingOverlay.classList.remove('hidden'); }
        function hideLoading() { loadingOverlay.classList.add('hidden'); }
        function showMessage(type, message) {
            messageBox.className = 'message-box show ' + type;
            messageText.textContent = message;
            setTimeout(() => { messageBox.classList.remove('show'); }, 2000);
        }
        function showConfirmModal(message, callback) {
            confirmMessage.textContent = message; confirmCallback = callback; confirmModal.classList.remove('hidden');
        }
        function hideConfirmModal() { confirmModal.classList.add('hidden'); confirmCallback = null; }
        function handleConfirm(event) {
            event.preventDefault();
            const action = event.target.id;
            if (action === 'accept-confirm' && confirmCallback) confirmCallback(true);
            else if (confirmCallback) confirmCallback(false);
            hideConfirmModal();
        }

        function setActiveTab(tabId) {
            tabButtons.forEach(button => button.classList.remove('bg-blue-100'));
            tabContents.forEach(content => content.classList.add('hidden'));
            const activeTabButton = document.getElementById(`tab-${tabId}`);
            const activeTabContent = document.getElementById(`content-${tabId}`);
            if(activeTabButton && activeTabContent) {
                activeTabButton.classList.add('bg-blue-100');
                activeTabContent.classList.remove('hidden');
            }
            if (tabId === 'configuration') {
                populateConfigForms();
            }
            updateUI();
        }

        function renderProducts() {
            const inventoryGrid = document.getElementById('inventory-grid');
            const searchTerm = inventorySearchInput.value.toLowerCase();
            inventoryGrid.innerHTML = '';
            const placeholderImage = 'https://cdn-icons-png.flaticon.com/512/1170/1170678.png';
            let productsFound = false;

            products.forEach((product, index) => {
                if (product.name.toLowerCase().includes(searchTerm)) {
                    productsFound = true;
                    const card = document.createElement('div');
                    card.className = 'bg-white dark:bg-dark-card rounded-lg shadow-md flex flex-col overflow-hidden transition-transform hover:scale-105';
                    card.innerHTML = `<img src="${product.image || placeholderImage}" alt="${product.name}" class="w-full h-40 object-contain" onerror="this.onerror=null;this.src='${placeholderImage}';"><div class="p-4 flex-grow flex flex-col"><h3 class="font-bold text-lg truncate" title="${product.name}">${product.name}</h3><div class="flex-grow mt-2 space-y-1 text-sm text-gray-600"><p><strong>Cantidad:</strong> ${product.quantity}</p><p><strong>Precio:</strong> $${product.price.toFixed(2)}</p></div><div class="flex justify-end items-center mt-4 pt-3 border-t space-x-3"><button onclick="editProduct(${index})" title="Editar" class="text-blue-500 hover:text-blue-700"><svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002 2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg></button><button onclick="deleteProduct(${index})" title="Eliminar" class="text-red-500 hover:text-red-700"><svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button></div></div>`;
                    inventoryGrid.appendChild(card);
                }
            });
            if (!productsFound) inventoryGrid.innerHTML = `<p class="text-gray-500 col-span-full text-center">No se encontraron productos.</p>`;
        }

        function saveProducts() { localStorage.setItem('products', JSON.stringify(products)); }
        function addProduct(product) { products.push(product); saveProducts(); showMessage('success', 'Producto agregado!'); }
        function updateProduct(index, newProduct) { products[index] = newProduct; saveProducts(); showMessage('success', 'Producto actualizado!'); }
        
        function editProduct(index) {
            editingProductIndex = index;
            const product = products[index];
            productNameInput.value = product.name;
            productImageInput.value = product.image || '';
            productQuantityInput.value = product.quantity;
            productPriceInput.value = product.price;
            productFormTitle.textContent = 'Editar Producto';
            submitProductButton.textContent = 'Guardar Cambios';
            productFormContainer.classList.remove('hidden');
            productFormContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
            productNameInput.focus();
        }

        function deleteProduct(index) {
            showConfirmModal('¿Seguro que quieres eliminar este producto?', confirmed => {
                if (confirmed) { products.splice(index, 1); saveProducts(); showMessage('success', 'Producto eliminado.'); updateUI(); }
            });
        }
        function resetProductForm() {
            productForm.reset();
            productFormTitle.textContent = 'Ingresar Nuevo Producto';
            submitProductButton.textContent = 'Guardar Producto';
            editingProductIndex = -1;
            productFormContainer.classList.add('hidden');
        }

        function renderAvailableProducts(searchTerm = '') {
            availableProductsGrid.innerHTML = '';
            const placeholderImage = 'https://cdn-icons-png.flaticon.com/512/1170/1170678.png';
            const filtered = products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
            
            if (filtered.length === 0) {
                availableProductsGrid.innerHTML = `<p class="text-gray-500 col-span-full text-center">No hay productos.</p>`;
                return;
            }

            filtered.forEach(product => {
                const card = document.createElement('div');
                const isOutOfStock = product.quantity <= 0;
                card.className = `bg-white dark:bg-dark-card rounded-lg shadow flex flex-col transition-all overflow-hidden ${isOutOfStock ? 'opacity-50' : 'cursor-pointer hover:shadow-lg hover:-translate-y-1'}`;
                if (!isOutOfStock) card.setAttribute('onclick', `addToCart('${product.name}')`);
                card.innerHTML = `<img src="${product.image || placeholderImage}" alt="${product.name}" class="w-full h-32 object-contain" onerror="this.onerror=null;this.src='${placeholderImage}';"><div class="p-3 flex flex-col flex-grow justify-between"><div><h4 class="font-semibold truncate" title="${product.name}">${product.name}</h4><p class="text-sm ${isOutOfStock ? 'text-red-500 font-semibold' : 'text-gray-500'}">${isOutOfStock ? 'Agotado' : `Stock: ${product.quantity}`}</p></div><p class="text-lg font-bold text-blue-600 mt-2 text-right">$${product.price.toFixed(2)}</p></div>`;
                availableProductsGrid.appendChild(card);
            });
        }

        function addToCart(productName) {
            const product = products.find(p => p.name === productName);
            if (product && product.quantity > 0) {
                cart[productName] ? cart[productName].quantity++ : cart[productName] = { name: product.name, price: product.price, quantity: 1 };
                product.quantity--;
                saveProducts(); updateCart(); renderAvailableProducts(productSearchInput.value);
            } else { showMessage('error', 'Producto sin stock.'); }
        }
        function updateCart() {
            cartList.innerHTML = ''; let total = 0;
            for (const productName in cart) {
                const item = cart[productName];
                const li = document.createElement('li');
                li.className = 'flex justify-between items-center bg-gray-100 p-3 rounded-lg';
                li.innerHTML = `<div><span>${item.name}</span><span class="text-sm text-gray-500"> x${item.quantity}</span></div><button onclick="removeFromCart('${productName}')" class="text-red-500">&times;</button>`;
                cartList.appendChild(li); total += item.price * item.quantity;
            }
            totalMonto.textContent = `$${total.toFixed(2)}`;
            calcularVuelto();
        }
        function removeFromCart(productName) {
            const itemInCart = cart[productName];
            const product = products.find(p => p.name === productName);
            if(itemInCart) {
                product.quantity += itemInCart.quantity;
                delete cart[productName];
                saveProducts(); updateCart(); renderAvailableProducts(productSearchInput.value);
            }
        }
        function checkout() {
            const total = parseFloat(totalMonto.textContent.replace('$', ''));
            const paid = parseFloat(montoPagadoInput.value);
            if (Object.keys(cart).length === 0) return showMessage('error', 'El carrito está vacío.');
            if (isNaN(paid) || paid < total) return showMessage('error', 'Monto pagado insuficiente.');

            showLoading('Realizando venta...');
            setTimeout(() => {
                const sale = {
                    id: `INV-${Date.now()}`,
                    date: new Date().toISOString(),
                    items: Object.values(cart),
                    total: total,
                    seller: currentUser.username,
                    reported: false,
                    deleted: false
                };
                salesHistory.push(sale);
                localStorage.setItem('salesHistory', JSON.stringify(salesHistory));
                hideLoading();
                isNewSale = true;
                showReceiptModal(sale, paid, paid - total);
                cart = {}; montoPagadoInput.value = '';
                updateUI();
            }, 1000);
        }
        function calcularVuelto() {
            const total = parseFloat(totalMonto.textContent.replace('$', '')) || 0;
            const paid = parseFloat(montoPagadoInput.value) || 0;
            vueltoMonto.textContent = `$${(paid > total ? paid - total : 0).toFixed(2)}`;
        }

        function getTodaysSales() {
            const todayStart = new Date(); todayStart.setHours(0, 0, 0, 0);
            return salesHistory.filter(s => new Date(s.date) >= todayStart && !s.reported);
        }
        function updateHomepageDashboard() {
            const todaysSales = getTodaysSales();
            homeTotalProducts.textContent = products.length;
            homeDailySalesCount.textContent = todaysSales.length;
            homeDailyEarnings.textContent = todaysSales.reduce((sum, s) => sum + s.total, 0).toFixed(2);
            const itemCounts = {};
            todaysSales.forEach(s => s.items.forEach(i => { itemCounts[i.name] = (itemCounts[i.name] || 0) + i.quantity; }));
            let topProduct = '-'; let maxQty = 0;
            for (const name in itemCounts) if (itemCounts[name] > maxQty) { maxQty = itemCounts[name]; topProduct = name; }
            homeTopProduct.textContent = topProduct;
        }
        function renderSalesChart() {
            const labels = [], data = [];
            for (let i = 6; i >= 0; i--) {
                const d = new Date(); d.setDate(d.getDate() - i); d.setHours(0,0,0,0);
                labels.push(d.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric' }));
                const nextDay = new Date(d); nextDay.setDate(d.getDate() + 1);
                data.push(salesHistory.filter(s => new Date(s.date) >= d && new Date(s.date) < nextDay).reduce((sum, s) => sum + s.total, 0));
            }
            if (salesChartInstance) salesChartInstance.destroy();
            salesChartInstance = new Chart(salesChartCanvas, { type: 'line', data: { labels, datasets: [{ label: 'Ventas Totales', data, borderColor: '#4a90e2', backgroundColor: 'rgba(74, 144, 226, 0.2)', fill: true, tension: 0.3 }] }, options: { responsive: true, scales: { y: { beginAtZero: true } } } });
        }
        function updateReportsPage() {
            reportsDailyEarnings.textContent = getTodaysSales().reduce((sum, s) => sum + s.total, 0).toFixed(2);
            renderSalesChart();
            renderClosedBoxReports(document.getElementById('report-search-input').value);
        }
        function closeBox() {
            showConfirmModal('¿Cerrar caja?', confirmed => {
                if (!confirmed) return;
                const todaysSales = getTodaysSales();
                if (todaysSales.length === 0) return showMessage('error', 'No hay ventas sin reportar para cerrar hoy.');
                showLoading('Cerrando caja...');
                setTimeout(() => {
                    const total = todaysSales.reduce((sum, s) => sum + s.total, 0);
                    const items = {};
                    todaysSales.forEach(s => s.items.forEach(i => { items[i.name] = { ...i, quantity: (items[i.name]?.quantity || 0) + i.quantity } }));
                    
                    const newReport = {
                        date: new Date().toLocaleString(),
                        total,
                        items: Object.values(items),
                        seller: currentUser.username 
                    };
                    closedBoxReports.push(newReport);
                    localStorage.setItem('closedBoxReports', JSON.stringify(closedBoxReports));
                    
                    const reportedIds = todaysSales.map(s => s.id);
                    salesHistory.forEach(sale => {
                        if (reportedIds.includes(sale.id)) {
                            sale.reported = true;
                        }
                    });

                    localStorage.setItem('salesHistory', JSON.stringify(salesHistory));
                    hideLoading(); showMessage('success', 'Caja cerrada y reporte guardado.'); updateUI();
                }, 1000);
            });
        }
        
        function renderClosedBoxReports(searchTerm = '') {
            closedReportsContainer.innerHTML = '';
            const lowerCaseSearchTerm = searchTerm.toLowerCase();

            const filteredReports = closedBoxReports.filter(report =>
                report.date.toLowerCase().includes(lowerCaseSearchTerm)
            );

            if (filteredReports.length === 0) {
                closedReportsContainer.innerHTML = '<p class="col-span-full text-gray-500 text-center py-10">No se encontraron informes de cierre.</p>';
                return;
            }
            
            filteredReports.slice().reverse().forEach(report => {
                const originalIndex = closedBoxReports.findIndex(r => r.date === report.date && r.total === report.total);
                if (originalIndex === -1) return;

                const element = document.createElement('div');
                element.className = 'bg-gray-50 p-4 rounded-lg shadow-md flex flex-col';
                element.innerHTML = `<div class="flex items-start space-x-4"><div class="flex-shrink-0 bg-blue-100 p-3 rounded-full"><svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg></div><div class="flex-1"><p class="font-semibold">Cierre del ${report.date}</p><p class="font-bold text-2xl text-green-600">$${report.total.toFixed(2)}</p></div></div><div class="flex justify-end items-center space-x-2 mt-4 border-t pt-3"><button onclick="viewReportDetails(${originalIndex})" title="Ver Detalles" class="p-2 text-gray-500 rounded-full hover:bg-gray-200 hover:text-blue-600"><svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg></button><button onclick="deleteClosedReport(${originalIndex})" title="Eliminar Reporte" class="p-2 text-gray-500 rounded-full hover:bg-gray-200 hover:text-red-600"><svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button></div>`;
                closedReportsContainer.appendChild(element);
            });
        }
        function viewReportDetails(index) {
            const report = closedBoxReports[index]; if (!report) return;
            reportModalTitle.textContent = `Detalles del Cierre (${report.date})`;
            reportModalTotal.textContent = `Total: $${report.total.toFixed(2)}`;
            reportModalItems.innerHTML = report.items.map(item => `<li class="flex justify-between items-center bg-gray-100 p-2 rounded-md"><span class="truncate pr-2">${item.name}</span><span>x${item.quantity}</span><span class="font-semibold">$${(item.price * item.quantity).toFixed(2)}</span></li>`).join('');
            downloadReportButton.dataset.reportIndex = index;
            reportDetailsModal.classList.remove('hidden');
        }
        async function downloadReportAsPDF(reportIndex) {
            showLoading('Generando PDF...');
            const { jsPDF } = window.jspdf; const doc = new jsPDF(); const report = closedBoxReports[reportIndex];
            const response = await fetch('https://cdn-icons-png.flaticon.com/256/2155/2155742.png');
            const blob = await response.blob();
            const logoBase64 = await new Promise(resolve => {
                const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.readAsDataURL(blob);
            });
            doc.addImage(logoBase64, 'PNG', 15, 10, 30, 30); doc.setFontSize(26); doc.text('SysVentas', 50, 28);
            doc.setFontSize(12); doc.text(`Reporte de Cierre de Caja`, 15, 50); doc.setFontSize(10); doc.text(`Fecha: ${report.date}`, 15, 56);
            
            let tableStartY = 75;
            if (report.seller) {
                doc.text(`Vendedor: ${report.seller}`, 15, 62);
                doc.setFontSize(14);
                doc.text(`Total General: $${report.total.toFixed(2)}`, 15, 70);
                tableStartY = 80;
            } else {
                doc.setFontSize(14);
                doc.text(`Total General: $${report.total.toFixed(2)}`, 15, 64);
            }

            const tableColumn = ["Producto", "Precio Unit.", "Cantidad", "Subtotal"]; const tableRows = [];
            report.items.forEach(item => { tableRows.push([item.name, `$${item.price.toFixed(2)}`, item.quantity, `$${(item.price * item.quantity).toFixed(2)}`]); });
            doc.autoTable({ head: [tableColumn], body: tableRows, startY: tableStartY, theme: 'grid', headStyles: { fillColor: [37, 99, 235] } });
            doc.save(`Reporte_SysVentas_${new Date().toISOString().split('T')[0]}.pdf`); hideLoading();
        }
        function deleteClosedReport(index) {
            showConfirmModal('¿Eliminar este informe?', confirmed => {
                if (confirmed) { closedBoxReports.splice(index, 1); localStorage.setItem('closedBoxReports', JSON.stringify(closedBoxReports)); renderClosedBoxReports(); showMessage('success', 'Informe eliminado.'); }
            });
        }
        
        function renderUsers() {
            usersTableBody.innerHTML = '';
            if (users.length === 0) { usersTableBody.innerHTML = `<tr><td colspan="5" class="text-center py-4 text-gray-500">No hay usuarios.</td></tr>`; return; }
            users.forEach((user, index) => {
                const row = document.createElement('tr');
                const deleteButton = (currentUser && currentUser.username === user.username) 
                    ? `<span class="text-gray-400 cursor-not-allowed" title="No puedes eliminarte a ti mismo">Eliminar</span>`
                    : `<button onclick="deleteUser(${index})" title="Eliminar Usuario" class="text-red-500 hover:text-red-700">Eliminar</button>`;
                row.innerHTML = `<td class="py-4 px-6">${user.username}</td><td class="py-4 px-6">${user.email}</td><td class="py-4 px-6">${user.phone}</td><td class="py-4 px-6">${user.address}</td><td class="py-4 px-6">${deleteButton}</td>`;
                usersTableBody.appendChild(row);
            });
        }

        function deleteUser(index) {
            showConfirmModal('¿Seguro que quieres eliminar a este usuario?', confirmed => {
                if(confirmed) {
                    users.splice(index, 1);
                    localStorage.setItem('users', JSON.stringify(users));
                    showMessage('success', 'Usuario eliminado.');
                    renderUsers();
                    updateUI(); 
                }
            });
        }
        
        function handleViewInvoiceById(invoiceId) {
            const sale = salesHistory.find(s => s.id === invoiceId);
            if (sale) {
                isNewSale = false;
                showReceiptModal(sale, sale.total, 0);
                document.getElementById('print-color-checkbox').checked = true;
            } else {
                showMessage('error', 'Factura no encontrada.');
            }
        }

        function renderInvoices(searchTerm = '') {
            const invoicesGrid = document.getElementById('invoices-grid');
            invoicesGrid.innerHTML = '';
            const lowerCaseSearchTerm = searchTerm.toLowerCase();
            
            const filteredInvoices = salesHistory
                .filter(sale => !sale.deleted)
                .filter(sale => sale.id && sale.id.toLowerCase().includes(lowerCaseSearchTerm));

            if (filteredInvoices.length === 0) {
                invoicesGrid.innerHTML = `<p class="text-gray-500 col-span-full text-center py-10">No se encontraron facturas.</p>`;
                return;
            }

            filteredInvoices.slice().reverse().forEach(sale => {
                const card = document.createElement('div');
                card.className = 'bg-white dark:bg-dark-card rounded-lg shadow-md flex flex-col overflow-hidden border border-gray-200 dark:border-dark-border';
                
                const itemsHtml = sale.items.map(item => `
                    <li class="flex justify-between items-center text-sm">
                        <span class="truncate pr-2">${item.name} x${item.quantity}</span>
                        <span class="font-medium flex-shrink-0">$${(item.price * item.quantity).toFixed(2)}</span>
                    </li>
                `).join('');

                card.innerHTML = `
                    <div class="p-4 border-b dark:border-dark-border bg-gray-50 dark:bg-dark-surface flex justify-between items-center">
                        <h3 class="font-bold text-md text-gray-800 dark:text-dark-text truncate">${sale.id}</h3>
                        <div class="flex items-center space-x-1">
                            <button onclick="handleViewInvoiceById('${sale.id}')" title="Ver e Imprimir Factura" class="text-blue-500 hover:text-blue-700 p-1 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/50">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                                    <path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.523 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd" />
                                </svg>
                            </button>
                            <button onclick="handleDeleteInvoiceById('${sale.id}')" title="Eliminar Factura" class="text-red-500 hover:text-red-700 p-1 rounded-full hover:bg-red-100 dark:hover:bg-red-900/50">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </button>
                        </div>
                    </div>
                    <div class="p-4 flex-grow flex flex-col space-y-3">
                        <div class="text-xs text-gray-500 dark:text-dark-secondary-text space-y-1">
                            <p><strong>Fecha:</strong> ${new Date(sale.date).toLocaleString()}</p>
                            <p><strong>Vendedor:</strong> ${sale.seller || 'N/A'}</p>
                        </div>
                        <div class="border-t border-b dark:border-dark-border py-2">
                             <h4 class="text-sm font-semibold mb-1">Productos:</h4>
                            <ul class="space-y-1 max-h-24 overflow-y-auto pr-2">
                                ${itemsHtml}
                            </ul>
                        </div>
                        <div class="text-right mt-auto pt-2">
                            <span class="text-sm">Total:</span>
                            <span class="font-bold text-xl text-green-600 dark:text-dark-green">$${sale.total.toFixed(2)}</span>
                        </div>
                    </div>
                `;
                invoicesGrid.appendChild(card);
            });
        }

        function handleDeleteInvoiceById(invoiceId) {
            showConfirmModal(`¿Seguro que quieres eliminar la factura #${invoiceId}?`, confirmed => {
                if (confirmed) {
                    const index = salesHistory.findIndex(s => s.id === invoiceId);
                    if (index > -1) {
                        salesHistory[index].deleted = true;
                        localStorage.setItem('salesHistory', JSON.stringify(salesHistory));
                        showMessage('success', 'Factura eliminada.');
                        updateUI();
                    } else {
                        showMessage('error', 'No se pudo eliminar la factura.');
                    }
                }
            });
        }
        
        function showReceiptModal(sale, paid, change) {
            const attendant = currentUser;
            if (!attendant) { showMessage('error', 'Error: No se ha iniciado sesión.'); return; }
            
            document.getElementById('receipt-logo').src = document.querySelector('link[rel="icon"]').href;
            document.getElementById('receipt-system-name').textContent = document.title;
            document.getElementById('receipt-id').textContent = `ID: ${sale.id}`;
            document.getElementById('receipt-date').textContent = new Date(sale.date).toLocaleString('es-EC', { dateStyle: 'medium', timeStyle: 'short' });
            document.getElementById('receipt-user-info').innerHTML = `<p>Le atiende: ${attendant.username}</p>
            
           `
            document.getElementById('receipt-items').innerHTML = sale.items.map(i => `<li>
                <div class="receipt-item-line"><span>${i.name} (x${i.quantity})</span><span>$${(i.price * i.quantity).toFixed(2)}</span></div></li>`).join('');
           const ivaRate = 0.15;
const subtotal = sale.total / (1 + ivaRate);
const iva = sale.total - subtotal;

document.getElementById('receipt-subtotal').textContent = `$${subtotal.toFixed(2)}`;
document.getElementById('receipt-iva').textContent = `$${iva.toFixed(2)}`;
document.getElementById('receipt-total').textContent = `$${sale.total.toFixed(2)}`;
document.getElementById('receipt-paid').textContent = `$${paid.toFixed(2)}`;
document.getElementById('receipt-change').textContent = `$${change.toFixed(2)}`;
            document.getElementById('receipt-footer').innerHTML = `<p>${attendant.address}</p><p class="font-bold mt-2">¡Gracias por su compra!</p>`;
            
           

            receiptModal.classList.remove('hidden');
        }

        function updateUserProfile(user) {
            if (!user) {
                userProfileName.textContent = ''; document.getElementById('welcome-message').textContent = `¡Bienvenido!`;
                userProfileIcon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-white" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.98 5.98 0 0010 16a5.979 5.979 0 004.546-2.084A5 5 0 0010 11z" clip-rule="evenodd" /></svg>`;
                return;
            };
            userProfileName.textContent = user.username;
            document.getElementById('welcome-message').textContent = `¡Hola, ${user.username}!`;
            userProfileIcon.innerHTML = `<div class="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-lg">${user.username.charAt(0).toUpperCase()}</div>`;
        }

        function populateConfigForms() {
            if (currentUser) {
                document.getElementById('config-user-email').value = currentUser.email;
                document.getElementById('config-user-username').value = currentUser.username;
                document.getElementById('config-user-phone').value = currentUser.phone;
                document.getElementById('config-user-address').value = currentUser.address;
            }
            const adminCreds = JSON.parse(localStorage.getItem('adminCredentials')) || { username: 'admin', password: 'admin' };
            document.getElementById('config-admin-username').value = adminCreds.username;
            document.getElementById('config-admin-password').value = adminCreds.password;
            const savedTheme = localStorage.getItem('theme') || 'light';
            themeSelector.value = savedTheme;
        }
        
        function logout() {
            showConfirmModal('¿Estás seguro de que quieres cerrar sesión?', confirmed => {
                if (confirmed) {
                    showLoading('Cerrando sesión...');
                    setTimeout(() => {
                        localStorage.removeItem('currentUser');
                        window.location.href = 'index.html';
                    }, 1500);
                }
            });
        }

       function updateUI() {
    renderProducts(); 
    renderAvailableProducts(productSearchInput.value);
    updateCart(); 
    updateHomepageDashboard();
    updateReportsPage(); 
    renderUsers();
    renderInvoices(invoiceSearchInput.value);
    
    // --- NUEVA LÍNEA PARA PROVEEDORES ---
    renderSuppliers(); 

    if (users.length >= 2) {
        showAddUserButton.classList.add('hidden');
    } else {
        showAddUserButton.classList.remove('hidden');
    }
}
        
        tabButtons.forEach(b => b.addEventListener('click', () => setActiveTab(b.id.replace('tab-', ''))));
        productForm.addEventListener('submit', (e) => {
            e.preventDefault(); showLoading('Guardando...');
            setTimeout(() => {
                const newProduct = { name: productNameInput.value, image: productImageInput.value, quantity: parseInt(productQuantityInput.value), price: parseFloat(productPriceInput.value) };
                if (editingProductIndex === -1) addProduct(newProduct); else updateProduct(editingProductIndex, newProduct);
                resetProductForm(); updateUI(); hideLoading();
            }, 500);
        });

        showAddUserButton.addEventListener('click', () => {
            addUserFormContainer.classList.remove('hidden');
        });

        cancelAddUserButton.addEventListener('click', () => {
            userForm.reset();
            addUserFormContainer.classList.add('hidden');
        });

        userForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (users.length >= 2) {
                showMessage('error', 'Solo se pueden registrar hasta 2 usuarios.');
                return;
            }

            showLoading('Creando usuario...');
            setTimeout(() => {
                const newUser = {
                    email: userEmailInput.value,
                    username: userUsernameInput.value,
                    password: userPasswordInput.value,
                    phone: userPhoneInput.value,
                    address: userAddressInput.value
                };
                users.push(newUser);
                localStorage.setItem('users', JSON.stringify(users));
                hideLoading();
                showMessage('success', 'Usuario creado con éxito');
                setTimeout(() => {
                    window.location.href = 'select-user.html';
                }, 1500);
            }, 2000);
        });

        configAdminForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const newAdminUser = document.getElementById('config-admin-username').value;
            const newAdminPass = document.getElementById('config-admin-password').value;
            if (!newAdminUser.trim() || !newAdminPass.trim()) {
                showMessage('error', 'El usuario y la contraseña de administrador no pueden estar vacíos.');
                return;
            }
            const newCreds = { username: newAdminUser, password: newAdminPass };
            localStorage.setItem('adminCredentials', JSON.stringify(newCreds));
            showMessage('success', 'Las credenciales del administrador principal se han actualizado.');
        });

        configUserForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!currentUser) return;
            const userIndex = users.findIndex(u => u.username === currentUser.username);
            if (userIndex === -1) return showMessage('error', 'No se pudo encontrar al usuario actual.');
            const updatedUser = {
                ...users[userIndex],
                email: document.getElementById('config-user-email').value,
                username: document.getElementById('config-user-username').value,
                phone: document.getElementById('config-user-phone').value,
                address: document.getElementById('config-user-address').value,
            };
            users[userIndex] = updatedUser;
            currentUser = updatedUser;
            localStorage.setItem('users', JSON.stringify(users));
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            showMessage('success', 'Datos actualizados con éxito.');
            updateUserProfile(currentUser);
            renderUsers();
        });

        configPasswordForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!currentUser) return;
            const currentPassword = document.getElementById('config-current-password').value;
            const newPassword = document.getElementById('config-new-password').value;
            const confirmPassword = document.getElementById('config-confirm-password').value;
            if (currentPassword !== currentUser.password) return showMessage('error', 'La contraseña actual es incorrecta.');
            if (newPassword !== confirmPassword) return showMessage('error', 'Las nuevas contraseñas no coinciden.');
            if (newPassword.length < 1) return showMessage('error', 'La nueva contraseña no puede estar vacía.');
            const userIndex = users.findIndex(u => u.username === currentUser.username);
            if (userIndex === -1) return showMessage('error', 'No se pudo encontrar al usuario actual.');
            currentUser.password = newPassword;
            users[userIndex].password = newPassword;
            localStorage.setItem('users', JSON.stringify(users));
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            showMessage('success', 'Contraseña cambiada con éxito.');
            configPasswordForm.reset();
        });

        themeSelector.addEventListener('change', (e) => {
            const selectedTheme = e.target.value;
            localStorage.setItem('theme', selectedTheme);
            if (selectedTheme === 'dark') {
                document.body.classList.add('dark-mode');
            } else {
                document.body.classList.remove('dark-mode');
            }
        });

        languageSelector.addEventListener('change', () => {
            showMessage('success', 'La función de cambio de idioma estará disponible en futuras versiones.');
            languageSelector.value = 'es';
        });

        firstUserForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showLoading('Registrando usuario...');
            setTimeout(() => {
                hideLoading();
                const newUser = {
                    email: document.getElementById('first-user-email').value,
                    username: document.getElementById('first-user-username').value,
                    password: document.getElementById('first-user-password').value,
                    phone: document.getElementById('first-user-phone').value,
                    address: document.getElementById('first-user-address').value,
                };
                users.push(newUser); 
                localStorage.setItem('users', JSON.stringify(users));
                localStorage.setItem('currentUser', JSON.stringify(newUser));
                showMessage('success', 'Usuario registrado con éxito.');
                setTimeout(() => {
                    window.location.reload();
                }, 1500);
            }, 1000);
        });

        document.querySelectorAll('.accordion-header').forEach(header => {
            header.addEventListener('click', () => {
                const content = header.nextElementSibling;
                header.classList.toggle('open');
                content.classList.toggle('hidden');
            });
        });

        logoutButton.addEventListener('click', logout);
        addProductButton.addEventListener('click', () => { resetProductForm(); productFormContainer.classList.remove('hidden'); productNameInput.focus(); });
        homeAddProductButton.addEventListener('click', () => { setActiveTab('inventory'); addProductButton.click(); });
        cancelAddButton.addEventListener('click', (e) => { e.preventDefault(); resetProductForm(); });
        deleteAllInventoryButton.addEventListener('click', () => showConfirmModal('¿Eliminar TODO el inventario?', confirmed => { if (confirmed) { showLoading('Eliminando...'); setTimeout(() => { products = []; saveProducts(); updateUI(); hideLoading(); showMessage('success', 'Inventario eliminado.'); }, 500); } }));
        checkoutButton.addEventListener('click', checkout);
        closeBoxButton.addEventListener('click', closeBox);
        confirmModal.addEventListener('click', handleConfirm);
        inventorySearchInput.addEventListener('input', renderProducts);
        productSearchInput.addEventListener('input', (e) => renderAvailableProducts(e.target.value));
        montoPagadoInput.addEventListener('input', calcularVuelto);
        
        closeReceiptModal.addEventListener('click', () => {
            receiptModal.classList.add('hidden');
            document.getElementById('print-color-checkbox').checked = false; 
            if (isNewSale) {
                showMessage('success', 'Venta realizada con éxito!');
            }
            isNewSale = false;
        });

        printReceiptButton.addEventListener('click', () => {
            const receiptBox = document.querySelector('.receipt-box');
            const colorCheckbox = document.getElementById('print-color-checkbox');
            if (colorCheckbox.checked) {
                receiptBox.classList.add('print-color');
            } else {
                receiptBox.classList.remove('print-color');
            }
            window.print();
        });
        closeReportModalButton.addEventListener('click', () => reportDetailsModal.classList.add('hidden'));
        downloadReportButton.addEventListener('click', (e) => { const i = e.currentTarget.dataset.reportIndex; if(i !== undefined) downloadReportAsPDF(parseInt(i, 10)); });
        invoiceSearchInput.addEventListener('input', (e) => renderInvoices(e.target.value));
        document.getElementById('report-search-input').addEventListener('input', (e) => renderClosedBoxReports(e.target.value));
        
        document.getElementById('delete-all-invoices-button').addEventListener('click', () => {
            showConfirmModal('¿Seguro que quieres eliminar TODAS las facturas? Esta acción no se puede deshacer.', confirmed => {
                if (confirmed) {
                    showLoading('Eliminando todas las facturas...');
                    setTimeout(() => {
                        salesHistory.forEach(sale => {
                            sale.deleted = true;
                        });
                        localStorage.setItem('salesHistory', JSON.stringify(salesHistory));
                        hideLoading();
                        showMessage('success', 'Todas las facturas han sido eliminadas.');
                        updateUI();
                    }, 500);
                }
            });
        });

        document.addEventListener('DOMContentLoaded', () => {
            if (!currentUser) {
                if (users.length === 0) {
                    firstTimeModal.classList.remove('hidden');
                } else {
                    window.location.href = 'login.html';
                }
                return;
            }

            if (currentUser.isNew) {
                welcomeModal.classList.remove('hidden');
                closeWelcomeModalButton.addEventListener('click', () => {
                    welcomeModal.classList.add('hidden');
                    currentUser.isNew = false;
                    localStorage.setItem('currentUser', JSON.stringify(currentUser));
                    const userIndex = users.findIndex(u => u.username === currentUser.username);
                    if (userIndex !== -1) {
                        users[userIndex].isNew = false;
                        localStorage.setItem('users', JSON.stringify(users));
                    }
                    tourConfirmModal.classList.remove('hidden');
                }, { once: true });
            }

            mainAppContainer.style.display = 'flex';
            const savedTheme = localStorage.getItem('theme') || 'light';
            if (savedTheme === 'dark') {
                document.body.classList.add('dark-mode');
            }
            themeSelector.value = savedTheme;
            updateUserProfile(currentUser);
            setActiveTab('home');
        });

        skipTourButton.addEventListener('click', () => tourConfirmModal.classList.add('hidden'));
        startTourButton.addEventListener('click', startTour);
    
        // --- LÓGICA DE PROVEEDORES ---

// Variables del DOM para proveedores
const showAddSupplierButton = document.getElementById('show-add-supplier-button');
const addSupplierFormContainer = document.getElementById('add-supplier-form-container');
const cancelAddSupplierButton = document.getElementById('cancel-add-supplier-button');
const supplierForm = document.getElementById('supplier-form');
const suppliersTableBody = document.getElementById('suppliers-table-body');

// Función para pintar la tabla
function renderSuppliers() {
    if (!suppliersTableBody) return;
    suppliersTableBody.innerHTML = '';
    
    if (suppliers.length === 0) {
        suppliersTableBody.innerHTML = `<tr><td colspan="6" class="text-center py-4 text-gray-500">No hay compras a proveedores registradas.</td></tr>`;
        return;
    }
    
    suppliers.forEach((sup, index) => {
        const row = document.createElement('tr');
        row.className = "hover:bg-gray-50 dark:hover:bg-gray-700";
        row.innerHTML = `
            <td class="py-4 px-6 font-bold text-gray-800 dark:text-gray-200">${sup.name}</td>
            <td class="py-4 px-6 text-gray-600 dark:text-gray-300">${sup.email || '-'}</td>
            <td class="py-4 px-6 text-gray-600 dark:text-gray-300">${sup.product}</td>
            <td class="py-4 px-6 text-gray-600 dark:text-gray-300">${sup.quantity}</td>
            <td class="py-4 px-6 font-semibold text-blue-600 dark:text-blue-400">$${parseFloat(sup.cost).toFixed(2)}</td>
            <td class="py-4 px-6">
                <button onclick="deleteSupplier(${index})" class="text-red-500 hover:text-red-700 font-medium">Eliminar</button>
            </td>
        `;
        suppliersTableBody.appendChild(row);
    });
}

// Función para eliminar un proveedor
window.deleteSupplier = function(index) {
    showConfirmModal('¿Seguro que quieres eliminar este registro?', confirmed => {
        if(confirmed) {
            suppliers.splice(index, 1);
            localStorage.setItem('suppliers', JSON.stringify(suppliers));
            showMessage('success', 'Registro eliminado correctamente.');
            renderSuppliers();
        }
    });
};

// Eventos de los botones del formulario
if (showAddSupplierButton) {
    showAddSupplierButton.addEventListener('click', () => {
        addSupplierFormContainer.classList.remove('hidden');
    });
}

if (cancelAddSupplierButton) {
    cancelAddSupplierButton.addEventListener('click', () => {
        supplierForm.reset();
        addSupplierFormContainer.classList.add('hidden');
    });
}

// Guardar los datos en localStorage al enviar el formulario
if (supplierForm) {
    supplierForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showLoading('Guardando registro...');
        
        setTimeout(() => {
            const newSupplier = {
                name: document.getElementById('supplier-name').value,
                email: document.getElementById('supplier-email').value,
                product: document.getElementById('supplier-product').value,
                quantity: document.getElementById('supplier-quantity').value,
                cost: document.getElementById('supplier-cost').value,
                date: new Date().toISOString()
            };
            
            suppliers.push(newSupplier);
            localStorage.setItem('suppliers', JSON.stringify(suppliers));
            
            supplierForm.reset();
            addSupplierFormContainer.classList.add('hidden');
            hideLoading();
            showMessage('success', 'Proveedor registrado con éxito');
            renderSuppliers();
        }, 800); // Pequeña animación de carga
    });
}

// Asegurarnos de que la tabla se pinte al iniciar
document.addEventListener('DOMContentLoaded', () => {
    // Si tu updateUI() no lo cubre, lo ejecutamos directo
    renderSuppliers();
});

