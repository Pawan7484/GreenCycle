# GreenCycle – Smart Waste Management & Coin Rewards

Java Full Stack project: **Spring Boot 3 + MySQL + JWT** (backend) aur **React (Vite)** (frontend).
Dono ek hi folder me hain:

```
green-cycle/
├── backend/    Spring Boot API  (port 8080)
└── frontend/   React app        (port 5173)
```

## Features
- **Login / Register** (pehla page) – JWT authentication, BCrypt password
- **Waste deposit** – type + weight daalo, coins automatically milte hain
  (Plastic 10, Paper 5, Glass 8, Metal 15, E-waste 30, Organic 2 coins per kg)
- **Wallet** – balance, total earned coins, kg recycled, CO2 saved
- **Rewards store** – Shopping, Food, Travel, Bills & recharge, Study, Give back (donation / tree plantation)
- **Coupon code** – redeem karne par unique code (`GC-XXXXXXXX`) milta hai, "My coupons" me dikhta hai
- **Extra (apni taraf se):** 20 welcome coins, leaderboard, CO2 impact, live coin preview, rewards category filter

## Requirements
| Tool | Version |
|------|---------|
| JDK | 17 ya usse upar |
| Maven | 3.9+ (ya IntelliJ / Eclipse me open karke run karo) |
| Node.js | 18+ |
| MySQL | 8 (optional – neeche H2 option bhi hai) |

Check karo: `java -version`, `mvn -version`, `node -v`

## Run kaise karein

### 1) Backend
```bash
cd backend
mvn spring-boot:run
```
- Default me **H2 in-memory database** use hota hai, isliye MySQL setup zaroori nahi hai.
  Backend restart hone par demo data reset ho jata hai.
- MySQL use karna ho to profile chalao; database `greencycle` apne aap ban jata hai:
  ```bash
  mvn spring-boot:run -Dspring-boot.run.profiles=mysql
  ```
- MySQL password alag hai? Windows PowerShell me:
  ```powershell
  $env:DB_PASSWORD="apna_password"
  mvn spring-boot:run -Dspring-boot.run.profiles=mysql
  ```

Jab console me `Started GreenCycleApplication` dikhe, backend ready hai.
Pehli baar start par 12 demo rewards automatically add ho jate hain.

### 2) Frontend (naya terminal)
```bash
cd frontend
npm install
npm run dev
```
Browser me kholo: **http://localhost:5173**

## Test flow
1. **Create account** → naam, email, password (min 6) → 20 welcome coins milenge
2. Dashboard → waste type + weight → **Deposit & earn coins**
3. **Rewards** → coupon redeem karo → code milega
4. **Leaderboard** → top recyclers dekho

## API (short)
| Method | URL | Auth |
|--------|-----|------|
| POST | `/api/auth/register`, `/api/auth/login` | No |
| GET | `/api/waste-types` | No |
| POST / GET | `/api/waste` | Yes |
| GET | `/api/me/summary`, `/api/leaderboard` | Yes |
| GET | `/api/rewards`, `/api/redemptions` | Yes |
| POST | `/api/rewards/{id}/redeem` | Yes |

## Common problems
- **`Access denied for user 'root'`** → MySQL password galat hai, `DB_PASSWORD` set karo ya H2 profile use karo.
- **`invalid target release: 17` / Java version error** → JDK 17+ install karo aur `JAVA_HOME` usi par point kare.
- **`mvn` not recognized** → Maven ka `bin` folder PATH me add karo, ya project ko IntelliJ me open karke `GreenCycleApplication` run karo.
- **Port 8080 busy** → `application.properties` me `server.port` badlo aur `frontend/vite.config.js` ka proxy bhi update karo.
- **Lombok errors (VS Code/Eclipse)** → Lombok plugin/extension install karo. IntelliJ me annotation processing ON rakho.
- **Login ke baad blank/401** → backend chal raha hai ya nahi check karo (frontend `/api` calls ko 8080 par proxy karta hai).

## Aage kya add kar sakte ho
Admin panel (rewards manage karna), pickup request + map, QR-based deposit verification, email OTP,
weekly challenges / badges, real partner coupon API.

> Note: Reward partners (Local Mart, City Cafe, etc.) demo data hain.
