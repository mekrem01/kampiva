# Kampiva Resmi Web Sitesi (v1.0 — Monolith Carbon)

Bu klasör, **GitHub Pages** veya **Vercel** üzerinde sıfır maliyetle yayınlanmaya hazır statik web sitesini ve Google Play / App Store uyumlu **Gizlilik Politikası** sayfasını içerir.

## Güvenli Yayın Adımları

1. **Release APK'nın SHA-256 Parmak İzini Al (Mac Terminal):**
   ```bash
   shasum -a 256 outputs/Kampiva-v3.1.apk
   ```
2. **APK'yı GitHub Releases'a Yükle:**
   * GitHub'da yeni bir repo aç (ör. `kampiva-web` veya mevcut repon) → **Releases → Create a new release** → `v3.1` etiketiyle `Kampiva-v3.1.apk` dosyasını ekle ve yayınla.
3. **`index.html` İçindeki 3 Satırı Güncelle:**
   * En alttaki `KAMPIVA_RELEASE` bloğuna kendi GitHub Release linkini ve adım 1'de aldığın `SHA-256` kodunu yapıştır.
   * `privacy.html` içindeki iletişim e-posta adresini kendi e-postanla değiştir.
4. **GitHub Pages'ı Aç (Ücretsiz HTTPS):**
   * Repo **Settings → Pages → Deploy from a branch → `main` / `/ (root)`** seç. 1 dakika içinde `https://KULLANICI_ADIN.github.io/kampiva-web/` adresinde yayına girer.
