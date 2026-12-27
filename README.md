# CHOOSE RIGHT

## תיאור

הפרויקט הוא משחק שאלות. המורה יוצר את החידון, שמורכב משאלות. לכל שאלה יש ארבע תשובות אפשריות: תשובה אחת נכונה ושלוש תשובות שגויות. לכל חידון מוקצב זמן מוגבל למענה.

התלמיד מזין את הקוד של החידון כדי לשחק בו, ומקבל ציון בסוף.

## מודל נתונים

יצרתי 4 מודלים: Attempt.ts, Question.ts, Quiz.ts, User.ts, ולזה הם משמשים:

1. **Attempt.ts:** שומר את הנתונים של השחקן בחידון, כמו מה הוא ענה ומה היה הציון שלו בחידון.
2. **Question.ts:** שומר את הנתונים של השאלה בחידון, כמו מה השאלה ומה הסדר שלה (ראשונה, שנייה וכו').
3. **Quiz.ts:** שומר את הנתונים של החידון, כמו מה הכותרת ומה הנושא של החידון.
4. **User.ts:** שומר את הנתונים של המשתמש, כמו השם המלא והתפקיד שלו.

כל הנתונים נשמרים ב-MongoDB.

### קשרים

- Quiz → User (המורה שיצר את החידון)
- Question → Quiz (החידון שהשאלה שייכת אליו)
- Attempt → Quiz ו-User (איזה חידון, ואיזה תלמיד שיחק בו)

### ייחודיים

- email ב-User
- joinCode ב-Quiz
- quiz + student ב-Attempt (תלמיד יכול לשחק בחידון רק פעם אחת)

## API

| Method | Path | הרשאה |
|---|---|---|
| GET | /api/health | כולם |
| POST | /api/auth/register | כולם |
| POST | /api/auth/login | כולם |
| GET | /api/auth/me | מחובר |
| POST | /api/auth/logout | מחובר |
| POST | /api/quizzes | מורה |
| GET | /api/quizzes | כולם |
| GET | /api/quizzes/:id | כולם |
| PATCH | /api/quizzes/:id | מורה (הבעלים של החידון) |
| DELETE | /api/quizzes/:id | מורה (הבעלים של החידון) |

כרגע יש לי API לחידונים ו-API להתחברות, ולכולם יש routes, controllers וטסטים. יש לי גם שני middlewares, requireAuth.ts ו-requireRole.ts:

- **requireAuth.ts:** בודק אם המשתמש ששולח בקשת GET, POST וכו' הוא משתמש מחובר, כך שמישהו בלי חשבון לא יכול לבצע את הבקשה.
- **requireRole.ts:** יש בו פונקציה שמקבלת תפקיד, למשל "student". זה התפקיד שנדרש כדי לבצע את הבקשה. אם למשתמש ששולח את הבקשה יש את אותו תפקיד, הוא יכול לבצע אותה. אחרת הוא לא יכול.

לדוגמה, כדי לערוך חידון צריך להיות מחובר כמורה, וכדי להתנתק צריך להיות מחובר.

## הרצה מקומית

MongoDB צריך לרוץ.

להרצת השרת:

```
cd server
npm install
הגדירו את ה-.env כמו שמוסבר ב-.env.example
npm run dev
```

להרצת הלקוח:

```
cd client
npm install
npm run dev
```

להרצת הטסטים:

```
cd server
npm test
```

## משתני סביבה

אלה המשתנים ב-.env.example של השרת:

```
NODE_ENV=development        (development, test או production)
PORT=3001                   (הפורט של השרת)
MONGODB_URI=mongodb://127.0.0.1:27017/chooseRight   (הקישור למסד הנתונים)
JWT_SECRET=change_me_to_at_least_32_random_characters   (הסוד של טוקן ההתחברות, לפחות 32 תווים)
```

## צילומי מסך

בהמשך

## קישורים חיים ומשתמשי דמו

בהמשך