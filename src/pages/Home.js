import "./Home.css";

function Home() {
  return (
    <div>
      <nav className="navbar">
        <ul>
          <li>ประเพณี</li>
          <li>เครื่องดนตรี</li>
          <li>การแต่งกาย</li>
          <li>ละคร</li>
          <li>เพลง</li>
          <li>ชุมชนม้ง</li>
          <li>AI ผู้ช่วย</li>
        </ul>
      </nav>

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
    </div>
  );
}

export default Home;