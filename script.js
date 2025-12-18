// Seleccionar elementos del DOM
const themeToggle = document.getElementById('themeToggle');
const systemThemeBtn = document.getElementById('systemThemeBtn');
const body = document.body;
const icon = themeToggle.querySelector('.icon');
const themeLabel = themeToggle.querySelector('.theme-label');
const currentThemeSpan = document.getElementById('currentTheme');
const themeIndicator = document.getElementById('themeIndicator');
const themeInfo = document.getElementById('themeInfo');
const notification = document.getElementById('notification');
const notificationText = document.getElementById('notificationText');
const copyCodeBtn = document.getElementById('copyCodeBtn');
const toggleAnimationsBtn = document.getElementById('toggleAnimations');
const resetThemeBtn = document.getElementById('resetTheme');
const savePreferencesBtn = document.getElementById('savePreferences');
const storageStatus = document.getElementById('storageStatus');
const transitionSpeedSlider = document.getElementById('transitionSpeed');
const accentColorPicker = document.getElementById('accentColor');
const contrastLevelSlider = document.getElementById('contrastLevel');
const fontSizeSelector = document.getElementById('fontSize');
const previewLight = document.querySelector('.preview-light');
const previewDark = document.querySelector('.preview-dark');

// Variables de estado
let animationsEnabled = true;
let lastThemeChange = null;
let transitionSpeed = 300;
let userPreferences = {};

/**
 * Cambiar el tema entre claro y oscuro
 */
function toggleTheme() {
    // Toggle clase dark-mode en body
    body.classList.toggle('dark-mode');
    
    // Determinar el tema actual
    const isDarkMode = body.classList.contains('dark-mode');
    
    // Actualizar interfaz
    updateThemeUI(isDarkMode);
    
    // Guardar preferencia en localStorage
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    
    // Actualizar marca de tiempo del último cambio
    lastThemeChange = new Date();
    localStorage.setItem('lastThemeChange', lastThemeChange.toISOString());
    
    // Mostrar notificación
    showNotification(`Tema cambiado a modo ${isDarkMode ? 'oscuro' : 'claro'}`);
    
    // Log para debugging
    console.log(`Tema cambiado a: ${isDarkMode ? 'Oscuro' : 'Claro'}`);
}

/**
 * Actualizar elementos de la interfaz según el tema
 */
function updateThemeUI(isDarkMode = body.classList.contains('dark-mode')) {
    // Cambiar icono y texto del botón
    icon.textContent = isDarkMode ? '☀️' : '🌙';
    themeLabel.textContent = isDarkMode ? 'Modo Claro' : 'Modo Oscuro';
    currentThemeSpan.textContent = isDarkMode ? 'Oscuro' : 'Claro';
    
    // Actualizar indicador
    themeIndicator.style.backgroundColor = isDarkMode ? '#764ba2' : '#667eea';
    
    // Actualizar información del tema
    const lastChange = localStorage.getItem('lastThemeChange');
    const lastChangeText = lastChange ? new Date(lastChange).toLocaleTimeString() : '--';
    themeInfo.textContent = `Tema actual: Modo ${isDarkMode ? 'Oscuro' : 'Claro'} | Último cambio: ${lastChangeText}`;
    
    // Actualizar color de acento si está personalizado
    if (userPreferences.accentColor) {
        document.documentElement.style.setProperty('--accent', userPreferences.accentColor);
    }
}

/**
 * Cargar tema guardado al inicio
 */
function loadTheme() {
    // Obtener tema guardado de localStorage
    const savedTheme = localStorage.getItem('theme');
    
    // Si hay un tema guardado, aplicarlo
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
    } else if (savedTheme === 'light') {
        body.classList.remove('dark-mode');
    } else {
        // Si no hay tema guardado, usar detección del sistema
        detectSystemTheme();
    }
    
    // Cargar última marca de tiempo de cambio
    lastThemeChange = localStorage.getItem('lastThemeChange');
    
    // Actualizar interfaz
    updateThemeUI();
    
    console.log(`Tema cargado: ${savedTheme || 'sistema (por defecto)'}`);
}

/**
 * Detectar y aplicar preferencia del sistema
 */
function detectSystemTheme() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        body.classList.add('dark-mode');
        console.log('Tema del sistema detectado: Oscuro');
    } else {
        console.log('Tema del sistema detectado: Claro');
    }
}

/**
 * Aplicar tema del sistema manualmente
 */
