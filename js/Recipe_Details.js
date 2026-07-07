document.addEventListener('DOMContentLoaded', () => {
    const loader = document.getElementById('global-loader');
    
    async function fetchRecipeDetails() {
        const nutritionBox = document.querySelector('.recipe-details-Nutritions');
        const mainArticle = document.querySelector('.recipe-details > article');
        
        if (!nutritionBox || !mainArticle) return;
        
        if (loader) loader.classList.remove('hidden');

        try {
            const response = await fetch('https://foodieland-oq9b.onrender.com/api/recipe-details/1/');
            if (!response.ok) throw new Error('Error fetching recipe details');
            
            const data = await response.json();
            
            console.log("Data received for this recipe:", data); 

            if (data.description) {
                mainArticle.innerHTML = data.description;
            }

            if (data.nutrition) {
                const nutritionItems = document.querySelectorAll('.recipe-details-Nutritions-item');
                
                nutritionItems.forEach(item => {
                    const label = item.querySelector('p:first-child').innerText.trim().toLowerCase();
                    const valueEl = item.querySelector('p:last-child');
                    
                    if (label.includes('calories') && data.nutrition.calories) valueEl.innerText = data.nutrition.calories;
                    if (label.includes('fat') && data.nutrition.totalFat) valueEl.innerText = data.nutrition.totalFat;
                    if (label.includes('protein') && data.nutrition.protein) valueEl.innerText = data.nutrition.protein;
                    if (label.includes('carbohydrate') && data.nutrition.carbohydrate) valueEl.innerText = data.nutrition.carbohydrate;
                    if (label.includes('cholesterol') && data.nutrition.cholesterol) valueEl.innerText = data.nutrition.cholesterol;
                });
            }

            const nutritionDesc = document.querySelector('.recipe-details-Nutritions > p');
            if (nutritionDesc && data.nutritionDescription) {
                nutritionDesc.innerText = data.nutritionDescription;
            }

        } catch (error) {
            console.error("Error:", error);
            mainArticle.innerHTML = '<p style="color: red;">Error fetching recipe details</p>';
        } finally {
            if (loader) loader.classList.add('hidden');
        }
    }

    fetchRecipeDetails();
});