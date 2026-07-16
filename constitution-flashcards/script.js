document.addEventListener('DOMContentLoaded', () => {
    // Load the JSON data
    let constitutionData = [];
    
    fetch('data.json')
        .then(response => response.json())
        .then(data => {
            constitutionData = data;
            console.log('Data loaded:', constitutionData);
            
            // Initialize your app here
            // Your other code here...
            const questionElement = document.getElementById('question');
            const answerElement = document.getElementById('answer');
            const randomBtn = document.getElementById('randomBtn');
            const flashcard = document.getElementById('flashcard'); 
            const progressCount = document.getElementById('progressCount');

            function getRandomCard(data) {
                const randomIndex = Math.floor(Math.random() * data.length);
                return data[randomIndex];
            }

            function displayCard(card) {
                questionElement.textContent = card.question;
                answerElement.textContent = card.answer;

                flashcard.classList.remove('flipped');
            }

            randomBtn.addEventListener('click', () => {
                const randomCard = getRandomCard(constitutionData);
                displayCard(randomCard);

            });
        })
        .catch(error => {
            console.error('Error loading data:', error);
        });
});