function applySystemTheme() {
    // Marcar que estamos usando el tema del sistema
    localStorage.setItem('theme', 'system');
    
    // Detectar y aplicar
    detectSystemTheme();
    
    // Actualizar interfaz
    updateThemeUI();
    
    // Mostrar notificación
    showNotification('Tema del sistema aplicado');
}

/**
 * Alternar animaciones
 */
function toggleAnimations() {
    animationsEnabled = !animationsEnabled;
    
    if (animationsEnabled) {
        document.documentElement.style.setProperty('--transition-speed', `${transitionSpeed}ms`);
        showNotification('Animaciones activadas');
        toggleAnimationsBtn.innerHTML = '<i class="fas fa-pause-circle"></i> Desactivar animaciones';
    } else {
        document.documentElement.style.setProperty('--transition-speed', '0ms');
        showNotification('Animaciones desactivadas');
        toggleAnimationsBtn.innerHTML = '<i class="fas fa-play-circle"></i> Activar animaciones';
    }
    
    // Guardar preferencia
    localStorage.setItem('animationsEnabled', animationsEnabled);
}

/**
 * Restablecer preferencias de tema
 */
function resetThemePreferences() {
    // Eliminar preferencias guardadas
    localStorage.removeItem('theme');
    localStorage.removeItem('lastThemeChange');
    
    // Restablecer a tema del sistema
    detectSystemTheme();
    
    // Actualizar interfaz
    updateThemeUI();
    
    // Mostrar notificación
    showNotification('Preferencias de tema restablecidas');
    
    console.log('Preferencias de tema restablecidas');
}

/**
 * Guardar preferencias personalizadas
 */
function saveUserPreferences() {
    userPreferences = {
        accentColor: accentColorPicker.value,
        contrastLevel: contrastLevelSlider.value,
        fontSize: fontSizeSelector.value,
        transitionSpeed: transitionSpeedSlider.value
    };
    
    // Guardar en localStorage
    localStorage.setItem('userPreferences', JSON.stringify(userPreferences));
    
    // Aplicar preferencias
    applyUserPreferences();
    
    // Mostrar notificación
    showNotification('Preferencias guardadas exitosamente');
}

/**
 * Aplicar preferencias del usuario
 */
function applyUserPreferences() {
    const savedPreferences = localStorage.getItem('userPreferences');
    
    if (savedPreferences) {
        userPreferences = JSON.parse(savedPreferences);
        
        // Aplicar color de acento
        if (userPreferences.accentColor) {
            document.documentElement.style.setProperty('--accent', userPreferences.accentColor);
            accentColorPicker.value = userPreferences.accentColor;
        }
        
        // Aplicar nivel de contraste
        if (userPreferences.contrastLevel) {
            contrastLevelSlider.value = userPreferences.contrastLevel;
            applyContrast(userPreferences.contrastLevel);
        }
        
        // Aplicar tamaño de fuente
        if (userPreferences.fontSize) {
            fontSizeSelector.value = userPreferences.fontSize;
            applyFontSize(userPreferences.fontSize);
        }
        
        // Aplicar velocidad de transición
        if (userPreferences.transitionSpeed) {
            transitionSpeedSlider.value = userPreferences.transitionSpeed;
            transitionSpeed = userPreferences.transitionSpeed;
            document.documentElement.style.setProperty('--transition-speed', `${transitionSpeed}ms`);
        }
    }
}

/**
 * Aplicar nivel de contraste
 */
function applyContrast(level) {
    // Convertir nivel (1-5) a factor de contraste
    const contrastFactor = 0.8 + (level * 0.1);
    document.documentElement.style.setProperty('--text-color', 
        body.classList.contains('dark-mode') 
        ? `rgba(230, 230, 230, ${contrastFactor})`
        : `rgba(51, 51, 51, ${contrastFactor})`);
}

/**
 * Aplicar tamaño de fuente
 */
function applyFontSize(size) {
    const sizes = {
        small: '0.9rem',
        medium: '1rem',
        large: '1.1rem'
    };
    
    document.body.style.fontSize = sizes[size] || '1rem';
}

/**
 * Copiar código al portapapeles
 */
