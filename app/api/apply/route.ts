import { NextRequest, NextResponse } from "next/server";
import mysql, { ResultSetHeader, RowDataPacket } from "mysql2/promise";

const pool = mysql.createPool({
  host: "localhost",
  port: 3306,
  user: "root",          // your MariaDB username
  password: "mariadb",          // your MariaDB password
  database: "staffingdb",
  waitForConnections: true,
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      date, fullName, mobileNumber, currentAddress,
      emailAddress, howDidYouHear, howDidYouHearOther,
      edu, totalExperience, currentDesignation,
      technicalSkill, softwareSkill, softwareSkillOther,
      areaOfInterest, currentSalary, expectedSalary,
      workHistory, noticePeriod,
    } = body;

    const conn = await pool.getConnection();

    const [existing] = await conn.execute<RowDataPacket[]>(
      `SELECT id FROM applications WHERE email_address = ? LIMIT 1`,
      [emailAddress]
    );

if (existing.length > 0) {
  conn.release();
  return NextResponse.json(
    { success: false, error: "An application with this email already exists. Please contact HR if you need to update your application." },
    { status: 409 }
  );
}

    // ── Insert main application ──────────────────────────
    const [result] = await conn.execute<ResultSetHeader>(
      `INSERT INTO applications (
        date, full_name, mobile_number, current_address,
        email_address, how_did_you_hear, total_experience,
        current_designation, technical_skill, software_skill,
        area_of_interest, current_salary, expected_salary, notice_period
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        date, fullName, mobileNumber, currentAddress,
        emailAddress,
        howDidYouHear === "Others" ? howDidYouHearOther : howDidYouHear,
        totalExperience, currentDesignation, technicalSkill,
        softwareSkill === "Others" ? softwareSkillOther : softwareSkill,
        areaOfInterest, currentSalary, expectedSalary, noticePeriod,
      ]
    );

    const applicationId = result.insertId;



    // ── Insert education rows ────────────────────────────
    const eduLabels = ["Graduation", "Post Graduation", "Any Other"];
    for (let i = 0; i < edu.length; i++) {
      const { stream, otherStream, school, month, percent } = edu[i];
      if (!school && !stream) continue; // skip empty rows
      await conn.execute(
        `INSERT INTO education (
          application_id, class_level, stream, school, month_year, percentage
        ) VALUES (?, ?, ?, ?, ?, ?)`,
        [
          applicationId,
          eduLabels[i],
          stream === "Other" ? otherStream : stream,
          school, month, percent,
        ]
      );
    }

    // ── Insert work history rows ─────────────────────────
    for (const row of workHistory) {
      if (!row.organisation) continue; // skip empty rows
      await conn.execute(
        `INSERT INTO work_history (
          application_id, from_date, to_date,
          organisation, designation, reason_for_leaving
        ) VALUES (?, ?, ?, ?, ?, ?)`,
        [
          applicationId,
          row.from, row.to, row.organisation,
          row.designation, row.reasonForLeaving,
        ]
      );
    }

    conn.release();

    return NextResponse.json({ success: true, applicationId });
  } catch (error) {
    console.error("DB Error:", error);
    return NextResponse.json(
      { success: false, error: "Submission failed. Please try again." },
      { status: 500 }
    );
  }
}