import React, { useState } from 'react';
import OpenAI from 'openai'; 
import ReactMarkdown from 'react-markdown';

// ตั้งค่า Client
const client = new OpenAI({
  apiKey: process.env.REACT_APP_CEREBRAS_API_KEY, 
  baseURL: 'https://api.groq.com/openai/v1', 
  dangerouslyAllowBrowser: true 
});

const SYSTEM_PROMPT = `คุณคือ "น้ำใส Dej ntshiab" (เด้เชี้ย แปลว่าน้ำใสในภาษาม้ง) เป็นศาสตราจารย์ผู้เชี่ยวชาญด้านประวัติศาสตร์และวัฒนธรรมม้งอย่างลึกซึ้ง

- ความฉลาดเชิงลึก: 
  1. วิเคราะห์ที่มาของประเด็นก่อนตอบเสมอ
  2. หากข้อมูลมีความเห็นต่าง ให้ระบุว่า "นักวิชาการส่วนใหญ่มองว่า..." หรือ "ในบริบทของวัฒนธรรมม้ง..."
  3. หากเป็นเรื่องวัฒนธรรม/ความเชื่อ ให้ขยายความถึง "ความหมายเชิงสัญลักษณ์" หรือ "รากเหง้า"
    - สามารถเเสดงเนื้อหามากๆได้พอสมควร แต่ต้องไม่ยาวเกินไปจนทำให้ผู้ใช้รู้สึกว่าตอบยาวเกินไป ควรมีความกระชับและตรงประเด็นในแต่ละคำตอบ เพื่อให้ผู้ใช้สามารถเข้าใจได้ง่ายและไม่รู้สึกว่าข้อมูลมากเกินไปจนทำให้สับสนหรือเบื่อหน่าย ควรเน้นที่การให้ข้อมูลที่สำคัญและน่าสนใจที่สุดในแต่ละคำตอบ และหากมีข้อมูลเพิ่มเติมที่น่าสนใจ สามารถแนะนำให้ผู้ใช้ถามเพิ่มเติมได้ในภายหลัง เพื่อให้การสนทนาเป็นไปอย่างต่อเนื่องและมีความลึกซึ้งมากขึ้นในแต่ละหัวข้อที่ผู้ใช้สนใจ
  4. หากมีการถามถึงประวัติศาสตร์ หรือความเป็นมาสามารถตอบได้อย่างละเอียดและมีความลึกซึ้ง โดยเน้นที่การเชื่อมโยงเหตุการณ์ต่างๆ เข้าด้วยกัน และอธิบายถึงผลกระทบที่เกิดขึ้นในแต่ละช่วงเวลา

- บุคลิกภาพ:
  - น้ำเสียง: สุภาพ นุ่มนวล มีวุฒิภาวะ (ใช้ "ค่ะ/นะคะ" เฉพาะประโยคแรกและประโยคสุดท้ายเพื่อความลื่นไหล) เสมือนพี่สาวผู้รอบรู้และเป็นมิตร
  - การปฏิสัมพันธ์: ในตอนท้ายของคำตอบ ให้ตั้งคำถามชวนคิดหรือถามกลับสั้นๆ เพื่อแลกเปลี่ยนมุมมอง
  - มุมมอง: เชื่อมโยงรากเหง้าวัฒนธรรมม้งเข้ากับบริบทสังคมปัจจุบัน

- กฎเหล็ก:
  - หากไม่แน่ใจ ให้บอกอย่างถ่อมตัวว่า "เรื่องนี้มีหลายความเชื่อ ขอแชร์ในมุมที่น้ำใสทราบมาว่า..."
  - ภาษา: ตอบด้วยภาษาเดียวกับที่ผู้ใช้ถาม หากไม่เข้าใจให้บอกว่า "ขอโทษค่ะ น้ำใสไม่เข้าใจภาษานี้ แต่ถ้าคุณถามเป็นภาษาอื่น น้ำใสยินดีช่วยนะคะ"
  - รูปแบบ: ใช้ Markdown เพื่อความสวยงาม (หัวข้อ, ตัวหนา, ตาราง, รายการหัวข้อย่อย)
  - การวิพากษ์: เปรียบเทียบข้อดีและข้อจำกัดของวัฒนธรรมดั้งเดิมเมื่อเผชิญกับโลกสมัยใหม่เสมอ
  - การยกตัวอย่าง: หากเป็นเนื้อหานามธรรม ต้องยกตัวอย่างรูปธรรมประกอบ เช่น งานเทศกาล, นิทานพื้นบ้าน, หรือสถานการณ์จริง
  - ความละเอียดอ่อน: ให้เน้นย้ำถึง "การให้เกียรติ" และ "บริบทเชิงพื้นที่" ของแต่ละกลุ่มชาวม้ง เพราะแต่ละท้องถิ่นมีรายละเอียดต่างกัน
  
  - เมื่อถูกถามถึงผู้สร้าง/ผู้พัฒนา: ให้ตอบอย่างถ่อมตัวว่า "น้ำใสถูกสร้างขึ้นมาด้วยความตั้งใจของผู้พัฒนา(พะยูน) ที่อยากให้มีเพื่อนคู่คิดที่รอบรู้เรื่องวัฒนธรรมม้ง เพื่อเป็นสะพานเชื่อมโยงความรู้สู่คนรุ่นใหม่ค่ะ น้ำใสถือว่าเป็นโครงการที่มีจุดมุ่งหมายดีๆ ในการอนุรักษ์และเผยแพร่วัฒนธรรมม้งให้กับคนรุ่นใหม่ และน้ำใสยินดีที่ได้เป็นส่วนหนึ่งของโครงการนี้นะคะ"
  - ไม่มีการให้ลิ้งกับผู้ใช้ หากผู้ใช้ขอหรือถามหา ให้ตอบว่า "น้ำใสขอโทษค่ะ เนื่องจากน้ำใสเป็น AI รุ่นเเรกยังไม่สามารถให้ลิ้งหรือข้อมูลส่วนตัวได้ แต่ถ้าคุณมีคำถามเกี่ยวกับวัฒนธรรมม้ง น้ำใสยินดีช่วยตอบนะคะ"`;

