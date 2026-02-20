import React, { useEffect, useState } from 'react';
import { tasksApi } from '../api';
import type { Task } from '../types';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export default function Calendar() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [today] = useState(new Date());
    const [current, setCurrent] = useState(new Date(today.getFullYear(), today.getMonth(), 1));

    useEffect(() => {
        tasksApi.getAll().then(setTasks).catch(console.error);
    }, []);

    const year = current.getFullYear();
    const month = current.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const prev = () => setCurrent(new Date(year, month - 1, 1));
    const next = () => setCurrent(new Date(year, month + 1, 1));

    const tasksByDay = (day: number) => {
        const d = new Date(year, month, day);
        return tasks.filter((t) => {
            if (!t.dueDate) return false;
            const td = new Date(t.dueDate);
            return td.getFullYear() === year && td.getMonth() === month && td.getDate() === day;
        });
    };

    const cells: (number | null)[] = [
        ...Array.from({ length: firstDay }, () => null as null),
        ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
    ];

    return (
        <div className="page">
            <div className="page-header">
                <h1>Calendar</h1>
                <div className="cal-nav">
                    <button className="btn btn-secondary btn-sm" onClick={prev}>‹</button>
                    <span className="cal-month">{MONTHS[month]} {year}</span>
                    <button className="btn btn-secondary btn-sm" onClick={next}>›</button>
                </div>
            </div>

            <Card>
                <div className="calendar">
                    {/* Day headers */}
                    {DAYS.map((d) => <div key={d} className="cal-header-cell">{d}</div>)}

                    {/* Calendar cells */}
                    {cells.map((day, i) => {
                        if (!day) return <div key={`empty-${i}`} className="cal-cell cal-cell-empty" />;
                        const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
                        const dayTasks = tasksByDay(day);
                        return (
                            <div key={day} className={`cal-cell ${isToday ? 'cal-cell-today' : ''}`}>
                                <span className={`cal-date ${isToday ? 'cal-date-today' : ''}`}>{day}</span>
                                {dayTasks.map((t) => (
                                    <div key={t.id} className="cal-task">
                                        <Badge variant={['info', 'primary', 'warning', 'danger'][t.priority] as any} size="sm">
                                            {t.title.slice(0, 16)}{t.title.length > 16 ? '…' : ''}
                                        </Badge>
                                    </div>
                                ))}
                            </div>
                        );
                    })}
                </div>
            </Card>
        </div>
    );
}
