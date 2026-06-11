function toggleCategory(header) {
    const category = header.parentElement;
    
    // Fermer les autres catégories (optionnel, pour un effet accordéon pur)
    /*
    document.querySelectorAll('.skill-category').forEach(item => {
        if (item !== category) item.classList.remove('active');
    });
    */

    category.classList.toggle('active');
}

