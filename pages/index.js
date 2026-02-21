import { useEffect, useState } from 'react';

export default function Home() {
  const [trends, setTrends] = useState([]);

  useEffect(() => {
    fetch('/api/tourist-trends')
      .then((res) => res.json())
      .then((result) => {
        if (result.success) {
          setTrends(result.data);
        }
      });
  }, []);

  return (
    <div style={{ padding: '40px', fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif', backgroundColor: '#F3F4F6', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', backgroundColor: '#FFFFFF', padding: '30px', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}>
        
        <h1 style={{ color: '#FFFFFF', backgroundColor: '#4F46E5', padding: '20px', borderRadius: '12px', textAlign: 'center', marginTop: '0', marginBottom: '30px', fontSize: '24px' }}>
          🏨 ระบบแนะนำกลยุทธ์โรงแรม (Hotel Strategy Dashboard)
        </h1>
        
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '16px' }}>
          <thead>
            <tr style={{ backgroundColor: '#10B981', color: '#FFFFFF', textAlign: 'left' }}>
              <th style={{ padding: '16px', borderRadius: '12px 0 0 0' }}>ประเทศเป้าหมาย</th>
              <th style={{ padding: '16px' }}>จำนวน (คน)</th>
              <th style={{ padding: '16px' }}>เติบโต (%)</th>
              <th style={{ padding: '16px' }}>สถานะ</th>
              <th style={{ padding: '16px', borderRadius: '0 12px 0 0' }}>💡 กลยุทธ์ที่แนะนำ</th>
            </tr>
          </thead>
          <tbody>
            {trends.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid #E5E7EB', backgroundColor: item.growth_rate > 20 ? '#D1FAE5' : item.growth_rate < 0 ? '#FEE2E2' : '#FFFFFF' }}>
                <td style={{ padding: '16px', fontWeight: 'bold', color: '#1F2937' }}>{item.country_name}</td>
                <td style={{ padding: '16px', color: '#4B5563' }}>{item.tourist_count.toLocaleString()}</td>
                <td style={{ padding: '16px', fontWeight: 'bold', color: item.growth_rate > 0 ? '#059669' : '#DC2626' }}>
                  {item.growth_rate > 0 ? `+${item.growth_rate}` : item.growth_rate}%
                </td>
                <td style={{ padding: '16px', color: '#4B5563' }}>{item.recommendation}</td>
                <td style={{ padding: '16px', color: '#111827' }}>{item.action}</td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}