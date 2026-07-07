document.addEventListener('DOMContentLoaded', () => {
    
    const exploreRecipesBtn = document.querySelector('.View-Recipes');
    if (exploreRecipesBtn) {
        exploreRecipesBtn.addEventListener('click', () => {
            window.location.href = "../html/HomePage.html#RecipeMain";
        });
    }

    const categoriesList = document.querySelector('.Categories ul');
    const loader = document.getElementById('global-loader');

    async function fetchCategories() {
        if (!categoriesList) return;
        
        if (loader) loader.classList.remove('hidden');

        try {
            const response = await fetch('https://foodieland-oq9b.onrender.com/api/categories/');
            
            if (!response.ok) {
                throw new Error('Error while connecting to server');
            }
            
            const categories = await response.json();
            console.log("categories data from the server:", categories);

            categoriesList.innerHTML = '';

            categories.forEach(category => {
                const li = document.createElement('li');
                li.className = 'Categories-item';
                
                const img = document.createElement('img');
                img.src = category.image || category.icon || ''; 
                img.alt = category.name || 'Category';

                const p = document.createElement('p');
                p.textContent = category.name;

                li.appendChild(img);
                li.appendChild(p);
                categoriesList.appendChild(li);
            });

        } catch (error) {
            console.error("Error fetching categories:", error);
            categoriesList.innerHTML = '<p style="color: red; text-align: center; width: 100%;">خطا در دریافت اطلاعات دسته‌بندی‌ها از سرور. لطفاً صفحه را رفرش کنید.</p>';
        } finally {
            if (loader) loader.classList.add('hidden');
        }
    }

    fetchCategories();


    const newsletterForm = document.querySelector('.comment form');
    const emailInput = document.getElementById('email-input');

    if (newsletterForm && emailInput) {
        newsletterForm.addEventListener('submit', async (e) => {
            e.preventDefault(); 
            
            const emailValue = emailInput.value.trim();
            
            if (!emailValue) {
                alert('Please Enter your E-mail');
                return;
            }

            if (loader) loader.classList.remove('hidden');

            try {
                const response = await fetch('https://foodieland-oq9b.onrender.com/api/subscribe/', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ email: emailValue }) 
                });

                if (!response.ok) {
                    throw new Error('Error while submitting email in server');
                }

                alert('Your email has been successfully subscribed to the newsletter!');
                emailInput.value = ''; 

            } catch (error) {
                console.error("Subscribe Error:", error);
                alert('Connection Error, please try again.');
            } finally {
                if (loader) loader.classList.add('hidden');
            }
        });
    }
});