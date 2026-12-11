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

export async function POST(req: NextRequest) {
  try {
    const { username, password } = await req.json();

    const conn = await pool.getConnection();
    const [rows] = await conn.execute<RowDataPacket[]>(
      `SELECT * FROM hr_users WHERE username = ? AND password = ? LIMIT 1`,
      [username, password]
    );
    conn.release();

    if (rows.length === 0) {
      return NextResponse.json(
        { success: false, error: "Invalid username or password." },
        { status: 401 }
      );
    }

    const user = rows[0];

    // Store session in a simple cookie
    const res = NextResponse.json({ success: true, fullName: user.full_name });
    res.cookies.set("hr_session", JSON.stringify({
      id: user.id,
      username: user.username,
      fullName: user.full_name,
    }), {
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 8, // 8 hours
    });

    return res;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ success: false, error: "Server error." }, { status: 500 });
  }
}