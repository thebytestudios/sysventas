
        document.addEventListener('DOMContentLoaded', () => {
            const userList = document.getElementById('user-list');
            const noUsersMessage = document.getElementById('no-users-message');
            let users = JSON.parse(localStorage.getItem('users')) || [];

            const passwordModal = document.getElementById('password-modal');
            const closePasswordModalButton = document.getElementById('close-password-modal-button');
            const passwordForm = document.getElementById('password-form');
            const passwordInput = document.getElementById('password-input');
            const modalUserIcon = document.getElementById('modal-user-icon');
            const modalUsername = document.getElementById('modal-username');
            const passwordErrorMessage = document.getElementById('password-error-message');
            
            const addUserModal = document.getElementById('add-user-modal');
            const closeAddUserModalButton = document.getElementById('close-add-user-modal-button');
            const addUserForm = document.getElementById('add-user-form');

            const loadingOverlay = document.getElementById('loading-overlay');
            const messageBox = document.getElementById('message-box');
            let selectedUser = null;

            if (localStorage.getItem('theme') === 'dark') {
                document.body.classList.add('dark-mode');
            }

            function showMessage(type, text) {
                messageBox.textContent = text;
                messageBox.className = 'message-box show ' + type;
                setTimeout(() => { messageBox.classList.remove('show'); }, 3000);
            }

            function renderAllUsers() {
                userList.innerHTML = '';
                users = JSON.parse(localStorage.getItem('users')) || [];
                if (users.length === 0) {
                    noUsersMessage.classList.remove('hidden');
                } else {
                    noUsersMessage.classList.add('hidden');
                    renderUserProfiles();
                }
                renderAddUserCard();
            }

            function renderUserProfiles() {
                users.forEach((user, index) => {
                    const userContainer = document.createElement('div');
                    userContainer.className = 'relative text-center group';

                    const userProfile = document.createElement('div');
                    userProfile.className = 'cursor-pointer';
                    userProfile.innerHTML = `
                        <div class="w-28 h-28 mx-auto rounded-2xl bg-blue-500 flex items-center justify-center text-white font-bold text-5xl mb-2 group-hover:scale-110 transition-transform duration-300 shadow-lg">${user.username.charAt(0).toUpperCase()}</div>
                        <p class="font-bold text-lg text-gray-800">${user.username}</p>`;
                    userProfile.addEventListener('click', () => {
                        selectedUser = user;
                        showPasswordPrompt(user);
                    });

                    const optionsButton = document.createElement('button');
                    optionsButton.className = 'absolute top-2 right-2 p-1.5 bg-gray-100 dark:bg-gray-700 rounded-full shadow-md text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 z-20 transition-colors';
                    optionsButton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" /></svg>`;

                    const optionsMenu = document.createElement('div');
                    optionsMenu.className = 'user-options-menu';
                    optionsMenu.innerHTML = `<button data-index="${index}" class="delete-user-btn">Eliminar</button>`;
                    optionsButton.addEventListener('click', (e) => {
                        e.stopPropagation();
                        closeAllMenus();
                        optionsMenu.style.display = 'block';
                    });
                    
                    userContainer.append(userProfile, optionsButton, optionsMenu);
                    userList.appendChild(userContainer);
                });

                document.querySelectorAll('.delete-user-btn').forEach(button => {
                    button.addEventListener('click', (e) => {
                        e.stopPropagation();
                        if (confirm('¿Estás seguro de que quieres eliminar a este usuario?')) {
                            deleteUser(e.target.dataset.index);
                        }
                    });
                });
            }

            function deleteUser(index) {
                users.splice(index, 1);
                localStorage.setItem('users', JSON.stringify(users));
                showMessage('success', 'Usuario eliminado.');
                renderAllUsers();
            }
            
            function renderAddUserCard() {
                const addUserCard = document.createElement('div');
                addUserCard.className = 'text-center cursor-pointer group';
                addUserCard.innerHTML = `
                    <div class="w-28 h-28 mx-auto rounded-2xl bg-gray-300 flex items-center justify-center text-gray-600 font-bold text-5xl mb-2 group-hover:scale-110 transition-transform duration-300 shadow-lg border-4 border-dashed border-gray-400">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-14 w-14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
                        </svg>
                    </div>
                    <p class="font-bold text-lg text-gray-800">Agregar Usuario</p>`;
                addUserCard.addEventListener('click', () => {
                    if (users.length >= 2) {
                        showMessage('error', 'Solo se pueden registrar un máximo de 2 usuarios.');
                        return;
                    }
                    addUserForm.reset();
                    addUserModal.classList.remove('hidden');
                });
                userList.appendChild(addUserCard);
            }

            function showPasswordPrompt(user) {
                modalUsername.textContent = user.username;
                modalUserIcon.textContent = user.username.charAt(0).toUpperCase();
                passwordInput.value = '';
                passwordErrorMessage.classList.add('hidden');
                passwordModal.classList.remove('hidden');
                passwordInput.focus();
            }

            function hidePasswordPrompt() {
                passwordModal.classList.add('hidden');
                selectedUser = null;
            }

            function closeAllMenus() {
                document.querySelectorAll('.user-options-menu').forEach(menu => menu.style.display = 'none');
            }

            closePasswordModalButton.addEventListener('click', hidePasswordPrompt);
            closeAddUserModalButton.addEventListener('click', () => addUserModal.classList.add('hidden'));

            passwordForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const enteredPassword = passwordInput.value;
                if (selectedUser && enteredPassword === selectedUser.password) {
                    loadingOverlay.classList.remove('hidden');
                    localStorage.setItem('currentUser', JSON.stringify(selectedUser));
                    setTimeout(() => {
                        window.location.href = 'login.html';
                    }, 1000);
                } else {
                    passwordErrorMessage.classList.remove('hidden');
                }
            });

            addUserForm.addEventListener('submit', (e) => {
                e.preventDefault();
                loadingOverlay.classList.remove('hidden');

                setTimeout(() => {
                    const newUser = {
                        email: document.getElementById('new-user-email').value,
                        username: document.getElementById('new-user-username').value,
                        password: document.getElementById('new-user-password').value,
                        phone: document.getElementById('new-user-phone').value,
                        address: document.getElementById('new-user-address').value,
                        isNew: true // Flag to indicate a new user
                    };
                    users.push(newUser);
                    localStorage.setItem('users', JSON.stringify(users));
                    
                    addUserModal.classList.add('hidden');
                    loadingOverlay.classList.add('hidden');
                    showMessage('success', 'Usuario creado. Ahora inicia sesión.');
                    renderAllUsers();
                }, 1500);
            });

            document.addEventListener('click', (e) => {
                if (!e.target.closest('.user-options-menu') && !e.target.closest('button')) {
                    closeAllMenus();
                }
                if (e.target === passwordModal) hidePasswordPrompt();
                if (e.target === addUserModal) addUserModal.classList.add('hidden');
            });
            
            renderAllUsers();
        });
    