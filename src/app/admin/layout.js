export const metadata = {
  title: {
    default: "HotelTheGrace CMS",
    template: "%s | HotelTheGrace CMS",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminRootLayout({ children }) {
  return <>{children}</>;
}
