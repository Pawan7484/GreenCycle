package com.greencycle.repo;

import com.greencycle.model.Redemption;
import com.greencycle.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface RedemptionRepository extends JpaRepository<Redemption, Long> {
    List<Redemption> findByUserOrderByCreatedAtDesc(User user);
}
