import { Montserrat } from "next/font/google";
import "./globals.css";

export const metadata = {
  "title": "Quiz Maker"
};

const montserrat = Montserrat({
  weight: ["400", "500", "600", "700", "800"]
});

export default function RootLayout({ children }) {
  return (
    <html>
      <body className={montserrat.className}>
        <h1>Quiz Maker</h1>
        {children}
      </body>
    </html>
  );
}