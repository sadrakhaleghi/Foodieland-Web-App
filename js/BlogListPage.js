const searchInputBox = document.querySelector('#search');
const blogPostCards = document.querySelectorAll('.Recipe-list-item');

if (searchInputBox) {
    searchInputBox.addEventListener('input', (e) => {
        const query = e.target.value.trim().toLowerCase();

        blogPostCards.forEach(postCard => {
            const postTitle = postCard.querySelector('h2').textContent.toLowerCase();
            
            if (postTitle.includes(query)) {
                postCard.classList.remove('hidden');
            } else {
                postCard.classList.add('hidden');
            }
        });
    });
}

const shufflePosts = (itemsArray) => {
    const shuffled = [...itemsArray]; 
    for (let idx = shuffled.length - 1; idx > 0; idx--) {
        const randomIdx = Math.floor(Math.random() * (idx + 1));
        [shuffled[idx], shuffled[randomIdx]] = [shuffled[randomIdx], shuffled[idx]]; 
    }
    return shuffled;
};

const paginationWrappers = document.querySelectorAll('.page-numbers-item');
const paginationBtns = document.querySelectorAll('.page-numbers-item button');

if (paginationBtns.length > 0) {
    const postsContainer = document.querySelector('.Recipe-list > ul');

    paginationBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const activeWrapper = e.target.closest('.page-numbers-item');

            paginationWrappers.forEach(wrapper => {
                wrapper.classList.remove('blackType');
                wrapper.classList.add('whiteType');
            });
            activeWrapper.classList.add('blackType');
            activeWrapper.classList.remove('whiteType');

            postsContainer.innerHTML = '';
            const rearrangedCards = shufflePosts(Array.from(blogPostCards));
            
            rearrangedCards.forEach(cardNode => {
                postsContainer.appendChild(cardNode);
            });
        });
    });
}