# Ana sayfa SEO ve içerik geliştirmesi

## Yapılacaklar
- Ana sayfanın üst bölümündeki boş sağ alana mevcut gerçek çekici fotoğraflarından güçlü bir kapak görseli yerleştirmek; telefon ve WhatsApp çağrılarını korumak.
- Üst alana ana sayfa, hizmetler, hakkımızda, galeri, SSS ve iletişim bağlantılarını; ayrıca şehir içi ve şehir dışı hizmet sayfalarına geçişleri eklemek.
- Lovable AI Gateway kullanarak Batman çekici aramalarına uygun, doğal Türkçe soru-cevap içeriği üretmek ve ana sayfaya erişilebilir bir SSS bölümü eklemek.
- Ana sayfadaki mevcut işletme verisini `LocalBusiness` olarak düzenlemek ve görünür SSS içeriğiyle birebir eşleşen `FAQPage` verisini eklemek.
- Ana sayfa, şehir içi ve şehir dışı sayfalarını masaüstü ve mobil ölçülerde açıp menü bağlantılarını, görseli ve metin taşmalarını kontrol etmek.
- Sayfa kaynaklarındaki yapılandırılmış veriyi ayrıştırarak zorunlu işletme alanlarını, SSS soru-cevap eşleşmelerini ve geçerli JSON çıktısını doğrulamak.

## Teknik notlar
- Yeni görsel üretilmeyecek; işletmeye ait mevcut çekici fotoğrafı kullanılacak.
- SSS metni üretim sırasında AI Gateway’den alınacak ve sayfaya sabit içerik olarak eklenecek; ziyaret sırasında harici istek yapılmayacak.
- İşletme adı, telefon, 7/24 çalışma bilgisi ve mevcut hizmet bölgeleri korunacak.
