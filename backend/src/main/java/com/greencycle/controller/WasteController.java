package com.greencycle.controller;

import com.greencycle.config.CurrentUser;
import com.greencycle.model.User;
import com.greencycle.model.WasteEntry;
import com.greencycle.model.WasteType;
import com.greencycle.repo.UserRepository;
import com.greencycle.repo.WasteEntryRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import java.util.Arrays;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class WasteController {
    private final WasteEntryRepository entries;
    private final UserRepository users;
    private final CurrentUser current;

    public record DepositReq(
            @NotNull(message = "Choose a waste type") WasteType type,
            @DecimalMin(value = "0.1", message = "Minimum weight is 0.1 kg")
            @DecimalMax(value = "100", message = "Maximum 100 kg per deposit") double weightKg) {}

    /** Public: login page par rates dikhane ke liye */
    @GetMapping("/waste-types")
    public List<Map<String, Object>> types() {
        return Arrays.stream(WasteType.values())
                .map(t -> Map.<String, Object>of("key", t.name(), "label", t.getLabel(), "coinsPerKg", t.getCoinsPerKg()))
                .toList();
    }

    @PostMapping("/waste")
    @Transactional
    public Map<String, Object> deposit(@Valid @RequestBody DepositReq r, Authentication auth) {
        User u = current.get(auth);
        int coins = (int) Math.max(1, Math.round(r.weightKg() * r.type().getCoinsPerKg()));

        WasteEntry e = new WasteEntry();
        e.setUser(u);
        e.setWasteType(r.type());
        e.setWeightKg(r.weightKg());
        e.setCoins(coins);
        entries.save(e);

        u.setCoins(u.getCoins() + coins);
        u.setLifetimeCoins(u.getLifetimeCoins() + coins);
        users.save(u);
        return Map.of("coinsEarned", coins, "balance", u.getCoins());
    }

    @GetMapping("/waste")
    @Transactional(readOnly = true)
    public List<Map<String, Object>> history(Authentication auth) {
        return entries.findByUserOrderByCreatedAtDesc(current.get(auth)).stream()
                .map(e -> Map.<String, Object>of(
                        "id", e.getId(),
                        "type", e.getWasteType().name(),
                        "label", e.getWasteType().getLabel(),
                        "weightKg", e.getWeightKg(),
                        "coins", e.getCoins(),
                        "createdAt", e.getCreatedAt().toString()))
                .toList();
    }
}
