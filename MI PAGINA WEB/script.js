// Objeto con todas las traducciones
const translations = {
    'es': {
        'edit_cover': 'Editar Portada',
        'profile_name': 'GoddessAlfa',
        'profile_bio': 'Aqui puedes encontrar todas mis redes sociales.',
        'youtube': 'ASMR'
        'steam': 'Mentoria'
    },
    'en': {
        'edit_cover': 'Edit Cover',
        'profile_name': 'GoddessAlfa',
        'profile_bio': 'Here you can find all my social networks.',
        'youtube': 'ASMR'
        'steam': 'Mentorship'
    }
};

// Función para cambiar el idioma
function setLanguage(lang) {
    document.documentElement.lang = lang; // Actualiza el atributo lang del HTML
    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
}

// Lógica para subir y previsualizar imágenes
document.addEventListener('DOMContentLoaded', () => {
    // Establecer el idioma inicial basado en el navegador o por defecto 'es'
    const userLang = navigator.language.split('-')[0] || 'es';
    if (translations[userLang]) {
        setLanguage(userLang);
    } else {
        setLanguage('es');
    }
    
    const coverInput = document.getElementById('cover-input');
    const profileInput = document.getElementById('profile-input');
    const coverPhoto = document.getElementById('cover-photo');
    const profilePicture = document.getElementById('profile-picture');

    // Función genérica para manejar la carga de imágenes
    const handleImageUpload = (inputElement, imageElement) => {
        inputElement.addEventListener('change', (event) => {
            const file = event.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    imageElement.src = e.target.result;
                };
                reader.readAsDataURL(file);
            }
        });
    };

    handleImageUpload(coverInput, coverPhoto);
    handleImageUpload(profileInput, profilePicture);
});

// Exponer la función setLanguage al scope global para que el onclick la encuentre
window.setLanguage = setLanguage;