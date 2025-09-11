Calculatrice Web

Une application de calculatrice full-stack développée avec Python (Flask) pour le backend et HTML/CSS/JavaScript pour le frontend. Cette application permet d'effectuer des calculs arithmétiques de base (+, -, *, /) avec une interface utilisateur moderne et responsive, accessible via un navigateur. Elle prend en charge les entrées clavier et les clics sur les boutons, avec une gestion des erreurs robuste.

Fonctionnalités





Calculs arithmétiques de base (addition, soustraction, multiplication, division).



Interface utilisateur intuitive avec support des entrées clavier (0-9, ., +, -, *, /, Entrée, Retour arrière).



Design responsive et moderne grâce à CSS.



Backend Flask sécurisé avec validation des entrées.



Gestion des erreurs (par exemple, division par zéro ou expressions invalides).

Technologies utilisées





Backend : Python 3, Flask



Frontend : HTML5, CSS3, JavaScript



Outils : Git, GitHub

Installation





Clonez le dépôt :

git clone https://github.com/gabrieldrdt/calculatrice.git
cd Calculatrice



Créez un environnement virtuel et installez les dépendances :

python -m venv venv
source venv/bin/activate  # Sur Windows : venv\Scripts\activate
pip install -r requirements.txt



Lancez l'application :

python calculatrice.py

pour acceder à la calculatrice "https://calculatrice-l7rf.onrender.com/"

Structure du projet

calculatrice/
├── app.py                # Backend Flask
├── static/               # Fichiers statiques
│   ├── css/style.css     # Styles CSS
│   └── js/script.js      # Logique JavaScript
├── templates/            # Templates HTML
│   └── index.html
├── requirements.txt      # Dépendances Python
├── README.md             # Documentation
└── .gitignore            # Fichiers à ignorer

Utilisation





Cliquez sur les boutons ou utilisez le clavier pour entrer des chiffres et des opérateurs.



Appuyez sur "=" ou la touche Entrée pour calculer.



Utilisez "C" ou la touche Retour arrière pour réinitialiser.

Améliorations possibles





Ajout d'un historique des calculs.



Support pour des opérations avancées (puissance, racine carrée, etc.).



Thème clair/sombre commutable.



Déploiement en ligne (par exemple, sur Render ou Heroku).

Auteur

Gabriel Durand-Touya - gabriel.durand-touya@epitech.eu

Projet réalisé dans le cadre d'une candidature pour une alternance, pour démontrer des compétences en développement full-stack.