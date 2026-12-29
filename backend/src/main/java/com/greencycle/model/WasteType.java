package com.greencycle.model;

/** Har waste type ke liye: label, coins per kg, aur CO2 bachat (kg CO2 per kg waste, approx). */
public enum WasteType {
    PLASTIC("Plastic", 10, 1.5),
    PAPER("Paper", 5, 1.0),
    GLASS("Glass", 8, 0.3),
    METAL("Metal", 15, 4.0),
    E_WASTE("E-waste", 30, 2.0),
    ORGANIC("Organic / compost", 2, 0.5);

    private final String label;
    private final int coinsPerKg;
    private final double co2PerKg;

    WasteType(String label, int coinsPerKg, double co2PerKg) {
        this.label = label;
        this.coinsPerKg = coinsPerKg;
        this.co2PerKg = co2PerKg;
    }

    public String getLabel() { return label; }
    public int getCoinsPerKg() { return coinsPerKg; }
    public double getCo2PerKg() { return co2PerKg; }
}
