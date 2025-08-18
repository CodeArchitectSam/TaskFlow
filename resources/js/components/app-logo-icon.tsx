import { Image, ListTodo } from 'lucide-react';
import { SVGAttributes } from 'react';

export default function AppLogoIcon({ className = "" }: { className?: string }) {
    return (
        <img
            src="/images/logo.png"
            alt="App Logo"
            className={`h-10 w-10 object-cover ${className}`}
        />
    );
}
