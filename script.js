// Commentaire: Données du menu organisées par catégorie
const menuData = {
    breakfast: [
        {
            name: "Omelette du Chef",
            price: "12€",
            description: "Omelette légère avec fromage, champignons et fines herbes",
            image: "https://images.unsplash.com/photo-1551782450-17144efb9c50?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1469&q=80"
        },
        {
            name: "Pancakes aux Myrtilles",
            price: "10€",
            description: "Pancakes moelleux servis avec sirop d'érable et myrtilles fraîches",
            image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1380&q=80"
        },
        {
            name: "Avocado Toast",
            price: "11€",
            description: "Pain de campagne grillé, avocat écrasé, œuf poché et graines de sésame",
            image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80"
        }
    ],
    lunch: [
        {
            name: "Salade César",
            price: "14€",
            description: "Laitue romaine, croûtons, parmesan et sauce césar maison",
            image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80"
        },
        {
            name: "Burger Gourmet",
            price: "16€",
            description: "Steak haché de bœuf charolais, cheddar affiné, bacon et sauce spéciale",
            image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1398&q=80"
        },
        {
            name: "Poulet Rôti",
            price: "18€",
            description: "Cuisse de poulet rôtie avec herbes de Provence et légumes de saison",
            image: "https://images.unsplash.com/photo-1599921841143-4dc3e7755c34?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80"
        }
    ],
    dinner: [
        {
            name: "Filet de Boeuf",
            price: "28€",
            description: "Filet de bœuf Angus, sauce au poivre vert, gratin dauphinois",
            image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
        },
        {
            name: "Saumon en Croûte",
            price: "24€",
            description: "Filet de saumon en croûte d'herbes, risotto aux asperges",
            image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80"
        },
        {
            name: "Risotto aux Champignons",
            price: "19€",
            description: "Risotto crémeux aux cèpes et girolles, parmesan Reggiano",
            image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
        }
    ],
    desserts: [
        {
            name: "Fondant au Chocolat",
            price: "8€",
            description: "Gâteau fondant au chocolat noir, cœur coulant, glace vanille",
            image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80"
        },
        {
            name: "Tarte Tatin",
            price: "9€",
            description: "Tarte renversée aux pommes caramélisées, crème fraîche",
            image: "https://images.unsplash.com/photo-1568303444282-360ba41721f9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80"
        },
        {
            name: "Crème Brûlée",
            price: "7€",
            description: "Crème vanille à la texture onctueuse, caramel croquant",
            image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1364&q=80"
        }
    ],
    drinks: [
        {
            name: "Vin Rouge Maison",
            price: "6€",
            description: "Verre de notre sélection de vin rouge de la région",
            image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
        },
        {
            name: "Cocktail Signature",
            price: "10€",
            description: "Notre création exclusive à base de fruits frais et rhum vieux",
            image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1386&q=80"
        },
        {
            name: "Café Spécialité",
            price: "4€",
            description: "Selection de cafés d'origine unique, préparés à la demande",
            image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
        }
    ]
};

// Commentaire: Fonction pour afficher les éléments du menu
function displayMenuItems(category) {
    const menuItemsContainer = document.querySelector('.menu-items');
    menuItemsContainer.innerHTML = '';
    
    const items = menuData[category];
    
    items.forEach(item => {
        const menuItemElement = document.createElement('div');
        menuItemElement.className = 'menu-item';
        
        menuItemElement.innerHTML = `
            <div class="menu-item-image" style="background-image: url('${item.image}')"></div>
            <div class="menu-item-content">
                <div class="menu-item-title">
                    <div class="menu-item-name">${item.name}</div>
                    <div class="menu-item-price">${item.price}</div>
                </div>
                <div class="menu-item-description">${item.description}</div>
            </div>
        `;
        
        menuItemsContainer.appendChild(menuItemElement);
    });
}

// Commentaire: Gestion des clics sur les boutons de catégorie
document.addEventListener('DOMContentLoaded', function() {
    // Afficher le menu du petit-déjeuner par défaut
    displayMenuItems('breakfast');
    
    // Gérer les clics sur les boutons de catégorie
    const categoryButtons = document.querySelectorAll('.category-btn');
    
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Retirer la classe active de tous les boutons
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            
            // Ajouter la classe active au bouton cliqué
            this.classList.add('active');
            
            // Afficher les éléments de la catégorie sélectionnée
            const category = this.getAttribute('data-category');
            displayMenuItems(category);
        });
    });
    
    // Commentaire: Gestion du formulaire de réservation
    const bookingForm = document.getElementById('bookingForm');
    const confirmationMessage = document.getElementById('confirmationMessage');
    
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Récupérer les valeurs du formulaire
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const email = document.getElementById('email').value;
        const date = document.getElementById('date').value;
        const time = document.getElementById('time').value;
        const guests = document.getElementById('guests').value;
        const mealType = document.getElementById('mealType').value;
        
        // Valider la date (doit être aujourd'hui ou dans le futur)
        const selectedDate = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            confirmationMessage.textContent = "Veuillez sélectionner une date valide (aujourd'hui ou dans le futur).";
            confirmationMessage.className = 'confirmation-message error';
            return;
        }
        
        // Afficher le message de confirmation
        const mealTypeText = {
            'breakfast': 'petit-déjeuner',
            'lunch': 'déjeuner',
            'dinner': 'dîner'
        };
        
        confirmationMessage.innerHTML = `
            <strong>Réservation confirmée!</strong><br>
            Merci ${name}, votre table pour ${guests} personne(s) est réservée pour le ${mealTypeText[mealType]} du ${date} à ${time}.<br>
            Un email de confirmation a été envoyé à ${email}.
        `;
        confirmationMessage.className = 'confirmation-message success';
        
        // Réinitialiser le formulaire
        bookingForm.reset();
        
        // Faire défiler jusqu'au message de confirmation
        confirmationMessage.scrollIntoView({ behavior: 'smooth' });
    });
    
    // Commentaire: Définir la date minimale pour le champ date (aujourd'hui)
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
    
    // Commentaire: Navigation fluide
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        });
    });
});