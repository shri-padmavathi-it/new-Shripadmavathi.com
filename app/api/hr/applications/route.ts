import { NextRequest, NextResponse } from "next/server";
import mysql, { RowDataPacket } from "mysql2/promise";

const pool = mysql.createPool({
  host: "localhost",
  port: 3306,
  user: "root",
  password: "mariadb",
  database: "staffingdb",
  waitForConnections: true,
});

export async function GET(req: NextRequest) {
  const session = req.cookies.get("hr_session");
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const conn = await pool.getConnection();
    const [rows] = await conn.execute<RowDataPacket[]>(
      `SELECT id, full_name, email_address, mobile_number, area_of_interest,
              software_skill, expected_salary, total_experience, submitted_at
       FROM applications ORDER BY submitted_at DESC`
    );
    conn.release();

    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: "Server error." }, { status: 500 });
  }
}