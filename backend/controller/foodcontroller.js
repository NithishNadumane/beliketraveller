import pool from "../db.js";


// ========================================
// POPULAR FOODS
// ========================================

export const getpopularfood = async (req, res) => {
  try {
    const { districtId } = req.query;

    const result = await pool.query(
      `
      SELECT *
      FROM popular_food_places
      WHERE district_id = $1
      `,
      [districtId]
    );

    res.json(result.rows);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error"
    });
  }
};


// ========================================
// RESTAURANTS
// ========================================

export const getrestaurants = async (req, res) => {
  try {
    const { districtId, food_type } = req.query;

    let query = `
      SELECT *
      FROM restaurants
      WHERE district_id = $1
    `;

    const values = [districtId];

    // Apply food type filter
    if (food_type && food_type !== "all") {

      query += ` AND food_type = $2`;

      values.push(food_type);
    }

    const result = await pool.query(
      query,
      values
    );

    res.json(result.rows);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error"
    });
  }
};


// ========================================
// STAYS
// ========================================

export const getstays = async (req, res) => {
  try {
    const { districtId, price_range } = req.query;

    let query = `
      SELECT *
      FROM stays
      WHERE district_id = $1
    `;

    const values = [districtId];

    // Apply price range filter
    if (price_range && price_range !== "all") {

      query += ` AND price_range = $2`;

      values.push(price_range);
    }

    const result = await pool.query(
      query,
      values
    );

    res.json(result.rows);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error"
    });
  }
};