// Components
import { Head, useForm } from '@inertiajs/react';
import { LoaderCircle, Mail } from 'lucide-react';
import { FormEventHandler } from 'react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function ForgotPassword({ status }: { status?: string }) {
    const { data, setData, post, processing, errors } = useForm<Required<{ email: string }>>({
        email: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('password.email'));
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-pink-50 via-blue-50 to-purple-50">
            <div className="w-full max-w-md rounded-3xl border border-pink-100/50 bg-white/90 p-8 shadow-xl backdrop-blur-md md:p-10">
            
                <Head title="Forgot password" />

                {status && (
                    <div className="mb-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-center text-sm font-medium text-green-700 shadow-sm">
                        {status}
                    </div>
                )}

                <div className="mb-8 flex flex-col items-center gap-4">
                    {/* Placeholder for logo/illustration */}
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-pink-200 via-purple-200 to-indigo-200 shadow-inner">
                        <Mail className="h-7 w-7 text-indigo-600" />
                    </div>

                    <div className="space-y-2 text-center">
                        <h1 className="text-2xl font-semibold text-gray-800">Forgot your password?</h1>
                        <p className="text-sm text-gray-500">No worries. Enter your email and we’ll send you a reset link.</p>
                    </div>
                </div>

                <form onSubmit={submit} className="flex flex-col gap-8">
                    <div className="grid gap-3">
                        <Label htmlFor="email">Email address</Label>
                        <div className="relative">
                            <Mail className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-gray-400" />
                            <Input
                                id="email"
                                type="email"
                                name="email"
                                autoComplete="off"
                                value={data.email}
                                autoFocus
                                onChange={(e) => setData('email', e.target.value)}
                                placeholder="you@example.com"
                                className="pl-11"
                                disabled={processing}
                            />
                        </div>
                        <InputError message={errors.email} />
                    </div>

                    <Button
                        type="submit"
                        className="w-full rounded-xl bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 py-2 font-medium text-white transition-all hover:opacity-95 hover:shadow-lg disabled:opacity-70"
                        disabled={processing}
                    >
                        {processing && <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />}
                        Send Reset Link
                    </Button>
                </form>

                <div className="mt-8 text-center text-sm text-gray-500">
                    Remember your password?{' '}
                    <TextLink href={route('login')} className="font-medium text-indigo-600 hover:underline">
                        Log in
                    </TextLink>
                </div>
            </div>
        </div>
    );
}