function copyCodeToClipboard() {
    const codeElement = document.querySelector('code');
    const codeText = codeElement.textContent;
    
    navigator.clipboard.writeText(codeText).then(() => {
        // Mostrar notificación de éxito
        showNotification('Código copiado al portapapeles');
        
        // Cambiar temporalmente el texto del botón
        const originalText = copyCodeBtn.innerHTML;
        copyCodeBtn.innerHTML = '<i class="fas fa-check"></i> Copiado!';
        copyCodeBtn.style.background = '#10b981';
        
        setTimeout(() => {
            copyCodeBtn.innerHTML = originalText;
            copyCodeBtn.style.background = '';
        }, 2000);
    }).catch(err => {
        console.error('Error al copiar: ', err);
        showNotification('Error al copiar el código');
    });
}

/**
 * Mostrar notificación temporal
 */
function showNotification(message) {
    notificationText.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

/**
 * Actualizar estado del almacenamiento
 */
function updateStorageStatus() {
    if (typeof(Storage) !== 'undefined') {
        storageStatus.innerHTML = '<i class="fas fa-check-circle"></i> LocalStorage activo';
        storageStatus.style.color = '#10b981';
    } else {
        storageStatus.innerHTML = '<i class="fas fa-exclamation-triangle"></i> LocalStorage no disponible';
        storageStatus.style.color = '#ef4444';
    }
}

/**
 * Configurar event listeners
 */
function setupEventListeners() {
    // Cambiar tema con el botón principal
    themeToggle.addEventListener('click', toggleTheme);
    
    // Aplicar tema del sistema
    systemThemeBtn.addEventListener('click', applySystemTheme);
    
    // Copiar código
    copyCodeBtn.addEventListener('click', copyCodeToClipboard);
    
    // Alternar animaciones
    toggleAnimationsBtn.addEventListener('click', toggleAnimations);
    
    // Restablecer preferencias
    resetThemeBtn.addEventListener('click', resetThemePreferences);
    
    // Guardar preferencias
    savePreferencesBtn.addEventListener('click', saveUserPreferences);
    
    // Cambiar velocidad de transición
    transitionSpeedSlider.addEventListener('input', function() {
        transitionSpeed = this.value;
        document.documentElement.style.setProperty('--transition-speed', `${transitionSpeed}ms`);
    });
    
    // Cambiar color de acento
    accentColorPicker.addEventListener('input', function() {
        document.documentElement.style.setProperty('--accent', this.value);
    });
    
    // Cambiar contraste
    contrastLevelSlider.addEventListener('input', function() {
        applyContrast(this.value);
    });
    
    // Cambiar tamaño de fuente
    fontSizeSelector.addEventListener('change', function() {
        applyFontSize(this.value);
    });
    
    // Vista previa de tema claro
    previewLight.addEventListener('click', () => {
        body.classList.remove('dark-mode');
        updateThemeUI(false);
        localStorage.setItem('theme', 'light');
        showNotification('Vista previa: Modo Claro');
    });
    
    // Vista previa de tema oscuro
    previewDark.addEventListener('click', () => {
        body.classList.add('dark-mode');
        updateThemeUI(true);
        localStorage.setItem('theme', 'dark');
        showNotification('Vista previa: Modo Oscuro');
    });
    
    // Atajos de teclado
    document.addEventListener('keydown', (e) => {
        // Ctrl + D para cambiar tema
        if (e.ctrlKey && e.key === 'd') {
            e.preventDefault();
            toggleTheme();
        }
        
        // Ctrl + R para restablecer
        if (e.ctrlKey && e.key === 'r') {
            e.preventDefault();
            resetThemePreferences();
        }
        
        // Ctrl + S para guardar preferencias
        if (e.ctrlKey && e.key === 's') {
            e.preventDefault();
            saveUserPreferences();
        }
    });
    
    // Detectar cambios en el tema del sistema
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        // Solo aplicar si estamos usando el tema del sistema
        if (localStorage.getItem('theme') === 'system') {
            if (e.matches) {
                body.classList.add('dark-mode');
            } else {
                body.classList.remove('dark-mode');
            }
            updateThemeUI();
            showNotification('Tema del sistema actualizado');
        }
    });
}

/**
 * Inicializar aplicación
 */
function init() {
    // Cargar tema
    loadTheme();
    
    // Cargar preferencias del usuario
    applyUserPreferences();
    
    // Configurar event listeners
    setupEventListeners();
    
    // Actualizar estado del almacenamiento
    updateStorageStatus();
    
    // Cargar estado de animaciones
    animationsEnabled = localStorage.getItem('animationsEnabled') !== 'false';
    if (!animationsEnabled) {
        toggleAnimations(); // Esto desactivará las animaciones
    }
    
    console.log('Aplicación de cambio de tema inicializada');
}

// Inicializar cuando el DOM esté cargado
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}