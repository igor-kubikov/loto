import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/ui/nav/Nav";
import Footer from "@/ui/footer/Footer";
import QueryProvider from "@/providers/QueryProvider";

export const metadata: Metadata = {
    title: "Миллион Лото",
    description: "Играйте! И выигрывайте!",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ru">
            <body>
                <QueryProvider>
                    <div className="contentWrap">
                        <header>
                            <Nav />
                        </header>
                        <main>
                            <div className="container">
                                {children}
                            </div>
                        </main>
                        <footer>
                            <Footer />
                        </footer>
                    </div>
                </QueryProvider>
            </body>
        </html>
    );
}
