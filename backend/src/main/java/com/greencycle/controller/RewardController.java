package com.greencycle.controller;

import com.greencycle.config.ApiException;
import com.greencycle.config.CurrentUser;
import com.greencycle.model.Redemption;
import com.greencycle.model.Reward;
import com.greencycle.model.User;
import com.greencycle.repo.RedemptionRepository;
import com.greencycle.repo.RewardRepository;
import com.greencycle.repo.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class RewardController {
    private final RewardRepository rewards;
    private final RedemptionRepository redemptions;
    private final UserRepository users;
    private final CurrentUser current;

    @GetMapping("/rewards")
    public List<Reward> list() {
        return rewards.findAllByOrderByCostAsc();
    }

    @PostMapping("/rewards/{id}/redeem")
    @Transactional
    public Map<String, Object> redeem(@PathVariable Long id, Authentication auth) {
        User u = current.get(auth);
        Reward r = rewards.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Reward not found"));
        if (u.getCoins() < r.getCost()) {
            throw new ApiException(HttpStatus.BAD_REQUEST,
                    "Not enough coins. You need " + (r.getCost() - u.getCoins()) + " more.");
        }
        u.setCoins(u.getCoins() - r.getCost());
        users.save(u);

        Redemption d = new Redemption();
        d.setUser(u);
        d.setRewardTitle(r.getTitle());
        d.setPartner(r.getPartner());
        d.setCoinsSpent(r.getCost());
        d.setCode("GC-" + UUID.randomUUID().toString().replace("-", "").substring(0, 8).toUpperCase());
        redemptions.save(d);
        return Map.of("code", d.getCode(), "title", r.getTitle(), "balance", u.getCoins());
    }

    @GetMapping("/redemptions")
    @Transactional(readOnly = true)
    public List<Map<String, Object>> mine(Authentication auth) {
        return redemptions.findByUserOrderByCreatedAtDesc(current.get(auth)).stream()
                .map(d -> Map.<String, Object>of(
                        "id", d.getId(),
                        "title", d.getRewardTitle(),
                        "partner", d.getPartner(),
                        "coinsSpent", d.getCoinsSpent(),
                        "code", d.getCode(),
                        "createdAt", d.getCreatedAt().toString()))
                .toList();
    }
}
