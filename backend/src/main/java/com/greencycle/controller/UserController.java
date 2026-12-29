package com.greencycle.controller;

import com.greencycle.config.CurrentUser;
import com.greencycle.model.User;
import com.greencycle.model.WasteEntry;
import com.greencycle.repo.UserRepository;
import com.greencycle.repo.WasteEntryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class UserController {
    private final CurrentUser current;
    private final WasteEntryRepository entries;
    private final UserRepository users;

    /** Dashboard stats: balance, total kg, CO2 bachat */
    @GetMapping("/me/summary")
    @Transactional(readOnly = true)
    public Map<String, Object> summary(Authentication auth) {
        User u = current.get(auth);
        List<WasteEntry> list = entries.findByUserOrderByCreatedAtDesc(u);
        double kg = 0, co2 = 0;
        for (WasteEntry e : list) {
            kg += e.getWeightKg();
            co2 += e.getWeightKg() * e.getWasteType().getCo2PerKg();
        }
        return Map.of(
                "name", u.getName(),
                "email", u.getEmail(),
                "coins", u.getCoins(),
                "lifetimeCoins", u.getLifetimeCoins(),
                "totalKg", Math.round(kg * 10) / 10.0,
                "co2SavedKg", Math.round(co2 * 10) / 10.0,
                "deposits", list.size());
    }

    @GetMapping("/leaderboard")
    public List<Map<String, Object>> leaderboard() {
        List<Map<String, Object>> out = new ArrayList<>();
        int rank = 1;
        for (User u : users.findTop10ByOrderByLifetimeCoinsDesc()) {
            out.add(Map.of("rank", rank++, "name", u.getName(), "lifetimeCoins", u.getLifetimeCoins()));
        }
        return out;
    }
}
