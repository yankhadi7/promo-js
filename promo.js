document.addEventListener('DOMContentLoaded', function () {
    if (window.location.pathname === '/promotion') {

        const promoHTML = `
        <div class="promo-card">
            <div class="promo-bg">
                <div class="promo-container">

                    <div class="promo-block">
                        <button class="collapsible"><img src="https://dash.takenupload.org/69ecaced7e6f5"></button>
                        <div class="promo-content">
                            <p><strong style="color:#ffff00;">BONUS NEW MEMBER 20%</strong></p>
                        </div>
                    </div>

                    <div class="promo-block">
                        <button class="collapsible"><img src="https://dash.takenupload.org/69ecacf6bb5dd"></button>
                        <div class="promo-content">
                            <p><strong style="color:#ffff00;">BONUS DEPOSIT HARIAN 10%</strong></p>
                        </div>
                    </div>

                    <div class="promo-block">
                        <button class="collapsible"><img src="https://dash.takenupload.org/69ecad0184d13"></button>
                        <div class="promo-content">
                            <p><strong style="color:#ff0000;">BONUS DEPOSIT QRIS 5K</strong></p>
                        </div>
                    </div>

                    <div class="promo-block">
                        <button class="collapsible"><img src="https://dash.takenupload.org/69ecad1be090a"></button>
                        <div class="promo-content">
                            <p><strong style="color:#ff0000;">Bonus Begadang 50%</strong></p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
        `;

        let navbar;
        if (window.innerWidth >= 1200) {
            navbar = document.querySelector('.menubar.navbar.navbar-dark.bg-dark.py-2.px-2.d-none.d-xl-block');
        } else {
            navbar = document.querySelector('.menubar.navbar.navbar-dark.bg-dark.py-2.px-2.d-xl-none');
        }

        if (navbar) {
            navbar.insertAdjacentHTML('afterend', promoHTML);

            document.querySelectorAll('.collapsible').forEach(btn => {
                btn.addEventListener('click', function () {
                    const content = this.nextElementSibling;
                    content.style.display = content.style.display === 'block' ? 'none' : 'block';
                });
            });
        }

        // === INJECT CSS BIAR NEMPEL ===
        const style = document.createElement('style');
        style.innerHTML = `
            .promo-block {
                width: 100%;
                margin: 0;
                padding: 0;
            }

            .collapsible {
                width: 100%;
                border: none;
                padding: 0;
                margin: 0;
                background: none;
            }

            .collapsible img {
                width: 100%;
                display: block;
            }

            .promo-content {
                display: none;
                padding: 10px;
            }

            /* FIX BIAR FULL & NEMPEL */
            .container.my-3,
            .container,
            .row,
            .col-12 {
                padding: 0 !important;
                margin: 0 !important;
                max-width: 100% !important;
                width: 100% !important;
            }

            .row {
                --bs-gutter-x: 0 !important;
                --bs-gutter-y: 0 !important;
            }

            img {
                display: block;
            }
        `;
        document.head.appendChild(style);
    }
});