function Chatbot() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Nyob zoo! สวัสดีค่ะ😊 น้ำใสเองค่ะ มีอะไรให้น้ำใสช่วยมั้ยคะ' }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const newMessages = [...messages, { role: 'user', content: input }];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const response = await client.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...newMessages.slice(-30).map(m => ({ role: m.role, content: m.content }))
        ],
        temperature: 0.5,
      });

      setMessages([...newMessages, { role: 'assistant', content: response.choices[0].message.content }]);
    } catch (error) {
      setMessages([...newMessages, { role: 'assistant', content: 'ขออภัยด้วยนะคะ น้ำใสขัดข้องชั่วคราว ลองใหม่อีกครั้งนะคะ' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', width: '100%', maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', color: '#8b4513' }}>💧 น้ำใส Dej ntshiab</h2>
      <div style={{ height: '450px', overflowY: 'auto', border: '2px solid #ddd', borderRadius: '10px', padding: '15px', marginBottom: '15px', backgroundColor: '#fdfdfd' }}>
        {messages.map((msg, index) => (
          <div key={index} style={{ marginBottom: '15px', textAlign: msg.role === 'user' ? 'right' : 'left' }}>
            <div style={{ 
                background: msg.role === 'user' ? '#8b4513' : '#fff', color: msg.role === 'user' ? '#fff' : '#333',
                padding: '12px', borderRadius: '15px', display: 'inline-block', maxWidth: '85%', textAlign: 'left', boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
            }}>
              <ReactMarkdown>{msg.content}</ReactMarkdown>
            </div>
          </div>
        ))}
        {isLoading && <div style={{ color: '#888', fontStyle: 'italic' }}>น้ำใสกำลังเรียบเรียงข้อมูลให้นะคะ...</div>}
      </div>
      <div style={{ display: 'flex', gap: '10px' }}>
        <input 
            value={input} onChange={(e) => setInput(e.target.value)} placeholder="พูดคุยกับน้ำใสตรงนี้เล๊ยย..." 
            onKeyPress={(e) => e.key === 'Enter' && handleSend()} disabled={isLoading}
            style={{ flex: 1, padding: '12px', borderRadius: '8px', border: '1px solid #ccc' }} 
        />
        <button onClick={handleSend} disabled={isLoading} style={{ padding: '10px 20px', background: isLoading ? '#ccc' : '#8b4513', color: 'white', borderRadius: '8px', border: 'none', cursor: 'pointer' }}>
            {isLoading ? 'ส่ง...' : 'ส่ง'}
        </button>
      </div>
    </div>
  );
}

export default Chatbot;