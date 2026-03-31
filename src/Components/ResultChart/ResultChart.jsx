import React from 'react'
import { Line, LineChart, XAxis, YAxis } from 'recharts';

const marksData = [
    {
        id: 1,
        name: "Rahim",
        math: 85,
        physics: 78,
        chemistry: 80,
        programming: 92,
        english: 75,
        total: 410,
        grade: "A"
    },
    {
        id: 2,
        name: "Karim",
        math: 65,
        physics: 70,
        chemistry: 68,
        programming: 72,
        english: 60,
        total: 335,
        grade: "B"
    },
    {
        id: 3,
        name: "Sadia",
        math: 95,
        physics: 88,
        chemistry: 91,
        programming: 97,
        english: 90,
        total: 461,
        grade: "A+"
    },
    {
        id: 4,
        name: "Nusrat",
        math: 50,
        physics: 55,
        chemistry: 58,
        programming: 60,
        english: 62,
        total: 285,
        grade: "C"
    }
];
const ResultChart = () => {
    return (
        <LineChart width={500} height={500} data={marksData}>
            <XAxis dataKey={'name'}></XAxis>
            <YAxis></YAxis>
            <Line dataKey='math' stroke='blue'></Line>
            <Line dataKey={'programming'} stroke='red'></Line>
        </LineChart>
    )
}

export default ResultChart
