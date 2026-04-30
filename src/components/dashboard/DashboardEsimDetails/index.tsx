'use client';
import { CartesianGrid, Legend, Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts';

const data = [
  { nombre: 'Enero', datosUsados: 400 },
  { nombre: 'Febrero', datosUsados: 300 },
];

const DashboardEsimDetails = () => {
  return (
    <LineChart width={400} height={400} data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="nombre" />
      <YAxis />
      <Tooltip />
      <Legend />
      <Line type="monotone" dataKey="datosUsados" stroke="#8884d8" activeDot={{ r: 8 }} />
    </LineChart>
  );
};

export default DashboardEsimDetails;
