
    $(document).ready(function() {
        // Detay butonuna tıklandığında çalışacak fonksiyon
        $('.btn-detail').on('click', function() {
            // Butondaki verileri al
            var orderId = $(this).data('id');
            var name = $(this).data('name');
            var date = $(this).data('date');
            var status = $(this).data('status');
            var phone = $(this).data('phone');
            var address = $(this).data('address');
            var total = $(this).data('total');
            var products = $(this).data('products'); // JSON formatında ürün dizisi

            // Modal alanlarına verileri yaz
            $('#modalOrderNo').text(orderId);
            $('#modalCustomer').text(name);
            $('#modalDate').text(date);
            $('#modalStatus').text(status);
            $('#modalPhone').text(phone);
            $('#modalAddress').text(address);
            $('#modalTotal').text(total);

            // Ürün listesini temizle ve yeniden oluştur
            var productHtml = '';
            // products verisi string gelirse JSON'a çevir güvenlik için lazımmış
            if (typeof products === 'string') {
                products = JSON.parse(products);
            }

            $.each(products, function(index, product) {
                productHtml += '<tr>';
                productHtml += '<td>' + product.name + '</td>';
                productHtml += '<td>' + product.grind + '</td>';
                productHtml += '<td class="text-center">' + product.qty + '</td>';
                productHtml += '<td class="text-right">' + product.price + ' ₺</td>';
                productHtml += '</tr>';
            });
            $('#modalProductList').html(productHtml);

            // Duruma göre badge rengini ayarla Bootstrap classları kullanıyourz
            var statusBadge = $('#modalStatus');
            statusBadge.removeClass('badge-warning badge-success badge-info badge-danger badge-secondary');
            
            if(status === 'Hazırlanıyor') statusBadge.addClass('badge-warning').css('background-color', '#ffc107');
            else if(status === 'Tamamlandı') statusBadge.addClass('badge-success').css('background-color', '#28a745');
            else if(status === 'Kargolandı') statusBadge.addClass('badge-info').css('background-color', '#17a2b8');
            else statusBadge.addClass('badge-secondary');

            // Modalı aç
            $('#orderDetailModal').modal('show');
        });
    });
