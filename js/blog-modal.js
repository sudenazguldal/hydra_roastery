$(document).ready(function() {

    // ---  6 duyuru default halde verileri burda tutuyoruz ---
    const defaultData = [
        {
            id: 1,
            title: "Yeni Sezon Ethiopia Hasatı",
            date: "29 KAS 2025",
            type: "image",
            source: "img/blog/harvest.jpg",
            image: "img/blog/harvest.jpg",
            shortDesc: "Bu yılın en beklenen hasadı sonunda stoklarımızda! Çiçeksi notalar ve yüksek asidite...",
            htmlContent: `
                <p>Bu yılın en beklenen hasadı sonunda stoklarımızda! Ethiopia Yirgacheffe bölgesinden gelen bu özel çekirdekler, 1900m - 2100m rakımda, volkanik topraklarda yetişti.</p>
                <div style="background: #faf4f8; padding: 20px; border-radius: 10px; margin: 20px 0; border-left: 3px solid #976986; display: flex; flex-direction: column; justify-content: center; min-height: 80px;">
                    <strong style="color: #976986;">Tadım Notları:</strong>
                    <span>Yasemin, Bergamot, Şeftali ve hafif bal bitişli.</span>
                </div>
                <p>Sınırlı stokla gelen bu özel seriyi kaçırmamak için hemen sipariş verebilir veya mağazamızda deneyimleyebilirsiniz.</p>
            `
        },
        {
            id: 2,
            title: "Barista Eğitim Atölyesi",
            date: "25 KAS 2025",
            type: "image",
            source: "img/blog/bea.jpg", 
            image: "img/blog/bea.jpg",
            shortDesc: "Kendi kahvenizi profesyonelce demlemek ister misiniz? V60 ve Chemex tekniklerini öğreniyoruz.",
            htmlContent: `
                <p>Evde kendi kahvenizi profesyonelce demlemek ister misiniz? Baş baristamız eşliğinde V60, Chemex ve Aeropress tekniklerini uygulamalı öğreniyoruz.</p>
                <div style="background: #faf4f8; padding: 20px; border-radius: 10px; margin: 20px 0; border-left: 3px solid #976986; display: flex; flex-direction: column; justify-content: center;">
                    <strong style="color: #976986;">Konu Başlıkları:</strong>
                    <ul style="margin-bottom:0; padding-left:15px;">
                        <li>Öğütüm kalınlığı ayarlama</li>
                        <li>Su sıcaklığı kontrolü</li>
                        <li>Demleme oranları (Ratio)</li>
                    </ul>
                </div>
                <p>Katılım 10 kişi ile sınırlıdır. Kayıt için mağazamızla iletişime geçiniz.</p>
            `
        },
        {
            id: 3,
            title: "Tüm Ekipmanlarda %20 İndirim",
            date: "20 KAS 2025",
            type: "image",
            source: "img/blog/ekipman.jpg",
            image: "img/blog/ekipman.jpg",
            shortDesc: "Evde demleme setinizi tamamlamanın tam zamanı. Ay sonuna kadar geçerli indirim başladı.",
            htmlContent: `
                <p>Evde demleme setinizi tamamlamanın tam zamanı! Hario, Kalita ve Aeropress ürünlerinde ay sonuna kadar geçerli indirim başladı.</p>
                <p>Kampanya hem mağazamızda hem de online alışverişlerde geçerlidir. Sepette kodu kullanmayı unutmayın.</p>
                <div style="background: #faf4f8; padding: 20px; border-radius: 10px; margin: 20px 0; border-left: 3px solid #976986; display: flex; flex-direction: column; justify-content: center; align-items: center;">
                    <strong style="color: #976986;">Kupon Kodu:</strong>
                    <span style="font-size: 24px; font-weight: 800; letter-spacing: 2px;">HYDRA20</span>
                </div>
            `
        },
        {
            id: 4,
            title: "Sürdürülebilir Kahve Sertifikamız",
            date: "15 KAS 2025",
            type: "image",
            source: "img/blog/surdurebilir.jpg",
            image: "img/blog/surdurebilir.jpg",
            shortDesc: "Çiftçiden fincana adil ticaret ilkelerini benimsiyoruz. Yeni sertifikamızı aldık.",
            htmlContent: `
                <p>Çiftçiden fincana adil ticaret (Fair Trade) ilkelerini benimsiyoruz. Yeni aldığımız sertifika ile karbon ayak izimizi %40 azalttığımızı belgeledik.</p>
                <div style="background: #faf4f8; padding: 20px; border-radius: 10px; margin: 20px 0; border-left: 3px solid #976986; display: flex; flex-direction: column; justify-content: center;">
                    <strong style="color: #976986;">Sertifika Detayı:</strong>
                    <span>Fair Trade & Organic Certified (2025)</span>
                </div>
                <p>Hydra Roastery'den içtiğiniz her kahve, doğaya ve üreticiye saygı duyuyor.</p>
            `
        },
        {
            id: 5,
            title: "Latte Art Yarışması",
            date: "10 KAS 2025",
            type: "youtube",
            source: "https://www.youtube.com/embed/ftzwByCgNUY?si=0ZtZ3B2EoLHsAQ_J", 
            image: "img/blog/latte-art.jpg",
            shortDesc: "Şehrin en iyi baristaları Hydra'da buluşuyor. İzleyici olarak katılmak serbest!",
            htmlContent: `
                <p>Şehrin en iyi baristaları Hydra Roastery'de buluşuyor! Süt ve kahvenin sanatla buluştuğu bu görsel şölene davetlisiniz.</p>
                <p>Kazanan yarışmacıya profesyonel espresso makinesi ve Hydra özel kahve seti hediye edilecektir.</p>
                <div style="background: #faf4f8; padding: 20px; border-radius: 10px; margin: 20px 0; border-left: 3px solid #976986; display: flex; flex-direction: column; justify-content: center;">
                    <strong style="color: #976986;">Yer:</strong>
                    <span>Caferağa Mah. Moda Cad. No: 12/A Kadıköy/İstanbul</span>
                </div>
            `
        },
        {
            id: 6,
            title: "Yeni Şubemiz Açılıyor!",
            date: "01 KAS 2025",
            type: "image",
            source: "img/services/unit-cafe.jpg",
            image: "img/services/unit-cafe.jpg",
            shortDesc: "Sizlerden gelen yoğun ilgi üzerine, İstanbul'un kalbi Kadıköy Moda'da ikinci şubemizi açıyoruz.",
            htmlContent: `
                <p>Sizlerden gelen yoğun ilgi üzerine, İstanbul'un kalbi Kadıköy Moda'da ikinci şubemizi açmanın heyecanını yaşıyoruz.</p>
                <p>Denize nazır konumumuzda, taze kavrulmuş kahvelerimizi yudumlarken günün yorgunluğunu atacaksınız.</p>
                <div style="background: #faf4f8; padding: 20px; border-radius: 10px; margin: 20px 0; border-left: 3px solid #976986; display: flex; flex-direction: column; justify-content: center;">
                    <strong style="color: #976986;">Açılış Sürprizi:</strong>
                    <span>İlk gün tüm kahveler bizden!</span>
                </div>
            `
        }
    ];

    // --- LOCALSTORAGE KONTROLÜ VE RENDER ---
    var storedData = localStorage.getItem('hydra_duyurular');
    var duyurular;

    if (storedData) {
        // Eğer admin panelinden yeni bir şey eklenmişse onu kullan
        
        duyurular = JSON.parse(storedData);
        // Eğer localstorage'da veri varsa ama 6 tane değilse default'u kullan
        if(duyurular.length === 0)  { 
             duyurular = defaultData;
             localStorage.setItem('hydra_duyurular', JSON.stringify(defaultData));
        }
    } else {
        duyurular = defaultData;
        localStorage.setItem('hydra_duyurular', JSON.stringify(defaultData));
    }

    const container = $('#blog-container');
    container.empty();

    duyurular.forEach(item => {
        let iconClass = 'fa-image';
        if(item.type === 'video') iconClass = 'fa-play-circle';
        else if(item.type === 'youtube') iconClass = 'fa-youtube';
        else if(item.type === 'audio') iconClass = 'fa-music';

        let cardHTML = `
            <div class="col-lg-4 col-md-6 mb-30">
                <div class="news-card" style="border-radius: 15px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.08); transition: 0.3s; background: #fff; height: 100%;">
                    
                    <div class="news-thumb p-relative">
                        <a href="javascript:void(0);" class="open-modal-btn" data-id="${item.id}">
                            <img src="${item.image}" alt="img" style="width: 100%; height: 250px; object-fit: cover;">
                        </a>
                        <div class="date-badge" style="position: absolute; top: 15px; right: 15px; background: #976986; color: #fff; padding: 5px 15px; border-radius: 20px; font-size: 12px; font-weight: 600;">
                            ${item.date.split(' ')[0]} ${item.date.split(' ')[1]}
                        </div>
                    </div>

                    <div class="news-content" style="padding: 25px;">
                        <h4 style="font-size: 20px; margin-bottom: 15px;">
                            <a href="javascript:void(0);" class="open-modal-btn" data-id="${item.id}" style="color: #2c2c2c;">${item.title}</a>
                        </h4>
                        <p style="color: #777; font-size: 14px; line-height: 1.6; margin-bottom: 20px;">${item.shortDesc}</p>
                        
                        <div class="file-icons d-flex align-items-center justify-content-between" style="border-top: 1px solid #eee; padding-top: 15px;">
                            <a href="javascript:void(0);" class="open-modal-btn" data-id="${item.id}" style="color: #976986; font-weight: 600; font-size: 14px;">
                                İncele <i class="fas fa-arrow-right ml-1"></i>
                            </a>
                            <div style="color: #ccc;"><i class="fas ${iconClass}"></i></div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        container.append(cardHTML);
    });

    // --- modal açmak için ---
    $(document).on('click', '.open-modal-btn', function(e) {
        e.preventDefault();
        let id = $(this).data('id');
        let data = duyurular.find(d => d.id == id); // == kullanarak string/number farkını yoksayıyoruz

        if (data) {
            $('#modalTitle').text(data.title);
            $('#modalDate').text(data.date);
            $('#modalContentArea').html(data.htmlContent);

            $('.media-item').hide();
            $('#modalMediaVideo').trigger('pause');
            $('#modalAudioPlayer').trigger('pause');
            $('#modalMediaIframe').attr('src', '');

            if (data.type === 'video') {
                $('#modalMediaVideo').attr('src', data.source).show();
            } else if (data.type === 'youtube') {
                $('#modalMediaIframe').attr('src', data.source).show();
            } else if (data.type === 'audio') {
                $('#modalAudioPlayer').attr('src', data.source);
                $('#modalMediaAudio').show();
            } else {
                $('#modalMediaImg').attr('src', data.source).show();
            }

            $('#dynamicBlogModal').modal('show');
        }
    });

    $('.close').on('click', function() { $('#dynamicBlogModal').modal('hide'); });
    $('#dynamicBlogModal').on('hidden.bs.modal', function () {
        $('#modalMediaVideo').trigger('pause');
        $('#modalAudioPlayer').trigger('pause');
        $('#modalMediaIframe').attr('src', '');
    });

});