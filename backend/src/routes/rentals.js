import { Router } from "express";
import { pool } from "../db.js";

const router = Router();

// POST /rentals  ->  save a new rental
router.post("/", async (req, res) => {
  try {
    const { userId, bikeId, hours } = req.body;
    if (!userId || !bikeId || !hours) {
      return res
        .status(400)
        .json({ error: "userId, bikeId and hours are required" });
    }
    const { rows } = await pool.query(
      "INSERT INTO rentals (user_id, bike_id, hours) VALUES ($1, $2, $3) RETURNING *",
      [userId, bikeId, hours],
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error("POST /rentals failed:", err.stack);
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET /rentals/:id/receipt  ->  the receipt with the member discount
router.get("/:id/receipt", async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT r.id, r.hours, b.name, b.price_per_hour
         FROM rentals r
         JOIN bikes b ON b.id = r.bike_id
        WHERE r.id = $1`,
      [req.params.id],
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: "Rental not found" });
    }
    const { id, hours, name, price_per_hour } = rows[0];
    const subtotal = hours * Number(price_per_hour);
    const total =
      Math.round(subtotal * (1 - process.env.MEMBER_DISCOUNT) * 100) / 100;
    console.log(
      `Receipt ${id}: subtotal ${subtotal}, discount ${process.env.MEMBER_DISCOUNT}, total ${total}`,
    );
    res.json({ rentalId: id, bike: name, hours, subtotal, total });
  } catch (err) {
    console.error("GET /rentals/:id/receipt failed:", err.stack);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
