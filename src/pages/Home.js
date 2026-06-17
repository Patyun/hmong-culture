import React, { useState } from "react";
import "./Home.css";
import Chatbot from "./Chatbot"; // นำเข้าหน้าแชทบอทที่เราสร้างไว้

function Home() {
  // สร้าง State เพื่อเช็คว่าตอนนี้อยู่หน้าไหน (ค่าเริ่มต้นคือหน้า 'home')
  const [activePage, setActivePage] = useState("home");

  return (
    <div>
      <nav className="navbar">
        <ul>
          {/* เพิ่มเมนูหน้าหลัก เพื่อให้กดกลับมาหน้าต้อนรับได้ */}
          <li onClick={() => setActivePage("home")}>หน้าหลัก</li>
          <li>ประเพณี</li>
          <li>เครื่องดนตรี</li>
          <li>การแต่งกาย</li>
          <li>ละคร</li>
          <li>เพลง</li>
          <li>ชุมชนม้ง</li>
          {/* เมื่อคลิกที่ AI ผู้ช่วย จะเปลี่ยนสถานะ activePage เป็น 'chatbot' */}
          <li onClick={() => setActivePage("chatbot")}>AI ผู้ช่วย</li>
        </ul>
      </nav>

      {/* ส่วนของการเงื่อนไขแสดงผลเนื้อหา (Conditional Rendering) */}
      {activePage === "home" ? (
        <div style={{ textAlign: "center", padding: "30px" }}>
          <h1>HmoobKPRU ยินดีต้อนรับ</h1>

          <img
            src="/images/logo.jpg"
            alt="โลโก้ HmoobKPRU"
            style={{
              width: "90%",
              maxWidth: "500px",
              borderRadius: "15px"
            }}
          />
        </div>
      ) : activePage === "chatbot" ? (
        <Chatbot /> // ถ้า activePage เป็น 'chatbot' ให้แสดงหน้าจอแชทบอท
      ) : null}
    </div>
  );
}

export default Home;