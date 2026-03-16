
        
        document.addEventListener('DOMContentLoaded', () => {
            const loginForm = document.getElementById('login-form');
            const usernameInput = document.getElementById('username');
            const passwordInput = document.getElementById('password');
            const errorMessage = document.getElementById('error-message');
            const loginButton = document.getElementById('login-button');
            const buttonText = document.getElementById('button-text');
            const loader = document.getElementById('loader');

            const savedTheme = localStorage.getItem('theme');
            if (savedTheme === 'dark') {
                document.body.classList.add('dark-mode');
            }

            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                errorMessage.classList.add('hidden');
                
                // Obtener las credenciales de administrador desde localStorage, con un valor por defecto si no existen
                const adminCreds = JSON.parse(localStorage.getItem('adminCredentials')) || { username: 'admin', password: 'admin' };
                
                const username = usernameInput.value.trim();
                const password = passwordInput.value.trim();

                if (username === adminCreds.username && password === adminCreds.password) {
                    buttonText.classList.add('hidden');
                    loader.classList.remove('hidden');
                    loginButton.disabled = true;

                    setTimeout(() => {
                        window.location.href = 'select.html';
                    }, 1000);
                } else {
                    errorMessage.classList.remove('hidden');
                }
            });
        });

  