        const tabs = document.querySelectorAll('.services__tab-btn');
        const panels = document.querySelectorAll('.services__tab');

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const target = tab.dataset.tab;

                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');

                panels.forEach(p => {
                    p.classList.remove('active');
                    if (p.dataset.panel === target) {
                        p.classList.add('active');
                    }
                });
            });
        });
