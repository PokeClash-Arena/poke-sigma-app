/* STARTER PAGE */

.starter-grid {
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 25px;
    width: 100%;
    max-width: 950px;
    margin: 40px auto;
}

.starter-card {
    display: flex !important;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 280px;
    padding: 20px;
    background: linear-gradient(145deg, #18365e, #0c1b34) !important;
    border: 2px solid #42618d;
    border-radius: 18px;
    cursor: pointer;
    transition: 0.3s;
    color: white !important;
    visibility: visible !important;
    opacity: 1 !important;
}

.starter-card:hover {
    transform: translateY(-8px);
    border-color: #ffca45;
    box-shadow: 0 10px 25px rgba(255, 190, 50, 0.2);
}

.starter-card.selected {
    border: 3px solid #ffca45;
    background: linear-gradient(145deg, #294d79, #142849) !important;
}

.starter-card img {
    display: block !important;
    width: 180px;
    height: 180px;
    object-fit: contain;
    margin-bottom: 12px;
}

.starter-card h3 {
    display: block !important;
    color: #ffcf55 !important;
    font-size: 23px;
    margin: 10px 0;
    visibility: visible !important;
}

.starter-card p {
    display: block !important;
    color: #ffffff !important;
    font-size: 15px;
    margin: 5px 0;
    visibility: visible !important;
}

.starter-buttons {
    display: flex;
    justify-content: center;
    gap: 18px;
    margin-top: 20px;
}

.back-btn {
    padding: 15px 35px;
    border: 2px solid #ffbf36;
    border-radius: 30px;
    background: transparent;
    color: #ffcf55;
    font-weight: bold;
    cursor: pointer;
}

.back-btn:hover {
    background: #18365e;
}

.starter-card.selected::after {
    content: "✓ SELECTED";
    color: #ffcf55;
    font-weight: bold;
    margin-top: 12px;
}

@media (max-width: 700px) {
    .starter-grid {
        grid-template-columns: 1fr;
        max-width: 350px;
    }
}
