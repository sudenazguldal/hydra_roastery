$(document).ready(function() {
        
        // Fiyatları sayıya çeviren yardımcı fonksiyon (Örn 2.199  -> 2199)
        function parsePrice(priceStr) {
            // ₺ işaretini ve boşlukları temizle noktaları kaldır
            return parseFloat(priceStr.replace('₺', '').replace(/\./g, '').trim());
        }

        // Sayıyı para formatına çeviren yardımcı fonksiyon (Örn 2199 -> 2.199 ₺)
        function formatPrice(price) {
            return price.toLocaleString('tr-TR') + ' ₺';
        }

        // hesaplama fonksiyonu
        function updateCartTotals() {
            let grandTotal = 0;

            // Tablodaki her bir satırı gez
            $('tbody tr').each(function() {
                // birim fiyatı al
                let priceText = $(this).find('.product-price .amount').text();
                let price = parsePrice(priceText);

                // adeti al
                let quantity = parseInt($(this).find('.product-quantity input').val());
                
                // adet 1'den küçükse 1 yap 
                if(quantity < 1) {
                    quantity = 1;
                    $(this).find('.product-quantity input').val(1);
                }

                // satır toplamını hesapla
                let rowTotal = price * quantity;

                // satır toplamını ekrana yaz
                $(this).find('.product-subtotal .amount').text(formatPrice(rowTotal));

                // genel toplama ekle
                grandTotal += rowTotal;
            });

            // sağdaki "Sepet Özeti" alanını güncelle
            // Ara Toplam  
            $('.cart-page-total ul li:eq(0) span').text(formatPrice(grandTotal));
            
            // Genel Toplam  
            $('.cart-page-total ul li:last-child span').text(formatPrice(grandTotal));
        }

        // --- OLAY DİNLEYİCİLERİ ---

        // adet kutusu değiştiğinde hesapla
        $('.product-quantity input').on('change keyup input', function() {
            updateCartTotals();
        });

        // silme butonuna basıldığında
        $('.product-remove a').on('click', function(e) {
            e.preventDefault(); // sayfanın yukarı zıplamasını engelle
            
            // satırı sil
            $(this).closest('tr').fadeOut(300, function() { 
                $(this).remove(); 
                // silme işlemi bitince toplamı tekrar hesapla
                updateCartTotals();
            });
        });

        // sayfa ilk açıldığında da bir kez hesapla (varsayılan değerler için)
        updateCartTotals();
    });