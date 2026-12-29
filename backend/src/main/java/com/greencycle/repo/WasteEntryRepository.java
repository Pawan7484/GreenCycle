package com.greencycle.repo;

import com.greencycle.model.User;
import com.greencycle.model.WasteEntry;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface WasteEntryRepository extends JpaRepository<WasteEntry, Long> {
    List<WasteEntry> findByUserOrderByCreatedAtDesc(User user);
}
