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

