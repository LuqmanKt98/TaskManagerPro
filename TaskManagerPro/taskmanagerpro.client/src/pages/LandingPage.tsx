import React from 'react';
import { Link } from 'react-router-dom';
import { FiCheckSquare, FiLayout, FiUsers, FiTrendingUp, FiShield, FiSmartphone } from 'react-icons/fi';
import { Button } from '../components/ui/Button';

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-white text-slate-900 font-sans">
            {/* ─── Navbar ───────────────────────────────────────────────────────────────── */}
            <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                                ✓
                            </div>
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
                                TaskPro
                            </span>
                        </div>
                        <div className="flex items-center gap-4">
                            <Link to="/login">
                                <Button variant="ghost">Log in</Button>
                            </Link>
                            <Link to="/register">
                                <Button>Get Started</Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* ─── Hero Section ─────────────────────────────────────────────────────────── */}
            <section className="relative pt-20 pb-32 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-50 via-white to-white" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <div className="text-center max-w-3xl mx-auto">
                        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-8">
                            Manage projects with <span className="text-indigo-600">clarity</span> and <span className="text-violet-600">focus</span>.
                        </h1>
                        <p className="text-xl text-slate-600 mb-10 leading-relaxed">
                            TaskPro helps teams organize work, track progress, and achieve goals faster.
                            The all-in-one workspace for modern project management.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link to="/register">
                                <Button className="h-12 px-8 text-lg w-full sm:w-auto">Get Started Now</Button>
                            </Link>
                        </div>
                    </div>

                    {/* Hero Image / Dashboard Preview */}
                    <div className="mt-20 relative rounded-xl bg-slate-900/5 p-2 ring-1 ring-inset ring-slate-900/10 lg:-m-4 lg:rounded-2xl lg:p-4">
                        <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-200">
                            <div className="bg-slate-50 border-b border-slate-100 p-4 flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                                <div className="w-3 h-3 rounded-full bg-green-400"></div>
                            </div>
                            <div className="aspect-[16/9] bg-slate-100 flex items-center justify-center overflow-hidden relative">
                                {/* Mock UI Dashboard */}
                                <div className="absolute inset-0 bg-slate-50 flex">
                                    {/* Mock Sidebar */}
                                    <div className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col p-4">
                                        <div className="flex items-center gap-2 mb-8">
                                            <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center text-white text-xs font-bold">✓</div>
                                            <span className="font-bold text-slate-800">TaskPro</span>
                                        </div>
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-3 px-3 py-2 bg-indigo-50 text-indigo-700 rounded-md text-sm font-medium">
                                                <FiLayout /> Dashboard
                                            </div>
                                            <div className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-md text-sm font-medium">
                                                <FiCheckSquare /> My Tasks
                                            </div>
                                            <div className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-md text-sm font-medium">
                                                <FiUsers /> Team
                                            </div>
                                            <div className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-md text-sm font-medium">
                                                <FiTrendingUp /> Reports
                                            </div>
                                        </div>

                                        <div className="mt-8">
                                            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 px-3">Projects</div>
                                            <div className="space-y-1">
                                                <div className="flex items-center gap-2 px-3 py-1.5 text-slate-600 text-sm">
                                                    <span className="w-2 h-2 rounded-full bg-blue-500"></span> Website Redesign
                                                </div>
                                                <div className="flex items-center gap-2 px-3 py-1.5 text-slate-600 text-sm">
                                                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Mobile App
                                                </div>
                                                <div className="flex items-center gap-2 px-3 py-1.5 text-slate-600 text-sm">
                                                    <span className="w-2 h-2 rounded-full bg-purple-500"></span> Marketing Q4
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Mock Main Content */}
                                    <div className="flex-1 flex flex-col min-w-0 bg-slate-50/50">
                                        {/* Mock Header */}
                                        <div className="h-14 border-b border-slate-200 bg-white flex items-center justify-between px-6">
                                            <div className="text-sm font-semibold text-slate-800">Mission Control</div>
                                            <div className="flex items-center gap-3">
                                                <div className="h-8 w-8 rounded-full bg-indigo-100 border border-indigo-200 text-indigo-700 flex items-center justify-center text-xs font-bold">JD</div>
                                            </div>
                                        </div>

                                        <div className="p-6 overflow-hidden flex-1">
                                            {/* Stats Row */}
                                            <div className="grid grid-cols-3 gap-4 mb-6">
                                                <div className="bg-white p-4 rounded-lg border border-slate-100 shadow-sm">
                                                    <div className="text-xs text-slate-500 font-medium mb-1">Total Revenue</div>
                                                    <div className="text-xl font-bold text-slate-900">$24,500</div>
                                                    <div className="text-xs text-green-600 mt-1 flex items-center gap-1">↑ 12% vs last month</div>
                                                </div>
                                                <div className="bg-white p-4 rounded-lg border border-slate-100 shadow-sm">
                                                    <div className="text-xs text-slate-500 font-medium mb-1">Active Projects</div>
                                                    <div className="text-xl font-bold text-slate-900">12</div>
                                                    <div className="text-xs text-slate-400 mt-1">4 due this week</div>
                                                </div>
                                                <div className="bg-white p-4 rounded-lg border border-slate-100 shadow-sm">
                                                    <div className="text-xs text-slate-500 font-medium mb-1">Team Velocity</div>
                                                    <div className="text-xl font-bold text-slate-900">87%</div>
                                                    <div className="text-xs text-green-600 mt-1">On track</div>
                                                </div>
                                            </div>

                                            {/* Kanban Board Mock */}
                                            <div className="grid grid-cols-3 gap-4 h-full">
                                                {/* Column 1 */}
                                                <div className="bg-slate-100/50 rounded-lg p-3">
                                                    <div className="text-xs font-semibold text-slate-500 mb-3 flex justify-between">
                                                        <span>TO DO</span>
                                                        <span className="bg-slate-200 text-slate-600 px-1.5 rounded">3</span>
                                                    </div>
                                                    <div className="bg-white p-3 rounded-md shadow-sm border border-slate-200 mb-3">
                                                        <div className="text-xs font-medium text-slate-400 mb-1">Design System</div>
                                                        <div className="text-sm font-semibold text-slate-800 mb-2">Update color palette</div>
                                                        <div className="flex items-center justify-between">
                                                            <div className="flex -space-x-1">
                                                                <div className="w-5 h-5 rounded-full bg-pink-100 ring-2 ring-white"></div>
                                                            </div>
                                                            <div className="px-1.5 py-0.5 bg-orange-100 text-orange-700 text-[10px] rounded font-medium">High</div>
                                                        </div>
                                                    </div>
                                                    <div className="bg-white p-3 rounded-md shadow-sm border border-slate-200">
                                                        <div className="text-xs font-medium text-slate-400 mb-1">Productivity</div>
                                                        <div className="text-sm font-semibold text-slate-800 mb-2">User interviews</div>
                                                        <div className="px-1.5 py-0.5 bg-blue-100 text-blue-700 text-[10px] rounded font-medium w-fit">Research</div>
                                                    </div>
                                                </div>

                                                {/* Column 2 */}
                                                <div className="bg-slate-100/50 rounded-lg p-3">
                                                    <div className="text-xs font-semibold text-slate-500 mb-3 flex justify-between">
                                                        <span>IN PROGRESS</span>
                                                        <span className="bg-indigo-100 text-indigo-600 px-1.5 rounded">2</span>
                                                    </div>
                                                    <div className="bg-white p-3 rounded-md shadow-sm border border-slate-200 mb-3 border-l-2 border-l-indigo-500">
                                                        <div className="text-xs font-medium text-slate-400 mb-1">Development</div>
                                                        <div className="text-sm font-semibold text-slate-800 mb-2">Integrate Stripe API</div>
                                                        <div className="flex items-center justify-between mt-2">
                                                            <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                                                                <div className="h-full w-2/3 bg-indigo-500 rounded-full"></div>
                                                            </div>
                                                            <span className="text-[10px] text-slate-400 ml-2">75%</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Column 3 */}
                                                <div className="bg-slate-100/50 rounded-lg p-3">
                                                    <div className="text-xs font-semibold text-slate-500 mb-3 flex justify-between">
                                                        <span>DONE</span>
                                                        <span className="bg-green-100 text-green-600 px-1.5 rounded">5</span>
                                                    </div>
                                                    <div className="bg-white p-3 rounded-md shadow-sm border border-slate-200 opacity-60">
                                                        <div className="text-sm font-semibold text-slate-800 line-through">Setup project repo</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── Features ────────────────────────────────────────────────────────────── */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">Features</h2>
                        <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                            Everything you need to ship faster
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-12">
                        {[
                            { icon: FiLayout, title: 'Kanban Boards', desc: 'Visualize work with flexible drag-and-drop boards.' },
                            { icon: FiCheckSquare, title: 'Task Management', desc: 'Break down projects into manageable tasks and subtasks.' },
                            { icon: FiUsers, title: 'Team Collaboration', desc: 'Assign tasks, share comments, and stay in sync.' },
                            { icon: FiTrendingUp, title: 'Real-time Analytics', desc: 'Track progress with insightful dashboards and reports.' },
                            { icon: FiShield, title: 'Secure & Reliable', desc: 'Enterprise-grade security for your data and privacy.' },
                            { icon: FiSmartphone, title: 'Mobile Ready', desc: 'Manage your projects from anywhere, on any device.' },
                        ].map((feature, i) => (
                            <div key={i} className="flex flex-col items-center text-center">
                                <div className="flex items-center justify-center h-16 w-16 rounded-2xl bg-indigo-100 text-indigo-600 mb-6">
                                    <feature.icon size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                                <p className="text-slate-600">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── Footer ──────────────────────────────────────────────────────────────── */}
            <footer className="bg-slate-900 text-slate-400 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-4 gap-8 mb-8">
                        <div className="col-span-1 md:col-span-2">
                            <div className="flex items-center gap-2 mb-4 text-white">
                                <div className="w-6 h-6 bg-indigo-500 rounded flex items-center justify-center font-bold text-sm">✓</div>
                                <span className="text-xl font-bold">TaskPro</span>
                            </div>
                            <p className="max-w-xs">
                                Making project management delightful, simple, and effective for teams of all sizes.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-white font-semibold mb-4">Product</h4>
                            <ul className="space-y-2">
                                <li><a href="#" className="hover:text-white transition">Features</a></li>
                                <li><a href="#" className="hover:text-white transition">Pricing</a></li>
                                <li><a href="#" className="hover:text-white transition">Roadmap</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-semibold mb-4">Company</h4>
                            <ul className="space-y-2">
                                <li><a href="#" className="hover:text-white transition">About</a></li>
                                <li><a href="#" className="hover:text-white transition">Careers</a></li>
                                <li><a href="#" className="hover:text-white transition">Contact</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
                        <p>&copy; {new Date().getFullYear()} TaskManagerPro. All rights reserved.</p>
                        <div className="flex gap-6 mt-4 md:mt-0">
                            <a href="#" className="hover:text-white transition">Privacy Policy</a>
                            <a href="#" className="hover:text-white transition">Terms of Service</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
