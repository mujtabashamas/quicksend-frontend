import { ResponsiveContainer,CartesianGrid, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';


// const data = [
//   { name: 'Page A', uv: 4000 },
//   { name: 'Page B', uv: 3000 },
//   { name: 'Page B', uv: 3000 },
//   { name: 'Page B', uv: 6000 },
//   { name: 'Page B', uv: 8000 },
//   { name: 'Page B', uv: 7000 },
//   { name: 'Page B', uv: 3000 },
//   { name: 'Page B', uv: 3000 },
//   { name: 'Page B', uv: 6000 },
//   { name: 'Page B', uv: 8000 },
//   { name: 'Page B', uv: 7000 },
//   {name: 'Page B', uv: 8000 },
//   { name: 'Page B', uv: 7000 },
//   { name: 'Page B', uv: 3000 },
//   // ... more data
// ];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        backgroundColor: '#fff',
        padding: '10px',
        border: '1px solid #ddd',
        borderRadius: '10px',
        boxShadow: '0px 0px 5px rgba(0,0,0,0.2)',
      }}>
        <p>{`${payload[0].value}`}</p>
      </div>
    );
  }

  return null;
};

const SimpleBarChart = ({data}) => (
  <ResponsiveContainer 
  // className='bg-gradient-to-r from-indigo to-cyan'
   width="100%" height={150}>
    <BarChart
      data={data}
      margin={{ top: 20, right: 30, left: -30, bottom: -20 }}
      barSize={10}
    >
   

      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={false} />
      <YAxis axisLine={false} tickLine={false} tick={false} />
      <Tooltip content={<CustomTooltip />} />
      <Bar background={false} dataKey="uv" onMouseMove={(data, index) => {}} fill="white" 
      radius={[10, 10, 0, 0]} />
    </BarChart>
  </ResponsiveContainer>
);

export default SimpleBarChart;



