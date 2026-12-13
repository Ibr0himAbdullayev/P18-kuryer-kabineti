# P18. Kuryer kabineti

Kichik onlayn do‘konlar uchun jo‘natma holatini kuzatish tizimi.

## Muammo
Do‘kon va xaridor jo‘natma holatini yozishmalar orqali so‘raydi. Dispetcher ko‘chirilgan yetkazishlarni aniq ko‘rmaydi.

## Biznes qoidasi
Bajarilmagan yetkazishga yangi vaqt **hozirgi va avvalgi vaqtdan keyin** bo‘lishi shart. Avvalgi urinish tarixda qoladi.

## Ishga tushirish
Node.js 20 yoki undan yangi versiya kerak. Tashqi kutubxona o‘rnatilmaydi.

```bash
node src/demo.js   # qabul va rad holati
node --test           # avtomatik sinov
```

## Hujjatlar
[Arxitektura](docs/arxitektura.md) · [Ekran sxemalari](docs/ekranlar.md)

## Demo (v1.0)
Sayt: https://ibr0himabdullayev.github.io/P18-kuryer-kabineti/

Lokal ochish: `python -m http.server 8000`, so‘ng http://localhost:8000 (faylni ikki marta bosib ochish ishlamaydi).

Qabul va rad holati: Sotuvchi → Dispetcher → Kuryer (urinish bajarilmadi) → Dispetcher. Bo‘sh yoki o‘tgan vaqt rad etiladi, kelgusi vaqt saqlanadi.

[CI/CD va rollback](docs/cicd.md) · [Retrospektiva](docs/retrospektiva.md)

Ekranlar: [galereya](docs/ekranlar-galereya.md)
