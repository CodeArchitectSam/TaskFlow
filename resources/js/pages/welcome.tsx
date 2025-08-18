import { Link, usePage } from "@inertiajs/react";
import { LogIn, UserPlus, LayoutDashboard, ListTodo } from "lucide-react";
import { motion } from "framer-motion";

type SharedData = {
    auth: {
        user: {
            id: number;
            name: string;
            email: string;
        } | null;
    };
};

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-50 via-blue-50 to-purple-50 p-6">
            {/* App Logo / Title */}
            <motion.div
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col items-center text-center"
            >
                <ListTodo className="w-16 h-16 text-indigo-400 mb-4" />
                <h1 className="text-4xl font-bold text-gray-800">TaskFlow - Task Management Application</h1>
                <p className="text-gray-600 mt-2 text-lg max-w-xl">
                    Manage your{" "}
                    <span className="font-semibold text-indigo-500">Projects</span>, track{" "}
                    <span className="font-semibold text-pink-500">Tasks</span>, and log{" "}
                    <span className="font-semibold text-purple-500">Time</span>{" "}
                    efficiently.
                </p>
            </motion.div>

            {/* Buttons */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="mt-10 flex gap-4"
            >
                {!auth.user ? (
                    <>
                        <Link
                            href={route("login")}
                            className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-indigo-400 text-white hover:bg-indigo-500 shadow-md transition"
                        >
                            <LogIn className="w-5 h-5" /> Login
                        </Link>

                        <Link
                            href={route("register")}
                            className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-teal-300 text-gray-800 hover:bg-teal-400 shadow-md transition"
                        >
                            <UserPlus className="w-5 h-5" /> Register
                        </Link>
                    </>
                ) : (
                    <Link
                        href={route("dashboard")}
                        className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-green-400 text-white hover:bg-green-500 shadow-md transition"
                    >
                        <LayoutDashboard className="w-5 h-5" /> Go to Dashboard
                    </Link>
                )}
            </motion.div>
        </div>
    );
}
