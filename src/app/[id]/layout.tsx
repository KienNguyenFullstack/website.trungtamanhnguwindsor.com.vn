'use client';
import { Geist, Geist_Mono } from "next/font/google";
const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});



export default function NotFoundLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {

    return (
        <html lang="en">
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased`}
            >
                <main className="min-md:w-[1200px] max-md:w-[90%] m-auto">

                    <div className="my-3 flex gap-2">
                        <div className="min-md:w-[80%] max-md:w-full">
                            {children}
                        </div>
                    </div>
                </main>
            </body>
        </html>
    );
}
