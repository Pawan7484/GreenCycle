package com.greencycle.config;

import com.greencycle.model.Reward;
import com.greencycle.repo.RewardRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import java.util.List;

/** Pehli baar start par demo rewards DB me daal deta hai. (Partner names demo ke liye hain.) */
@Configuration
public class DataSeeder {
    @Bean
    CommandLineRunner seedRewards(RewardRepository repo) {
        return args -> {
            if (repo.count() > 0) return;
            repo.saveAll(List.of(
                new Reward("Rs 50 shopping voucher", "Local Mart", "SHOPPING", "Use on groceries and daily needs.", 250),
                new Reward("Rs 100 shopping voucher", "Local Mart", "SHOPPING", "Use on groceries and daily needs.", 500),
                new Reward("Rs 200 clothing voucher", "Campus Fashion Store", "SHOPPING", "Valid on any clothing item.", 1000),
                new Reward("Free chai + snack", "Campus Canteen", "FOOD", "Show the code at the counter.", 100),
                new Reward("Rs 100 food coupon", "City Cafe", "FOOD", "Valid on dine-in orders.", 450),
                new Reward("Bus / metro pass (5 rides)", "City Transit", "TRAVEL", "Pick up at any ticket counter.", 200),
                new Reward("Cycle rental - 1 day", "Green Bikes", "TRAVEL", "Zero-emission way to get around.", 150),
                new Reward("Rs 50 mobile recharge", "Any network", "RECHARGE", "Recharge credited within 24 hours.", 260),
                new Reward("Rs 100 electricity bill credit", "Local utility", "RECHARGE", "Adjusted in your next bill.", 520),
                new Reward("20% off on books", "Book Corner", "STUDY", "On textbooks and notebooks.", 300),
                new Reward("Plant one tree", "Green Earth NGO", "DONATE", "We plant it, you get a certificate.", 80),
                new Reward("Clean-water drive donation", "Clean Water Trust", "DONATE", "Your coins fund safe drinking water.", 120)
            ));
        };
    }
}
