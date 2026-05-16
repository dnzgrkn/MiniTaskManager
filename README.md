# Mini Görev Yöneticisi · Task Manager

Web Geliştirme (JavaScript) eğitiminin bitirme projesi. **React + Vite + TypeScript + Tailwind CSS v4** ile geliştirilmiş, görev yönetimi için tam CRUD özellikleri sunan bir tek-sayfa uygulama.

## Özellikler

- ✅ **Ekle** — Başlık, açıklama ve öncelik (Düşük / Orta / Yüksek) ile yeni görev oluştur
- 📋 **Listele** — Tüm görevleri kart düzeninde, kalan-tamamlanan sayacıyla birlikte göster
- ✏️ **Güncelle** — Görev içeriğini düzenle, statüsünü (Yapılacak / Devam Ediyor / Tamamlandı) değiştir
- 🗑️ **Sil** — Onay alarak görev sil
- 🔍 **Filtrele** — Statü ve önceliğe göre filtreleme
- 💾 **LocalStorage** — Veriler tarayıcıda kalıcı olarak saklanır

## Klasör Yapısı

```
src/
├── Components/             # Tekrar kullanılabilir UI bileşenleri
│   ├── Header.tsx          # Üst başlık + ilerleme sayacı
│   ├── TaskForm.tsx        # Görev ekle/düzenle formu
│   ├── TaskItem.tsx        # Tekil görev kartı
│   ├── TaskList.tsx        # Görev listesi
│   ├── FilterBar.tsx       # Statü + öncelik filtreleri
│   └── EmptyState.tsx      # Boş durum ekranı
├── Pages/
│   └── HomePage.tsx        # Ana sayfa — tüm state + CRUD mantığı
├── Interfaces/
│   └── Task.ts             # TypeScript tip tanımları
├── utils/
│   └── storage.ts          # LocalStorage yardımcıları
├── App.tsx
├── main.tsx
└── index.css               # Tailwind v4 + tema değişkenleri
```

## Teknoloji Yığını

| Kategori | Teknoloji |
| --- | --- |
| Framework | React 18 |
| Build Tool | Vite 5 |
| Dil | TypeScript 5 |
| Stil | Tailwind CSS v4 |
| Deploy | Netlify |

## Kurulum & Çalıştırma

```bash
# 1. Klonla
git clone https://github.com/dnzgrkn/MiniTaskManager.git
cd MiniTaskManager

# 2. Bağımlılıkları kur
npm install

# 3. Geliştirme sunucusunu başlat
npm run dev
# → http://localhost:5173

# 4. Üretim build'i al
npm run build
# → dist/ klasörü
```

