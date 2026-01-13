import "./globals.css";

export const metadata = {
  title: {
    template: "%s | iPlayMusic",
    default: "iPlayMusic"
  },
  description: "iPlayMusic is a spotify clone - but better :D",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialised">
        {children}
      </body>
    </html>
  );
}
