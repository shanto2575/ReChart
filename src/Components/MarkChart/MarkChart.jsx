import React, { use } from 'react'
import { Bar, BarChart, XAxis, YAxis } from 'recharts';


const MarkChart = ({ MarkPromise }) => {
    const MarkDataRes = use(MarkPromise);
    const MarkData = MarkDataRes.data

    const marksChartData = MarkData.map(student => {
        // const avg=(student.subjects.math+student.subjects.physics+student.subjects.chemistry+student.subjects.english+student.subjects.programming)/5;
        const avg = (student.result.total) / 5;
        student.avg = avg
        return {
            id: student.id,
            name: student.name,
            math: student.subjects.math,
            physics: student.subjects.physics,
            chemistry: student.subjects.chemistry,
            english: student.subjects.english,
            programming: student.subjects.programming,
            total: student.result.total,
            grade: student.result.grade,
            Avg: avg
        }


    })
    console.log(marksChartData)
    return (
        <div className='my-10'>
            <BarChart width={1000} height={500} data={marksChartData}>
                <XAxis dataKey='name'></XAxis>
                <YAxis></YAxis>
                <Bar dataKey='Avg' fill='red'></Bar>
                <Bar dataKey={'math'} fill='blue'></Bar>
                <Bar dataKey={'programming'} fill='yellow'></Bar>
                <Bar dataKey={'english'} fill='white'></Bar>
            </BarChart>
        </div>
    )
}

export default MarkChart
