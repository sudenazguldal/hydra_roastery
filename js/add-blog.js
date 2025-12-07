$('#addAnnouncementForm').on('submit', function(e) {
            e.preventDefault();

            //  kullanıcının girdiği temiz verileri alır
            var title = $('#p_title').val();
            var date = $('#p_date').val();
            var type = $('#p_type').val();
            var source = $('#p_source').val();
            var shortDesc = $('#p_shortDesc').val();
            
            var fullDesc = $('#p_fullDesc').val(); 
            var boxTitle = $('#p_boxTitle').val(); 
            var boxContent = $('#p_boxContent').val(); 

          
            
            // Satır başlarını <br> etiketiyle değiştiriyoruz paragraf olsun diye
            var generatedHTML = `<p>${fullDesc.replace(/\n/g, '<br>')}</p>`;

            // Eğer pembe kutu alanları doldurulduysa, pembe kutu hmtl kodunu ekle
            if (boxTitle && boxContent) {
                generatedHTML += `
                <div style="background: #faf4f8; padding: 20px; border-radius: 10px; margin: 20px 0; border-left: 3px solid #976986; display: flex; flex-direction: column; justify-content: center; min-height: 80px;">
                    <strong style="color: #976986;">${boxTitle}:</strong>
                    <span>${boxContent}</span>
                </div>`;
            }

            // Veriyi paketle 
            var image = source; 
            if(type === 'video' || type === 'youtube') {
                image = 'img/blog/latte-art.jpg'; // Video ise varsayılan kapak
            }

            var newPost = {
                id: Date.now(),
                title: title,
                date: date,
                type: type,
                source: source,
                image: image,
                shortDesc: shortDesc,
                htmlContent: generatedHTML // üretilen hmtl kodu burda
            };

            //LocalStorage'a kayıt et
            var existingPosts = localStorage.getItem('hydra_duyurular');
            var posts = [];
            if (existingPosts) posts = JSON.parse(existingPosts);
            
            posts.unshift(newPost); // en başa eklemek için
            localStorage.setItem('hydra_duyurular', JSON.stringify(posts));

            alert('Duyuru başarıyla yayınlandı!');
            window.location.href = 'blog.html';
        });

        // eklenenleri silmek için sıfırlama butonu
        $('#resetBtn').on('click', function() {
            if(confirm('Tüm eklenen duyurular silinecek. Emin misiniz?')) {
                localStorage.removeItem('hydra_duyurular');
                alert('Sıfırlandı!');
                window.location.href = 'blog.html';
            }
        });