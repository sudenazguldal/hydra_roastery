(function ($) {
    "use strict";

    
    const brandPurple = '#976986';
    const coffeeBrown = '#6F4E37';
    const dustyOlive = '#7F9172';
    const charcoalBlue   = '#2E4057';

    // ---  SÜTUN GRAFİK (AYLIK SATIŞ) ---
    if (document.getElementById('salesChart')) {
        const ctxSales = document.getElementById('salesChart').getContext('2d');
        new Chart(ctxSales, {
            type: 'bar',
            data: {
                
                labels: ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'],
                datasets: [{
                    label: 'Satış (Adet)',
                    
                    data: [65, 59, 80, 81, 156, 105, 97, 160, 143, 152, 200, 194],
                    backgroundColor: brandPurple, 
                    borderRadius: 4,
                    barThickness: 15, // Çubukların kalınlığı
                    hoverBackgroundColor: coffeeBrown 
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { borderDash: [5, 5], color: '#f0f0f0' },
                        ticks: { color: '#888' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { 
                            color: '#555',
                            font: { size: 10 } 
                        }
                    }
                }
            }
        });
    }

    // ---  PASTA GRAFİK (KATEGORİ DAĞILIMI) ---
    if (document.getElementById('categoryChart')) {
        const ctxCat = document.getElementById('categoryChart').getContext('2d');
        new Chart(ctxCat, {
            type: 'doughnut',
            data: {
                
                labels: ['Filtre Kahve', 'Espresso', 'İmza Tatlar', 'Ekipman'],
                datasets: [{
                    // Veri yüzdeleri 
                    data: [35, 30, 20, 15], 
                    backgroundColor: [
                        coffeeBrown,  // filtre Kahve -> Kahverengi
                        brandPurple,  // espresso -> Marka Moru
                        dustyOlive,  // imza Tatlar -> yeşil
                        charcoalBlue     // ekipman -> maviş
                    ],
                    borderWidth: 0, 
                    hoverOffset: 10
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%', // ortadaki boşluk oranı
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { 
                            usePointStyle: true, 
                            padding: 20,
                            font: { size: 12, family: "'Segoe UI', sans-serif" },
                            color: '#555'
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                // Tooltip'in sonuna '%' işareti ekliyoruz ki profosyonel olsun
                                return ' ' + context.label + ': %' + context.raw;
                            }
                        }
                    }
                }
            }
        });
    }

})(jQuery);