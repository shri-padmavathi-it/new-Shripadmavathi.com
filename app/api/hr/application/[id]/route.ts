import { NextRequest, NextResponse } from "next/server";
import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: "localhost",
  port: 3306,
  user: "root",
  password: "mariadb",
  database: "staffingdb",
  waitForConnections: true,
});

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const session = req.cookies.get("hr_session");
  if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });

  try {
    const conn = await pool.getConnection();

    const [app]: any = await conn.execute(
      `SELECT * FROM applications WHERE id = ?`, [params.id]
    );
    const [edu]: any = await conn.execute(
      `SELECT * FROM education WHERE application_id = ?`, [params.id]
    );
    const [work]: any = await conn.execute(
      `SELECT * FROM work_history WHERE application_id = ?`, [params.id]
    );

    conn.release();

    if (app.length === 0) {
      return NextResponse.json({ success: false, error: "Not found." }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: { ...app[0], education: edu, workHistory: work } });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: "Server error." }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const session = req.cookies.get("hr_session");
  if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });

  try {
    const { status } = await req.json();
    const user = JSON.parse(session.value);

    const conn = await pool.getConnection();
    await conn.execute(
      `UPDATE applications SET status = ?, approved_by = ?, approved_at = NOW() WHERE id = ?`,
      [status, user.fullName, params.id]
    );
    conn.release();

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: "Server error." }, { status: 500 });
  }
}