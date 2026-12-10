# CI/CD, reliz va rollback

```mermaid
flowchart TD
  A["push / Pull Request"] --> B["Tayyorlash: kodni olish, Node.js"]
  B --> C{"node --test: 2 ta test"}
  C -- FAIL --> X["Reliz to‘xtaydi, xato tuzatiladi"]
  C -- PASS --> D["Reliz paketi: index.html + src/"]
  D --> E["Sinov muhiti: lokal serverda qabul va rad sinovi"]
  E --> F{"Mas’ul tasdig‘i"}
  F -- yo‘q --> X
  F -- ha --> G["v1.0 tegi va GitHub Pages"]
```

CI qismi GitHub Actions’da ishlaydi. Sinov muhiti, tasdiq va reliz bosqichlari qo‘lda bajariladigan reja. GitHub Pages `main` tarmog‘ini CI natijasini kutmasdan chiqaradi, shuning uchun `main` faqat testlar o‘tgach yangilanishi kerak.

## Reliz (v1.0)
1. `node --test` va CI yashil ekanini tekshirish.
2. Lokal serverda qabul va rad holatini bosib ko‘rish.
3. `v1.0` tegini qo‘yish va Pages sahifasini tekshirish.

## Rollback (reja)
1. Sayt ochilmasa yoki qoida noto‘g‘ri ishlasa, yangi relizlar to‘xtatiladi.
2. Xato commit `git revert <commit>` bilan bekor qilinadi (merge commit uchun `-m 1`), so‘ng push qilinadi.
3. Natija oxirgi ishlagan teg bilan solishtiriladi, test va ikki holat qayta tekshiriladi.
