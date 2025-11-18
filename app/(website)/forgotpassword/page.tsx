'use client';


export default function ForgotpasswordPage() {
    return (
        <>
            <div className="min-h-screen bg-blue-200 flex flex-col justify-center items-center gap-6">
                <h1 className="text-3xl font-bold">You forgot your password?</h1>
                <img className="w-[50%] h-full" src="/fool.jpg" alt="" />
                <h1 className="text-2xl font-bold">Haha You fool 🫵🤡</h1>
                <div>
                    <a href="/" className="text-xl font-bold text-white bg-red-500 p-2 rounded-[10px]">Back</a>
                </div>
            </div>
        </>
    )
}