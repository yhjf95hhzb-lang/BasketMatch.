# BasketMatch — demo

BasketMatch komandaların oyun üçün oyunçu tapmasına, fərdi oyunçuların isə oyun elanlarına müraciət etməsinə kömək edən responsive demo tətbiqidir.

## Lokal işə salmaq
1. Node.js 20 və ya daha yenisini quraşdırın.
2. Bu qovluqda terminal açın.
3. `npm install`
4. `npm run dev`
5. Brauzerdə `http://localhost:3000` açın.

## Render-də yayımlamaq
1. ZIP-i kompüterinizdə açın.
2. Qovluğu GitHub-da yeni repository-yə yükləyin.
3. Render panelində **New + → Blueprint** seçin və GitHub repository-ni qoşun. `render.yaml` faylı xidməti avtomatik konfiqurasiya edir.
   - Alternativ: **New + → Web Service** seçin; Build Command: `npm install && npm run build`; Start Command: `npm start`.
4. Deploy tamamlandıqda Render sizə `https://....onrender.com` formatında real link verəcək.

## Demo imkanları
- Oyun elanlarına baxış və axtarış
- Oyunçu/komanda profili nümunələri
- Elana müraciət etmək (demo daxilində)
- Yeni oyun elanı yaratmaq
- Müraciətlər və bonus bölmələri
- Admin paneli nümunəsi

## Vacib qeyd
Bu paket frontend demo/MVP başlanğıcıdır. Məlumatlar nümunədir və brauzer yaddaşında saxlanılır. Real istifadəçi hesabları, server bazası, fayl yükləmə, e-poçt/SMS bildirişləri və təhlükəsizlik üçün Supabase və əlavə backend inteqrasiyası lazımdır. Admin paneli real autentifikasiya ilə qorunmur; ictimai yayımdan əvvəl backend və giriş nəzarəti əlavə edin.
