package com.greencycle.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter @Setter @NoArgsConstructor
public class Reward {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title;
    private String partner;
    /** SHOPPING, FOOD, TRAVEL, RECHARGE, STUDY, DONATE */
    private String category;
    private String description;
    private int cost;

    public Reward(String title, String partner, String category, String description, int cost) {
        this.title = title; this.partner = partner; this.category = category;
        this.description = description; this.cost = cost;
    }
}
