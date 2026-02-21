import { db } from '../../lib/db';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const [rows] = await db.query('SELECT * FROM tourist_trends ORDER BY tourist_count DESC');
      
      const analyzedData = rows.map(item => {
        let recommendation = "";
        let action = "";

        if (item.growth_rate > 20) {
          recommendation = "ความต้องการสูงมาก";
          action = "ปรับราคาห้องพักขึ้น 15% และเตรียมอาหารเช้าสไตล์ชาตินี้เพิ่ม";
        } else if (item.growth_rate > 0) {
          recommendation = "เติบโตปกติ";
          action = "คงราคาเดิม จัดโปรโมชั่น Early Bird";
        } else {
          recommendation = "ชะลอตัว";
          action = "จัดโปรโมชั่นลดราคา 20% เพื่อดึงดูด";
        }

        return { ...item, recommendation, action };
      });

      res.status(200).json({ success: true, data: analyzedData });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  } else {
    res.status(405).json({ message: 'Method Not Allowed' });
  }
}