document.addEventListener('DOMContentLoaded', function() {

    const form = document.getElementById('addAnnouncementForm');

    // Eğer bu sayfada form yoksa (başka sayfada js çağrıldıysa) hata vermesin diye durduruyoruz.
    if (!form) return; 

    // Formun gönderilmesini (sayfa yenilemesini) engelle ve sahte başarı mesajı ver
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Sayfanın yenilenmesini durdurur

        // Sanki bir işlem yapıyormuş gibi 1 saniye bekle (Opsiyonel havalı efekt)
        const btn = document.querySelector('button[type="submit"]');
        const originalText = btn.innerText;
        btn.innerText = "İşleniyor...";
        btn.disabled = true;

        setTimeout(function() {
            // Başarı mesajı
            alert('BAŞARILI! Duyuru sisteme işlendi. (Not: Veritabanı bağlantısı olmadığı için değişiklikler canlıya yansımaz)');
            
            // Formu temizle
            form.reset();
            
            // Dosya yükleme alanını sıfırla
            const uploadText = document.getElementById('uploadText');
            const uploadIcon = document.getElementById('uploadIcon');
            
            if(uploadText) {
                uploadText.innerText = "Dosyayı buraya sürükleyin veya seçin";
                uploadText.style.color = "#777";
            }
            if(uploadIcon) {
                uploadIcon.className = "fas fa-cloud-upload-alt";
                uploadIcon.style.color = "#976986";
            }

            // Butonu eski haline getir
            btn.innerText = originalText;
            btn.disabled = false;
        }, 800);
    });

    // Dosya seçildiğinde ismi gösterme (Görseli düzeltir)
    const fileInput = document.getElementById('fileInput');
    if(fileInput) {
        fileInput.addEventListener('change', function () {
            if (this.files && this.files[0]) {
                var fileName = this.files[0].name;
                var textElement = document.getElementById('uploadText');
                var iconElement = document.getElementById('uploadIcon');
                
                textElement.innerText = "Seçilen: " + fileName;
                textElement.style.color = "#27ae61";
                textElement.style.fontWeight = "bold";
                
                iconElement.className = "fas fa-check-circle";
                iconElement.style.color = "#27ae61";
            }
        });
    }

    // Temizle butonu da çalışıyormuş gibi yapsın
    const resetBtn = document.getElementById('resetBtn');
    if(resetBtn) {
        resetBtn.addEventListener('click', function() {
            if(confirm('Formu temizlemek istediğinize emin misiniz?')) {
                form.reset();
                document.getElementById('uploadText').innerText = "Dosyayı buraya sürükleyin veya seçin";
                document.getElementById('uploadIcon').className = "fas fa-cloud-upload-alt";
            }
        });
    }

});